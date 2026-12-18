'use strict';
// 톡방에 연결한 자료(폴더 · GitHub · Notion)를 AI가 읽을 수 있게 이 PC로 받아두는 모듈.
// 받아온 내용과 접속 키는 모두 내 PC의 사용자 폴더\.ai-workroom 안에만 저장된다(깃·OneDrive에 올라가지 않음).
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const safe = s => String(s || '').replace(/[\\/:*?"<>|\x00-\x1f]/g, '_').trim().slice(0, 60) || '제목 없음';
const reset = d => { fs.rmSync(d, { recursive: true, force: true }); fs.mkdirSync(d, { recursive: true }); };

// ---------- GitHub ----------
function parseRepo(s) {
  s = String(s || '').trim().replace(/\.git$/, '').replace(/\/$/, '');
  const m = s.match(/github\.com[/:]([^/\s]+)\/([^/\s#?]+)(?:\/tree\/([^/\s]+)(?:\/(.+))?)?/) || s.match(/^([\w.-]+)\/([\w.-]+)$/);
  return m ? { owner: m[1], repo: m[2], ref: m[3] || '', sub: m[4] || '' } : null;
}
function ghHeaders(token) {
  const h = { 'User-Agent': 'ai-workroom', Accept: 'application/vnd.github+json' };
  if (token) h.Authorization = 'Bearer ' + token;
  return h;
}
async function ghUser(token) {
  const r = await fetch('https://api.github.com/user', { headers: ghHeaders(token) });
  if (!r.ok) throw new Error(r.status === 401 ? 'GitHub 키가 맞지 않아요' : 'GitHub 확인 실패 (' + r.status + ')');
  return (await r.json()).login;
}
// tar 파일 풀기 (첫 폴더 이름은 버림, .git·node_modules·1MB 넘는 파일은 건너뜀)
function untar(buf, dest, maxFile = 1 << 20, maxTotal = 60 << 20) {
  let off = 0, total = 0, count = 0, longName = null;
  while (off + 512 <= buf.length) {
    const h = buf.subarray(off, off + 512);
    if (h.every(b => b === 0)) break;
    const str = (a, b) => h.subarray(a, b).toString('utf8').replace(/\0[\s\S]*$/, '');
    let name = str(0, 100);
    const size = parseInt(str(124, 136).trim() || '0', 8) || 0;
    const type = String.fromCharCode(h[156] || 48);
    const prefix = str(345, 500);
    if (prefix) name = prefix + '/' + name;
    const data = buf.subarray(off + 512, off + 512 + size);
    off += 512 + Math.ceil(size / 512) * 512;
    if (type === 'x') { const m = data.toString('utf8').match(/\d+ path=([^\n]+)\n/); if (m) longName = m[1]; continue; }
    if (type === 'L') { longName = data.toString('utf8').replace(/\0[\s\S]*$/, ''); continue; }
    if (type === 'g') continue;
    if (longName) { name = longName; longName = null; }
    const rel = name.split('/').slice(1).join('/');
    if (!rel || /(^|\/)(\.git|node_modules)(\/|$)/.test(rel)) continue;
    const out = path.join(dest, rel);
    if (!out.startsWith(dest + path.sep)) continue;
    if (type === '5') { fs.mkdirSync(out, { recursive: true }); continue; }
    if (type !== '0') continue;
    if (size > maxFile || total + size > maxTotal) continue;
    fs.mkdirSync(path.dirname(out), { recursive: true });
    fs.writeFileSync(out, data);
    total += size; count++;
  }
  return { count, total };
}
async function syncGithub(value, dest, token) {
  const g = parseRepo(value);
  if (!g) throw new Error('저장소 주소를 알아볼 수 없어요 (예: github.com/이름/저장소)');
  const r = await fetch(`https://api.github.com/repos/${g.owner}/${g.repo}/tarball${g.ref ? '/' + encodeURIComponent(g.ref) : ''}`, { headers: ghHeaders(token) });
  if (r.status === 404) throw new Error(token ? '저장소를 못 찾았어요' : '저장소를 못 찾았어요. 비공개 저장소면 GitHub 키를 먼저 넣어 주세요');
  if (!r.ok) throw new Error('GitHub에서 못 받았어요 (' + r.status + ')');
  const tar = zlib.gunzipSync(Buffer.from(await r.arrayBuffer()));
  reset(dest);
  const res = untar(tar, dest);
  return { label: `${g.owner}/${g.repo}${g.sub ? '/' + g.sub : ''}`, dir: g.sub ? path.join(dest, g.sub) : dest, count: res.count };
}

// ---------- Notion ----------
const NOTION_VERSION = '2022-06-28';
async function nf(url, token) {
  const r = await fetch('https://api.notion.com/v1' + url, { headers: { Authorization: 'Bearer ' + token, 'Notion-Version': NOTION_VERSION } });
  const j = await r.json().catch(() => ({}));
  if (r.status === 401) throw new Error('Notion 키가 맞지 않아요');
  if (r.status === 404) throw new Error('페이지를 못 찾았어요. Notion에서 그 페이지의 "연결"에 작업실 연결을 추가했는지 확인해 주세요');
  if (!r.ok) throw new Error(j.message || 'Notion 오류 (' + r.status + ')');
  return j;
}
async function notionUser(token) { const j = await nf('/users/me', token); return j.name || (j.bot && j.bot.workspace_name) || '연결됨'; }
const rt = a => (a || []).map(t => {
  let s = t.plain_text || '';
  const an = t.annotations || {};
  if (an.code) s = '`' + s + '`';
  if (an.bold) s = '**' + s + '**';
  if (t.href) s = `[${s}](${t.href})`;
  return s;
}).join('');
async function children(id, token) {
  const out = []; let cur = null;
  do {
    const j = await nf(`/blocks/${id}/children?page_size=100${cur ? '&start_cursor=' + cur : ''}`, token);
    out.push(...j.results); cur = j.has_more ? j.next_cursor : null;
  } while (cur);
  return out;
}
async function blocksMd(id, token, depth, queue, indent = '') {
  let md = '', n = 0;
  for (const b of await children(id, token)) {
    const t = b.type, v = b[t] || {};
    let line;
    switch (t) {
      case 'heading_1': line = '# ' + rt(v.rich_text); break;
      case 'heading_2': line = '## ' + rt(v.rich_text); break;
      case 'heading_3': line = '### ' + rt(v.rich_text); break;
      case 'bulleted_list_item': case 'toggle': line = '- ' + rt(v.rich_text); break;
      case 'numbered_list_item': line = (++n) + '. ' + rt(v.rich_text); break;
      case 'to_do': line = `- [${v.checked ? 'x' : ' '}] ` + rt(v.rich_text); break;
      case 'quote': line = '> ' + rt(v.rich_text); break;
      case 'callout': line = '> ' + ((v.icon && v.icon.emoji) || '') + ' ' + rt(v.rich_text); break;
      case 'code': line = '```' + (v.language || '') + '\n' + rt(v.rich_text) + '\n```'; break;
      case 'divider': line = '---'; break;
      case 'child_page': line = `[하위 페이지] ${v.title}`; queue.push({ id: b.id, title: v.title }); break;
      case 'child_database': line = `[데이터베이스] ${v.title} (내용은 못 가져와요)`; break;
      case 'bookmark': case 'embed': case 'link_preview': line = v.url || ''; break;
      case 'image': case 'file': case 'pdf': case 'video': line = `[${t}]`; break;
      case 'table_row': line = '| ' + (v.cells || []).map(rt).join(' | ') + ' |'; break;
      default: line = v.rich_text ? rt(v.rich_text) : '';
    }
    if (t !== 'numbered_list_item') n = 0;
    md += indent + line + '\n';
    if (b.has_children && t !== 'child_page' && t !== 'child_database' && depth < 3) md += await blocksMd(b.id, token, depth + 1, queue, indent + '  ');
  }
  return md;
}
async function pageTitle(id, token) {
  const p = await nf('/pages/' + id, token);
  for (const k in p.properties || {}) if (p.properties[k].type === 'title') return rt(p.properties[k].title) || '제목 없음';
  return '제목 없음';
}
function parseNotionId(s) {
  const all = String(s || '').replace(/-/g, '').match(/[0-9a-f]{32}/gi);
  return all ? all[all.length - 1] : null;
}
async function syncNotion(value, dest, token) {
  if (!token) throw new Error('Notion 키를 먼저 넣어 주세요');
  const id = parseNotionId(value);
  if (!id) throw new Error('Notion 페이지 주소를 알아볼 수 없어요');
  reset(dest);
  const queue = [{ id, title: null }], seen = new Set();
  let count = 0, rootTitle = null;
  while (queue.length && count < 40) {
    const p = queue.shift();
    if (seen.has(p.id)) continue;
    seen.add(p.id);
    const title = p.title || await pageTitle(p.id, token);
    if (!rootTitle) rootTitle = title;
    const md = `# ${title}\n\n` + await blocksMd(p.id, token, 0, queue);
    fs.writeFileSync(path.join(dest, safe(title) + '-' + p.id.replace(/-/g, '').slice(0, 6) + '.md'), md, 'utf8');
    count++;
  }
  return { label: rootTitle, dir: dest, count };
}

// ---------- AI한테 보여줄 파일 목록 ----------
function listTree(dir, max = 60) {
  const out = [];
  const walk = (d, rel, depth) => {
    let es; try { es = fs.readdirSync(d, { withFileTypes: true }); } catch { return; }
    es = es.filter(e => !/^(\.git|node_modules|\.venv|__pycache__)$/.test(e.name)).sort((a, b) => (b.isDirectory() - a.isDirectory()) || a.name.localeCompare(b.name));
    for (const e of es) {
      if (out.length >= max) return;
      const r = rel ? rel + '/' + e.name : e.name;
      out.push(e.isDirectory() ? r + '/' : r);
      if (e.isDirectory() && depth < 1) walk(path.join(d, e.name), r, depth + 1);
    }
  };
  walk(dir, '', 0);
  return out;
}

module.exports = { parseRepo, ghUser, syncGithub, notionUser, syncNotion, parseNotionId, listTree };
