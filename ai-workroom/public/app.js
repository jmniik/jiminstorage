'use strict';
// ---------- 아이콘 ----------
const P = {
  plus: 'M12 5v14M5 12h14', x: 'M18 6 6 18M6 6l12 12', chev: 'm6 9 6 6 6-6',
  pencil: 'M4 20h4L18.5 9.5a2.8 2.8 0 0 0-4-4L4 16v4zM13.5 6.5l4 4',
  search: 'M10 17a7 7 0 1 0 0-14 7 7 0 0 0 0 14zM21 21l-6-6',
  drawer: 'M3 4h18v4H3zM5 8v11a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8M10 12h4',
  chip: 'M6 6h12v12H6zM10 10h4v4h-4zM9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4',
  film: 'M4 4h16v16H4zM8 4v16M16 4v16M4 9h4M4 15h4M16 9h4M16 15h4',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2M16 3.13a4 4 0 0 1 0 7.75M21 21v-2a4 4 0 0 0-3-3.85',
  send: 'M10 14 21 3M21 3l-6.5 18a.55.55 0 0 1-1 0L10 14l-7-3.5a.55.55 0 0 1 0-1L21 3',
  reply: 'M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11',
  download: 'M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 11l5 5 5-5M12 4v12',
  copy: 'M8 8h12v12H8zM16 8V4H4v12h4',
  chat: 'M3 20l1.3-3.9A9 8 0 1 1 7.7 19L3 20',
  notes: 'M5 3h14v18H5zM9 7h6M9 11h6M9 15h4',
  chart: 'M3 13h4v7H3zM10 9h4v11h-4zM17 5h4v15h-4z',
  broom: 'M19 3l-7 7M8.5 13.5 14 19c-3 2-8 2-11 0 0-3 1-6 5.5-5.5zM10 12l2 2',
  sideClose: 'M4 4h16v16H4zM9 4v16M16 10l-2 2 2 2', sideOpen: 'M4 4h16v16H4zM9 4v16M13 10l2 2-2 2',
  grip: 'M5 9h.01M12 9h.01M19 9h.01M5 15h.01M12 15h.01M19 15h.01',
  photo: 'M4 5h16v14H4zM4 16l5-5 4 4 2-2 5 5M15 9h.01',
  refresh: 'M20 11A8 8 0 0 0 5 7M4 3v4h4M4 13a8 8 0 0 0 15 4M20 21v-4h-4',
  trash: 'M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3',
  file: 'M14 3H6v18h12V7zM14 3v4h4',
  link: 'M10 14a3.5 3.5 0 0 0 5 0l4-4a3.5 3.5 0 0 0-5-5l-.5.5M14 10a3.5 3.5 0 0 0-5 0l-4 4a3.5 3.5 0 0 0 5 5l.5-.5',
  check: 'M5 12l5 5 10-10', up: 'm6 15 6-6 6 6', down: 'm6 9 6 6 6-6',
  gear: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z',
  plug: 'M9 7V3M15 7V3M6 7h12v4a6 6 0 0 1-12 0zM12 17v4',
  folder: 'M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z',
  dots: 'M5 12h.01M12 12h.01M19 12h.01',
  target: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 12h.01',
  history: 'M3 12a9 9 0 1 0 3-6.7M3 4v4h4M12 8v4l3 2',
  calendar: 'M4 5h16v15H4zM4 10h16M8 3v4M16 3v4',
};
const ic = (n, s = 18) => n === 'stop'
  ? `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24"><rect x="6.5" y="6.5" width="11" height="11" rx="2" fill="currentColor"/></svg>`
  : `<svg class="ico" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${n === 'grip' || n === 'dots' ? 3 : 2}" stroke-linecap="round" stroke-linejoin="round"><path d="${P[n]}"/></svg>`;

// ---------- 상태 ----------
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const S = {
  config: null, rooms: [], status: {}, usage: {}, busy: new Set(), home: '',
  cur: localStorage.getItem('cur'), msgs: [], openTh: new Set(), typing: {}, unread: {},
  reply: null, files: [], drawerTab: 'img',
  memos: JSON.parse(localStorage.getItem('memos') || '[]'),
  secs: JSON.parse(localStorage.getItem('secs') || '{}'),
  search: { on: false, q: '', hits: [], i: 0 },
  view: localStorage.getItem('view') || 'talk', conns: {},
};
const room = () => S.rooms.find(r => r.id === S.cur);
const member = id => (S.config.members || []).find(m => m.id === id);

async function api(url, opt = {}) {
  const raw = opt.raw;
  const r = await fetch(url, {
    method: opt.method || (opt.body !== undefined ? 'POST' : 'GET'),
    headers: raw ? {} : { 'Content-Type': 'application/json' },
    body: raw ? opt.body : (opt.body !== undefined ? JSON.stringify(opt.body) : undefined),
  });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || r.statusText);
  return j;
}
function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }

// ---------- 프로필 ----------
function avatar(m, size = 32) {
  if (!m) return `<div class="av" style="width:${size}px;height:${size}px;background:#888780">?</div>`;
  const init = esc(m.name.slice(0, 1).toUpperCase());
  let inner = init;
  if (m.avatar) inner = `<img class="photo" src="${esc(m.avatar)}" alt="">`;
  else if (m.logo) inner = `<img class="logo" src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${esc(m.logo)}.svg" alt="" onerror="this.replaceWith(document.createTextNode('${init}'))">`;
  return `<div class="av" style="width:${size}px;height:${size}px;background:${esc(m.color)};font-size:${Math.round(size * .4)}px">${inner}</div>`;
}

// ---------- HTML 미리보기 (오른쪽 패널) ----------
const PVCODE = [];
let PV = null; // { title, url } 또는 { title, code }
function openPreview(o) {
  PV = o; $('#pvTitle').textContent = o.title || '미리보기';
  const f = $('#pvFrame');
  if (o.code != null) { f.removeAttribute('src'); f.srcdoc = o.code; } else { f.removeAttribute('srcdoc'); f.src = o.url; }
  $('#app').classList.add('pv'); $('#drawer').classList.remove('show'); closePop();
}
function closePreview() { PV = null; $('#app').classList.remove('pv'); const f = $('#pvFrame'); f.removeAttribute('srcdoc'); f.src = 'about:blank'; }
const isHtmlFile = f => /\.html?$/i.test(f);

// ---------- @부르기 ----------
const roomMs = () => { const r = room(); return r ? r.members.map(member).filter(Boolean) : []; };
const keysOf = m => [m.name, m.id, ...(m.aliases || [])].map(x => String(x).toLowerCase());
// 서버와 같은 규칙: 글 안에 "@이름"이 있으면 그 AI만 답한다
const ALL = { id: '*', name: '전체', aliases: ['모두'] };
const mentioned = text => { const low = String(text).toLowerCase(); if (/@(전체|모두)/.test(low)) return roomMs(); return roomMs().filter(m => keysOf(m).some(k => low.includes('@' + k))); };
function mentionHL(s) {
  const names = (S.config ? S.config.members : []).flatMap(m => [m.name, m.id, ...(m.aliases || [])]).concat('전체', '모두').filter(Boolean).map(esc).sort((a, b) => b.length - a.length);
  if (!names.length) return s;
  const re = new RegExp('@(' + names.map(n => n.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')', 'gi');
  return s.replace(re, '<span class="ment">$&</span>');
}
const MT = { on: false, list: [], i: 0, start: 0 };
function mentionCheck() {
  const t = ta(), pos = t.selectionStart, before = t.value.slice(0, pos);
  const mt = before.match(/(^|\s)@([^\s@]*)$/);
  if (!mt) return mentionClose();
  const q = mt[2].toLowerCase();
  MT.list = (roomMs().length > 1 ? [...roomMs(), ALL] : roomMs()).filter(m => keysOf(m).some(k => k.startsWith(q)));
  if (!MT.list.length) return mentionClose();
  MT.on = true; MT.start = pos - mt[2].length - 1; MT.i = Math.min(MT.i, MT.list.length - 1);
  const r = room();
  $('#mentionPop').innerHTML = '<div class="mp-h">누가 답할지 고르기</div>' + MT.list.map((m, i) => `<button class="${i === MT.i ? 'on' : ''}" data-mi="${i}">${m === ALL ? `<i class="mp-all">${ic('users', 16)}</i>` : avatar(m, 22)}<b>${esc(m.name)}</b><span>${m === ALL ? '다 같이 답하기' : esc((r.roles || {})[m.id] || '')}</span></button>`).join('');
  $('#mentionPop').classList.add('show');
}
function mentionClose() { MT.on = false; MT.i = 0; $('#mentionPop').classList.remove('show'); }
function mentionPick(i) {
  const m = MT.list[i]; if (!m) return;
  const t = ta(), pos = t.selectionStart;
  t.value = t.value.slice(0, MT.start) + '@' + m.name + ' ' + t.value.slice(pos);
  const c = MT.start + m.name.length + 2; t.setSelectionRange(c, c); t.focus();
  mentionClose(); updateTo(); autosize();
}
function mentionKey(e) {
  if (!MT.on) return false;
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { MT.i = (MT.i + (e.key === 'ArrowDown' ? 1 : -1) + MT.list.length) % MT.list.length; mentionCheck(); }
  else if ((e.key === 'Enter' || e.key === 'Tab') && !e.isComposing) mentionPick(MT.i);
  else if (e.key === 'Escape') mentionClose();
  else return false;
  e.preventDefault(); e.stopPropagation(); return true;
}
// 입력창 위에 "누구한테 가는지" 표시
function updateTo() {
  const b = $('#toBar'), ms = mentioned(ta().value);
  if (!ms.length) { b.classList.remove('show'); return; }
  b.innerHTML = `${ms.map(m => avatar(m, 18)).join('')}<span><b>${ms.map(m => esc(m.name)).join(', ')}</b>${ms.length < roomMs().length ? '만' : ''} 답해요</span>`;
  b.classList.add('show');
}

// ---------- 글 꾸미기 ----------
// 제목(###)·인용(>)·구분선·표는 기호 대신 보기 좋은 모양으로 바꾼다. s는 이미 esc를 거친 글.
function blocks(s) {
  const L = s.split('\n'), out = [];
  const cells = l => l.trim().replace(/^\||\|$/g, '').split('|').map(x => x.trim());
  for (let i = 0; i < L.length; i++) {
    const l = L[i]; let m;
    if (/^\s*\|.*\|\s*$/.test(l) && /^\s*\|[\s:|-]*-[\s:|-]*\|\s*$/.test(L[i + 1] || '')) {
      const rows = []; let j = i + 2;
      while (j < L.length && /^\s*\|.*\|\s*$/.test(L[j])) rows.push(cells(L[j++]));
      out.push({ b: 1, h: `<div class="mdt"><table><tr>${cells(l).map(x => `<th>${x}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table></div>` });
      i = j - 1;
    } else if ((m = l.match(/^\s*#{1,6}\s+(.+)$/))) out.push({ h: `<b>${m[1].replace(/<\/?b>/g, '')}</b>` });
    else if ((m = l.match(/^\s*&gt;\s?(.*)$/))) out.push({ h: m[1] });
    else if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) out.push({ h: '' });
    else out.push({ h: l });
  }
  // 표는 칸이 따로라서 앞뒤 줄바꿈을 하나씩 뺀다
  return out.map((o, i) => (i && !o.b && !out[i - 1].b ? '\n' : '') + o.h).join('').replace(/\n{3,}/g, '\n\n');
}
function fmt(text) {
  const parts = String(text).split(/```/);
  return parts.map((p, i) => {
    if (i % 2) { const nl = p.indexOf('\n'); const lang = nl >= 0 ? p.slice(0, nl).trim() : ''; const code = nl >= 0 && /^[\w+#.-]*$/.test(lang) ? p.slice(nl + 1) : p; const isHtml = /^(html?|svg)$/i.test(lang) || /^\s*(<!doctype html|<html|<svg)/i.test(code); return `<pre><code>${esc(code.replace(/\n$/, ''))}</code></pre>` + (isHtml ? `<button class="pvbtn" data-act="pvCode" data-i="${PVCODE.push(code) - 1}">${ic('eye', 14)}미리보기</button>` : ''); }
    let s = esc(p);
    s = mentionHL(s);
    s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>').replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>');
    s = s.replace(/\[([^\]\n]+)\]\((https?:\/\/[^\s<)]+)\)|(https?:\/\/[^\s<]+[^\s<.,)])/g, (_, t, u, raw) => `<a href="${u || raw}" target="_blank" rel="noopener">${t || raw}</a>`);
    return blocks(s);
  }).join('');
}
const hhmm = ts => { const d = new Date(ts); const h = d.getHours(); return `${h < 12 ? '오전' : '오후'} ${h % 12 || 12}:${String(d.getMinutes()).padStart(2, '0')}`; };
const fmtNum = n => n >= 1000 ? (n / 1000).toFixed(n >= 10000 ? 0 : 1) + 'k' : String(n);

// ---------- 사이드바 (아이콘 줄에서 고른 메뉴만 보여줌) ----------
const VIEWS = { talk: ['chat', '톡방'], board: ['notes', '프로젝트 보드'], drawer: ['drawer', '서랍'], link: ['plug', '연결'], cal: ['calendar', '게시물 캘린더'] };
const SLOGO = n => `<img class="slogo" src="https://cdn.jsdelivr.net/npm/simple-icons@latest/icons/${n}.svg" alt="">`;
const scIcon = u => { const h = String(u).split('/')[2] || ''; const n = [['notion', /(^|\.)notion\.(so|site|com)$/], ['instagram', /(^|\.)instagram\.com$/], ['youtube', /(^|\.)(youtube\.com|youtu\.be)$/]].find(([, re]) => re.test(h)); return n ? SLOGO(n[0]) : ic('link', 16); };
const LINK_IC = { folder: ic('folder', 16), github: SLOGO('github'), notion: SLOGO('notion') };
// 채팅·서랍에서 바로 보는 사진과 영상. 영상은 누르면 크게 재생한다(채팅이 새로 그려져도 안 끊기게).
const isVideoFile = f => /\.(mp4|mov|webm)$/i.test(f);
const isMediaFile = f => isVideoFile(f) || /\.(png|jpe?g|gif|webp)$/i.test(f);
const mediaTag = (rid, f) => { const u = `/files/${rid}/${encodeURIComponent(f)}`; return isVideoFile(f) ? `<span class="vid" data-video="${u}" role="button" tabindex="0" aria-label="영상 재생"><video src="${u}#t=0.1" preload="metadata" muted playsinline></video></span>` : `<img src="${u}" alt="" data-view>`; };
function renderRail() {
  document.querySelectorAll('.ri[data-pane]').forEach(b => { if (!b.innerHTML) b.innerHTML = ic(VIEWS[b.dataset.pane][0], 19); b.classList.toggle('on', b.dataset.pane === S.view && !$('#app').classList.contains('collapsed')); });
  document.querySelectorAll('.ri[data-icon]').forEach(b => { if (!b.innerHTML) b.innerHTML = ic(b.dataset.icon, 19); });
}
function stack(r) {
  return `<span class="stk">${r.members.map(id => { const m = member(id); return m ? avatar(m, 18) : ''; }).join('')}</span>`;
}
function renderSide() {
  const c = S.config, r = room();
  $('#wrName').textContent = c.workroomName;
  document.title = r ? `${r.name} · ${c.workroomName}` : c.workroomName;
  $('#members').innerHTML = c.members.map(m => { const st = (S.status[m.id] || { state: 'unknown' }).state; const full = liveWins(m.id).find(w => w.used >= 100); return `<div class="mwrap tip" data-member="${m.id}" data-tip="${esc(m.name)}${full ? ' · ' + full.name + ' 한도 다 참' : ''}">${avatar(m, 26)}<span class="dot ${full ? 'full' : st}"></span></div>`; }).join('')
    + `<button class="mwrap add tip" data-act="addMember" data-tip="AI 추가">${ic('plus', 13)}</button>`;
  $('#app').classList.toggle('cal', S.view === 'cal');
  let h = '';
  if (S.view === 'cal') h = calSideHTML();
  else if (S.view === 'talk') {
    h = `<div class="lab">톡방</div>` + S.rooms.map(x => `<div class="item${x.id === S.cur ? ' sel' : ''}" data-room="${x.id}"><span class="nm">${esc(x.name)}</span><span class="r">${S.unread[x.id] ? `<b class="badge">${S.unread[x.id]}</b>` : stack(x)}</span></div>`).join('')
      + `<div class="item dim" data-act="newRoom">${ic('plus', 16)}새 톡방</div>`;
  } else if (S.view === 'board') {
    h = `<div class="lab">프로젝트 보드</div>` + (S.rooms.map(x => {
      const head = `<div class="item${x.id === S.cur ? ' sel' : ''}" data-board="${x.id}">${ic('file', 16)}<span class="nm">${esc(x.name)}</span></div>`;
      if (x.id !== S.cur) return head;
      const subs = [['target', '목표', '#D85A30'], ['users', '담당', '#1D9E75'], ['history', '최근 변경', '#378ADD'], ['calendar', '지난 요약', '#7F77DD']];
      return head + `<div class="tree">${subs.map(([i, n, col]) => `<div class="item" data-board="${x.id}"><span style="color:${col};display:flex">${ic(i, 15)}</span>${n}</div>`).join('')}</div>`;
    }).join('') || '<div class="item dim">톡방을 만들면 생겨요</div>');
  } else if (S.view === 'drawer') {
    const files = S.msgs.flatMap(m => m.files || []);
    const nImg = files.filter(isMediaFile).length;
    const nLink = new Set(S.msgs.flatMap(m => m.text.match(/https?:\/\/[^\s<>"')]+/g) || [])).size;
    const row = (tab, icn, n, cnt) => `<div class="item" data-act="openDrawer" data-tab="${tab}">${ic(icn, 16)}${n}<span class="r">${cnt ?? ''}</span></div>`;
    h = r ? `<div class="lab">서랍 · ${esc(r.name)}</div>` + row('img', 'photo', '사진·영상', nImg) + row('file', 'file', '파일', files.length - nImg) + row('link', 'link', '링크', nLink) + row('arc', 'drawer', '보관함', '')
      : '<div class="lab">서랍</div><div class="item dim">톡방을 먼저 골라 주세요</div>';
  } else if (S.view === 'link') {
    const acct = (svc, n) => { const st = (S.conns || {})[svc] || {}; return `<div class="item" data-act="connAcct" data-id="${svc}">${SLOGO(svc)}${n}<span class="r">${st.on ? '키 있음' : (svc === 'github' ? '키 없음' : '키 필요')}</span></div>`; };
    h = `<div class="lab">바로가기</div>` + (c.shortcuts || []).map(x => `<div class="item" data-act="openShortcut" data-id="${x.id}" title="새 창으로 열기">${scIcon(x.url)}<span class="nm">${esc(x.name)}</span><span class="r"><button class="ibtn" data-act="editShortcut" data-id="${x.id}" aria-label="${esc(x.name)} 고치기" style="width:24px;height:24px">${ic('pencil', 13)}</button></span></div>`).join('')
      + `<div class="item dim" data-act="editShortcut">${ic('plus', 16)}바로가기 추가</div>`
      + `<div class="lab">AI가 읽는 계정</div>` + acct('github', 'GitHub') + acct('notion', 'Notion');
    if (r) {
      h += `<div class="lab">이 톡방에 연결한 자료</div>` + (r.links || []).map(x => `<div class="item" data-act="linkMenu" data-id="${x.id}">${LINK_IC[x.type]}<span class="nm">${esc(x.label || x.value)}</span><span class="r">${x.error ? `<span class="err">${ic('x', 14)}</span>` : ''}</span></div>`).join('')
        + `<div class="item dim" data-act="addLink">${ic('plus', 16)}자료 연결 (폴더 · GitHub · Notion)</div>`;
    }
  }
  $('#sideScroll').innerHTML = h;
  const p = c.profile || { name: '나', role: '' };
  $('#me').innerHTML = `${p.avatar ? `<div class="av" style="width:30px;height:30px"><img class="photo" src="${esc(p.avatar)}" alt=""></div>` : `<div class="av" style="width:30px;height:30px;background:#BED4E8;color:#1F3A52;font-size:13px">${esc(p.name.slice(0, 1))}</div>`}<div class="who"><b>${esc(p.name)}</b><span>${esc(p.role || '')}</span></div><span class="more">${ic('dots', 16)}</span>`;
  renderRail(); renderUsage();
}
// 실제 사용 한도 (데스크앱 등에서 쓴 양까지 포함). 리셋 시각이 지난 값은 0으로 본다.
const liveWins = id => ((S.limits || {})[id] || { windows: [] }).windows.map(w => w.resetsAt && w.resetsAt < Date.now() ? { ...w, used: 0 } : w);
const limColor = (u, base) => u >= 90 ? '#E24B4A' : u >= 75 ? '#EF9F27' : base;
const whenReset = ms => { if (!ms) return ''; const d = new Date(ms), now = new Date(); const day = d.toDateString() === now.toDateString() ? '오늘' : ['일', '월', '화', '수', '목', '금', '토'][d.getDay()] + '요일'; return `${day} ${hhmm(ms)} 리셋`; };
function renderUsage() {
  let top = { used: 0, color: '#D85A30', who: '' };
  for (const m of S.config.members) for (const w of liveWins(m.id)) if (w.used >= top.used) top = { used: w.used, color: m.color, who: `${m.name} ${w.name}` };
  const C = 2 * Math.PI * 7, len = C * top.used / 100, col = limColor(top.used, top.color);
  $('#usage').innerHTML = `<svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="7" fill="none" stroke="var(--line)" stroke-width="2.5"/><circle cx="9" cy="9" r="7" fill="none" stroke="${esc(col)}" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="${len.toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 9 9)" ${top.used ? '' : 'opacity="0"'}/></svg><b>사용 한도</b><span class="imgn" title="오늘 GPT가 만든 이미지">${ic('photo', 14)}${(S.images || {}).today || 0}장</span><span class="pct" title="${esc(top.who)}" style="${top.used >= 90 ? 'color:#E24B4A' : ''}">${top.used}%</span>`;
}
// 프로필 사진: 큰 사진을 작은 동그라미에 바로 넣으면 선이 깨져 보여서, 가운데를 정사각형으로 잘라 144px로 곱게 줄여서 올린다
async function shrinkAvatar(file, N = 144) {
  const bmp = await createImageBitmap(file), s = Math.min(bmp.width, bmp.height);
  let src = bmp, sx = (bmp.width - s) / 2, sy = (bmp.height - s) / 2, cur = s;
  while (true) { // 한 번에 줄이지 않고 절반씩 줄여야 선이 안 깨진다
    const n = Math.max(N, Math.ceil(cur / 2)), cv = document.createElement("canvas"); cv.width = cv.height = n;
    const g = cv.getContext("2d"); g.imageSmoothingQuality = "high"; g.drawImage(src, sx, sy, cur, cur, 0, 0, n, n);
    src = cv; sx = sy = 0; cur = n; if (n === N) break;
  }
  return new Promise(r => src.toBlob(r, "image/png"));
}
// ---------- 채팅 ----------
function renderHeader() {
  const r = room();
  $('#chatTitle').innerHTML = r ? `<span>${esc(r.name)}</span><button class="ibtn" data-act="renameRoom" title="이름 바꾸기" style="width:26px;height:26px">${ic('pencil', 15)}</button>` : '<span>톡방을 골라 주세요</span>';
  const cb = $('#collabBtn');
  cb.classList.toggle('on', !!(r && r.collab));
  cb.dataset.tip = r && r.collab ? '협업 모드 켜짐' : '협업 모드 꺼짐 (AI마다 1:1 대화)';
  const mb = $('#modelBtn'), picked = r ? r.members.filter(id => (r.models || {})[id]).length : 0;
  mb.classList.toggle('on', !!picked); mb.dataset.tip = picked ? '모델: ' + r.members.filter(id => (r.models || {})[id]).map(id => r.models[id].name).join(', ') : '모델 고르기';
  $('#tools').style.visibility = r ? 'visible' : 'hidden';
}
function bubbleHTML(m, quote) {
  const r = room();
  let inner = '';
  if (quote && m.replyTo) {
    const q = S.msgs.find(x => x.id === m.replyTo);
    if (q) inner += `<div class="quote">${esc(q.role === 'user' ? '나' : (member(q.ai) || {}).name)}: ${esc(q.text.slice(0, 60))}</div>`;
  }
  inner += `<div class="c">${fmt(m.text)}</div>`;
  if (m.files && m.files.length) {
    inner += '<div class="att">' + m.files.map(f => isMediaFile(f)
      ? mediaTag(r.id, f)
      : `<a class="file" href="/files/${r.id}/${encodeURIComponent(f)}" target="_blank">${ic('file', 14)}${esc(f.replace(/^[0-9a-f]{8}-/, ''))}</a>`).join('') + '</div>';
  }
  if (m.media && m.media.length) {
    inner += '<div class="att">' + [...m.media].sort((a, b) => /\.(mp4|webm|mov)$/i.test(b.p) - /\.(mp4|webm|mov)$/i.test(a.p)).map(f => {
      const u = `/linked/${r.id}/${f.lid}/${f.p.split('/').map(encodeURIComponent).join('/')}?v=${m.ts}`, n = esc(f.p.split('/').pop());
      return /\.(mp4|webm|mov)$/i.test(f.p) ? `<figure class="mkvid"><video src="${u}" controls playsinline preload="metadata"></video><figcaption>${n}</figcaption></figure>`
        : /\.(png|jpe?g|gif|webp)$/i.test(f.p) ? `<img src="${u}" alt="" data-view>` : `<a class="file" href="${u}" target="_blank">${ic('file', 14)}${n}</a>`;
    }).join('') + '</div>';
  }
  const err = m.status && m.status !== 'cmd' ? ' err' : '';
  return `<div class="bub${err}">${inner}</div>`;
}
// 만들기 카드: 시작 버튼 → 진행 상황 → 끝
const mmss = s => s >= 60 ? `${Math.floor(s / 60)}분 ${s % 60}초` : `${s}초`;
function makeCard(x) {
  const k = x.make, run = (S.making || {})[S.cur], b = (t, c = '') => `<button class="btn ${c}" data-act="makeGo" data-id="${x.id}">${t}</button>`;
  if (k.state === 'running') return `<div class="mkcard"><b>만드는 중 <span data-mkat="${run ? run.at : ''}"></span></b><span class="mkstep">${esc(run ? run.step : '')}</span><button class="btn" data-act="makeStop">${ic('stop', 14)} 멈추기</button></div>`;
  if (k.state === 'done') return `<span class="meta">만들기 끝 · ${mmss(k.secs || 0)}</span>`;
  return `<div class="mkcard"><b>${esc(k.task)}</b>${k.state === 'ready' ? '<span class="mkstep">시작하면 Claude가 연결한 폴더에 새 파일을 만들어요</span>' : `<span class="mkstep">${k.state === 'error' ? '실패' : '멈춤'}${k.note ? ' · ' + esc(k.note) : ''}</span>`}${b(k.state === 'ready' ? '시작' : '다시 시작', 'pri')}</div>`;
}
function madeInfo(x) {
  const d = x.made; if (!d.changed.length) return '';
  return `<div class="mkcard"><b>원래 있던 파일 ${d.changed.length}개가 바뀌었어요</b><span class="mkstep">${d.changed.slice(0, 5).map(c => esc(c.p.split('/').pop()) + (c.gone ? ' (지워짐)' : '')).join(', ')}${d.changed.length > 5 ? ' …' : ''}</span>${d.reverted ? '<span class="meta">되돌렸어요</span>' : `<button class="btn" data-act="makeRevert" data-id="${x.id}">원래대로 되돌리기</button>`}</div>`;
}
function mkTick() { document.querySelectorAll('[data-mkat]').forEach(e => { if (+e.dataset.mkat) e.textContent = mmss(Math.max(0, Math.round((Date.now() - e.dataset.mkat) / 1000))); }); }
setInterval(mkTick, 1000);
// 답글은 인스타 댓글처럼 원래 글 아래에 모은다. 답글에 단 답글도 같은 묶음에 시간순으로 들어간다.
const SHOW_SUB = 3; // 답글이 많으면 최근 것만 보여주고 나머지는 접는다
function threadRoots(L) {
  const by = new Map(L.map(x => [x.id, x])), root = new Map();
  for (const x of L) {
    const um = x.role === 'ai' ? by.get(x.q) : null;
    const p = x.role === 'user' ? by.get(x.replyTo) : um && um.replyTo && by.has(um.replyTo) ? um : null;
    root.set(x.id, p && root.has(p.id) ? root.get(p.id) : x.id);
  }
  return root;
}
const whenLabel = ts => { const d = new Date(ts); return (d.toDateString() === new Date().toDateString() ? '' : `${d.getMonth() + 1}월 ${d.getDate()}일 `) + hhmm(ts); };
function renderMsgs(keepScroll) {
  const box = $('#msgs');
  const r = room();
  const atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
  const L = S.msgs;
  if (S.reply && !L.some(x => x.id === S.reply.id)) { S.reply = null; updateReply(); }
  if (!r) { box.innerHTML = `<div class="empty">왼쪽에서 톡방을 고르거나<br><button class="btn" data-act="newRoom" style="margin-top:10px">새 톡방 만들기</button></div>`; return; }
  if (!L.length && !S.typing[r.id]) {
    box.innerHTML = `<div class="empty">아직 대화가 없어요.<br>프로젝트 보드에 목표를 적고 "역할 정하기"를 눌러 보거나,<br>바로 메시지를 보내 보세요.</div>`;
    return;
  }
  // 결론 정리 버튼: AI 둘 이상이 답한 가장 최근 질문의 마지막 답 아래에만
  const lastA = L.filter(x => x.role === 'ai' && x.q && !x.status && !x.conclusion).pop(), round = lastA ? L.filter(x => x.q === lastA.q) : [];
  const okA = round.filter(x => !x.status && !x.conclusion).length;
  const moreId = lastA && !S.busy.has(r.id) && okA === 1 && r.members.length > 1 ? lastA.id : '';
  const concId = lastA && !S.busy.has(r.id) && okA > 1 && !round.some(x => x.conclusion) ? round[round.length - 1].id : '';
  const root = threadRoots(L), subs = new Map();
  for (const x of L) if (root.get(x.id) !== x.id) { const k = root.get(x.id); subs.has(k) ? subs.get(k).push(x) : subs.set(k, [x]); }

  const cell = (x, sub, prev) => {
    const me = x.role === 'user', mm = me ? { color: "#BED4E8", ...(S.config.profile || { name: "나" }) } : member(x.ai);
    const roleName = x.conclusion ? '결론 정리' : !me && r.roles && r.roles[x.ai] ? esc(r.roles[x.ai]) : '';
    const acts = `<span class="acts"><button data-act="save" data-id="${x.id}" title="파일로 저장">${ic('download', 15)}</button><button data-act="copy" data-id="${x.id}" title="복사">${ic('copy', 15)}</button>${x.role === 'ai' && !x.status ? `<button data-act="toCal" data-id="${x.id}" title="캘린더에 넣기">${ic('calendar', 15)}</button>` : ''}</span>`;
    const meta = [whenLabel(x.ts)];
    if (x.board) meta.push('보드에 추가됨');
    if (x.searches) meta.push(`인터넷 검색 ${x.searches}번`);
    if (x.model) meta.push(esc(x.model));
    for (const w of x.lim || []) meta.push(`<span class="${w.to >= 80 ? 'hot' : ''}">${esc(w.name)} 한도 ${w.from !== undefined ? w.from + '% → ' : ''}${w.to}%</span>`);
    if (x.status === 'stopped') meta.push('멈춤');
    if (x.status === 'error') meta.push('실패');
    let more = '';
    if (x.roles && JSON.stringify(x.roles) !== JSON.stringify(r.roles || {})) more += `<button class="btn roles-ok" data-act="confirmRoles" data-id="${x.id}">${ic('check', 15)} 이 담당으로 확정</button>`;
    if (x.make) more += makeCard(x);
    if (x.made) more += madeInfo(x);
    if (x.id === moreId && !x.make) more += `<button class="btn roles-ok" data-act="more" data-q="${x.q}">${ic('users', 15)} 다른 AI 의견도 듣기</button>`;
    if (x.id === concId) more += `<button class="btn roles-ok" data-act="conclude" data-q="${x.q}">${ic('notes', 15)} 결론 정리</button>`;
    // 바로 위 글에 단 답글이면 누구한테 단 건지 뻔하니까 인용을 뺀다
    const quote = x.replyTo && x.replyTo !== prev && x.replyTo !== root.get(x.id);
    return `<div class="cm${me ? ' mine' : ''}${sub ? (me ? ' sub' : ' sub sub2') : ''}" data-mid="${x.id}">${mm ? avatar(mm, sub ? 26 : 36) : ''}<div class="cb"><div class="who"><b>${esc(mm ? mm.name : x.ai)}</b>${roleName ? `<span>${roleName}</span>` : ''}</div>${bubbleHTML(x, quote)}<div class="ft"><span>${meta.join(' · ')}</span><button data-act="reply" data-id="${x.id}">답글 달기</button>${x.tokens ? `<span class="tk">약 ${fmtNum(x.tokens)} 토큰</span>` : ''}</div>${more}</div>${acts}</div>`;
  };
  const rows = [], add = (key, html) => rows.push({ key, html });
  const put = (x, sub, prev) => add(x.id, cell(x, sub, prev));
  const t = S.typing[r.id], tm = t && member(t.ai), tRoot = t && t.q && root.has(t.q) && root.get(t.q) !== t.q ? root.get(t.q) : '';
  const typing = sub => add('typing', `<div class="cm${sub ? ' sub sub2' : ''}">${avatar(tm, sub ? 26 : 36)}<div class="cb"><div class="who"><b>${esc(tm ? tm.name : '')}</b>${t.label ? `<span>${esc(t.label)}</span>` : ''}</div><div class="line"><span class="typing"><i></i><i></i><i></i></span><button class="stop tip" data-act="stop" data-tip="멈추기" aria-label="멈추기">${ic('stop', 16)}</button></div></div></div>`);
  let prev = '';
  for (const m of L) {
    if (m.role === 'system') { add(m.id, `<div class="divider">${esc(m.text)}</div>`); continue; }
    if (root.get(m.id) !== m.id) continue;
    put(m, false, prev); prev = m.id;
    const ss = subs.get(m.id) || [];
    const open = S.openTh.has(m.id) || (S.search.on && S.search.q.trim());
    const must = x => (S.reply && S.reply.id === x.id) || (x.make && /ready|running/.test(x.make.state));
    const hide = open || ss.length <= SHOW_SUB + 1 ? 0 : ss.slice(0, -SHOW_SUB).filter(x => !must(x)).length;
    if (hide) add('more' + m.id, `<button class="cmore" data-act="openTh" data-id="${m.id}">이전 답글 ${hide}개 보기</button>`);
    else if (S.openTh.has(m.id) && ss.length > SHOW_SUB + 1) add('more' + m.id, `<button class="cmore" data-act="openTh" data-id="${m.id}">답글 접기</button>`);
    let p = m.id;
    ss.forEach((x, i) => { if (hide && i < ss.length - SHOW_SUB && !must(x)) return; put(x, true, p); p = x.id; });
    if (tRoot === m.id) typing(true);
  }
  if (t && !tRoot) typing(false);

  // 바뀐 칸만 새로 그린다. 재생 중인 영상이 끊기지 않게.
  const vids = new Map([...box.querySelectorAll('video')].map(v => [v.getAttribute('src'), { v, on: !v.paused }]));
  const old = new Map([...box.children].filter(n => n._key).map(n => [n._key, n])), fresh = [];
  const nodes = rows.map(o => {
    const had = old.get(o.key); if (had && had._html === o.html) return had;
    const d = document.createElement('div'); d.innerHTML = o.html; const n = d.firstElementChild; n._key = o.key; n._html = o.html; fresh.push(n); return n;
  });
  const keep = new Set(nodes);
  for (const n of [...box.children]) if (!keep.has(n)) n.remove();
  nodes.forEach((n, i) => { if (box.children[i] !== n) box.insertBefore(n, box.children[i] || null); });
  markReply();
  for (const n of fresh) n.querySelectorAll('video').forEach(v => { const o = vids.get(v.getAttribute('src')); if (o) { v.replaceWith(o.v); if (o.on) o.v.play().catch(() => {}); } });
  mkTick();
  const stick = !keepScroll || atBottom;
  for (const n of fresh) n.querySelectorAll('.att img').forEach(img => img.addEventListener('load', () => { if (stick && !S.reply && box.scrollHeight - box.scrollTop - box.clientHeight < img.offsetHeight + 80) box.scrollTop = box.scrollHeight; }, { once: true }));
  if (S.search.on && S.search.q) doSearch(false);
  if (stick && !S.reply) box.scrollTop = box.scrollHeight;
}
const rowOf = id => document.querySelector(`#msgs [data-mid="${id}"]`);
// 새 답이 화면 밖(위쪽 글의 답글 등)에 달리면 눌러서 갈 수 있게 알려준다
function jumpHint(m) {
  const b = $('#jump'), row = rowOf(m.id), box = $('#msgs').getBoundingClientRect(); if (!row) return;
  const y = row.getBoundingClientRect();
  if (y.top < box.bottom - 30 && y.bottom > box.top + 30) return;
  b.dataset.id = m.id; b.textContent = `${(member(m.ai) || {}).name || 'AI'}가 답했어요 ${y.top < box.top ? '↑' : '↓'}`; b.classList.add('show');
}

async function loadRoom(id) {
  S.cur = id; localStorage.setItem('cur', id || '');
  S.unread[id] = 0; S.reply = null; updateReply(); $('#jump').classList.remove('show');
  S.msgs = id ? await api(`/api/rooms/${id}/messages`) : [];
  renderSide(); renderHeader(); renderMsgs();
  // 마지막 글이 위쪽 글의 답글이면 그 자리로 간다
  const lm = S.msgs.filter(x => x.role !== 'system').pop(), row = lm && rowOf(lm.id); if (row && row !== $('#msgs').lastElementChild) row.scrollIntoView({ block: 'end' });
  if ($('#drawer').classList.contains('show')) renderDrawer();
}

// ---------- 입력 ----------
const ta = () => $('#input');
function autosize() { const t = ta(); t.style.height = 'auto'; t.style.height = Math.min(180, t.scrollHeight) + 'px'; }
const PH = $('#input') ? $('#input').placeholder : '메시지 입력 (@이름은 그 AI만, @전체는 다 같이)';
// 인스타처럼 입력칸은 맨 아래 하나. 답글을 달 때는 고른 글만 회색으로 표시한다.
function markReply() { document.querySelectorAll('#msgs .cm').forEach(n => {
  const on = !!S.reply && n.dataset.mid === S.reply.id, b = n.querySelector('[data-act="reply"]');
  n.classList.toggle('target', on); if (b) b.textContent = on ? '답글 취소' : '답글 달기';
}); }
function updateReply() { ta().placeholder = S.reply ? `${S.reply.name}에 답글 달기` : PH; markReply(); }
function renderChips() {
  $('#chips').innerHTML = S.files.map((f, i) => `<span class="chip">${f.thumb ? `<img src="${f.thumb}" alt="">` : ic('file', 14)}${esc(f.label)}<button class="ibtn" data-act="rmFile" data-i="${i}" style="width:20px;height:20px">${ic('x', 13)}</button></span>`).join('');
}
async function compressImage(file) {
  if (!/^image\/(png|jpe?g|webp)$/.test(file.type)) return { blob: file, name: file.name };
  const bmp = await createImageBitmap(file);
  const max = 1568, s = Math.min(1, max / Math.max(bmp.width, bmp.height));
  const cv = document.createElement('canvas'); cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
  cv.getContext('2d').drawImage(bmp, 0, 0, cv.width, cv.height);
  const blob = await new Promise(ok => cv.toBlob(ok, 'image/jpeg', 0.85));
  return { blob: blob.size < file.size ? blob : file, name: file.name.replace(/\.\w+$/, '') + (blob.size < file.size ? '.jpg' : file.name.match(/\.\w+$/)[0]) };
}
async function addFiles(list) {
  const r = room(); if (!r) return toast('톡방을 먼저 골라 주세요');
  for (const f of list) {
    try {
      const { blob, name } = await compressImage(f);
      const up = await api(`/api/rooms/${r.id}/upload?name=${encodeURIComponent(name)}`, { method: 'POST', body: blob, raw: true });
      S.files.push({ name: up.name, label: name, thumb: /^image\//.test(f.type) ? URL.createObjectURL(blob) : null });
    } catch (e) { toast('첨부 실패: ' + e.message); }
  }
  renderChips();
}
async function sendMsg() {
  const r = room(); if (!r) return toast('톡방을 먼저 골라 주세요');
  const text = ta().value.trim();
  if (!text && !S.files.length) return;
  if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission();
  const files = S.files, reply = S.reply;
  ta().value = ''; autosize(); updateTo(); S.files = []; renderChips(); S.reply = null; updateReply();
  try {
    await api(`/api/rooms/${r.id}/send`, { body: { text, replyTo: reply && reply.id, files: files.map(f => f.name) } });
  } catch (e) {
    toast(e.message);
    if (!ta().value && !S.files.length && S.cur === r.id) { ta().value = text; autosize(); updateTo(); S.files = files; renderChips(); S.reply = reply; updateReply(); }
  }
}

// ---------- 검색 ----------
function clearMarks() { document.querySelectorAll('#msgs mark').forEach(mk => mk.replaceWith(document.createTextNode(mk.textContent))); document.querySelectorAll('#msgs .c').forEach(c => c.normalize()); }
function doSearch(jump = true) {
  clearMarks();
  const q = S.search.q.trim().toLowerCase();
  if (q && S.search.on && $('#msgs [data-act="openTh"][data-id]') && [...document.querySelectorAll('#msgs .cmore')].some(b => /보기/.test(b.textContent))) { renderMsgs(true); return showHit(jump); } // 접힌 답글도 찾는다
  S.search.hits = [];
  if (q) {
    document.querySelectorAll('#msgs .c').forEach(c => {
      const w = document.createTreeWalker(c, NodeFilter.SHOW_TEXT);
      const nodes = []; while (w.nextNode()) nodes.push(w.currentNode);
      for (const n of nodes) {
        const t = n.textContent, low = t.toLowerCase();
        let idx = low.indexOf(q); if (idx < 0) continue;
        const frag = document.createDocumentFragment(); let last = 0;
        while (idx >= 0) {
          frag.append(t.slice(last, idx));
          const mk = document.createElement('mark'); mk.textContent = t.slice(idx, idx + q.length); frag.append(mk); S.search.hits.push(mk);
          last = idx + q.length; idx = low.indexOf(q, last);
        }
        frag.append(t.slice(last)); n.replaceWith(frag);
      }
    });
  }
  if (S.search.i >= S.search.hits.length) S.search.i = S.search.hits.length - 1;
  if (S.search.i < 0) S.search.i = 0;
  showHit(jump);
}
function showHit(jump) {
  const h = S.search.hits;
  $('#searchCnt').textContent = h.length ? `${S.search.i + 1}/${h.length}` : (S.search.q ? '없음' : '');
  h.forEach((m, i) => m.classList.toggle('cur', i === S.search.i));
  if (jump && h[S.search.i]) h[S.search.i].scrollIntoView({ block: 'center', behavior: 'smooth' });
}

// ---------- 서랍 ----------
async function renderDrawer() {
  const r = room(); const b = $('#dbody');
  document.querySelectorAll('#drawer .tabs button').forEach(x => x.classList.toggle('on', x.dataset.tab === S.drawerTab));
  if (!r) { b.innerHTML = ''; return; }
  const files = S.msgs.flatMap(m => (m.files || []).map(f => ({ f, ts: m.ts })));
  if (S.drawerTab === 'img') {
    const im = files.filter(x => isMediaFile(x.f)).reverse();
    b.innerHTML = im.length ? `<div class="grid">${im.map(x => mediaTag(r.id, x.f)).join('')}</div>` : '<div class="dempty">공유된 사진·영상이 없어요</div>';
  } else if (S.drawerTab === 'file') {
    const fl = files.filter(x => !isMediaFile(x.f)).reverse();
    b.innerHTML = fl.length ? fl.map(x => `<a class="drow" href="/files/${r.id}/${encodeURIComponent(x.f)}" target="_blank"${isHtmlFile(x.f) ? ` data-act="pvFile" data-f="${esc(x.f)}"` : ''}>${ic(isHtmlFile(x.f) ? 'eye' : 'file', 16)}<span>${esc(x.f.replace(/^[0-9a-f]{8}-/, ''))}</span></a>`).join('') : '<div class="dempty">공유된 파일이 없어요</div>';
  } else if (S.drawerTab === 'link') {
    const ls = [...new Set(S.msgs.flatMap(m => (m.text.match(/https?:\/\/[^\s<>"')]+/g) || [])))].reverse();
    b.innerHTML = ls.length ? ls.map(l => `<a class="drow" href="${esc(l)}" target="_blank" rel="noopener">${ic('link', 16)}<span>${esc(l)}</span></a>`).join('') : '<div class="dempty">공유된 링크가 없어요</div>';
  } else {
    const months = await api(`/api/rooms/${r.id}/archive`).catch(() => []);
    b.innerHTML = months.length ? months.map(mo => `<a class="drow" href="#" data-act="openArchive" data-month="${esc(mo)}">${ic('drawer', 16)}<span>${esc(mo)} 보관된 대화</span></a>`).join('') : '<div class="dempty">보관된 대화가 없어요.<br>기록 정리에서 60일 지난 대화를 압축 보관할 수 있어요.</div>';
  }
}

// ---------- 메모 창 ----------
function saveMemos() { localStorage.setItem('memos', JSON.stringify(S.memos)); }
let zTop = 30;
async function openMemo(spec) {
  const key = spec.kind + ':' + spec.roomId + (spec.month || '');
  let el = document.querySelector(`.memo[data-key="${CSS.escape(key)}"]`);
  if (el) { el.style.zIndex = ++zTop; return; }
  const rm = S.rooms.find(r => r.id === spec.roomId);
  if (!rm) return;
  let st = S.memos.find(m => m.key === key);
  if (!st) { const n = document.querySelectorAll('.memo').length; st = { key, kind: spec.kind, roomId: spec.roomId, month: spec.month, x: 60 + n * 28, y: 70 + n * 28, w: 300, h: 280 }; S.memos.push(st); saveMemos(); }
  el = document.createElement('div');
  el.className = 'memo'; el.dataset.key = key;
  Object.assign(el.style, { left: st.x + 'px', top: st.y + 'px', width: st.w + 'px', height: st.h + 'px', zIndex: ++zTop });
  const isBoard = spec.kind === 'board';
  el.innerHTML = `<div class="mh"><span style="color:#854F0B;display:flex">${ic('grip', 16)}</span><button class="ibtn" data-close title="닫기">${ic('x', 15)}</button></div>
    <div class="mt">${esc(rm.name)}${isBoard ? '' : ` · ${esc(spec.month)} 보관`}</div><div class="ms">${isBoard ? '자동 저장돼요' : '읽기 전용'}</div>
    <textarea spellcheck="false" ${isBoard ? '' : 'readonly'}></textarea>
    ${isBoard ? '<div class="mf"><button data-roles>역할 정하기</button></div>' : ''}`;
  $('#main').appendChild(el);
  const txt = el.querySelector('textarea');
  if (isBoard) {
    txt.value = (await api(`/api/rooms/${rm.id}/board`)).text;
    let t;
    txt.addEventListener('input', () => {
      el.querySelector('.ms').textContent = '저장 중…'; clearTimeout(t);
      t = setTimeout(async () => { await api(`/api/rooms/${rm.id}/board`, { method: 'PUT', body: { text: txt.value, from: 'memo' } }); el.querySelector('.ms').textContent = '자동 저장됨'; }, 600);
    });
    el.querySelector('[data-roles]').onclick = async () => {
      try { await api(`/api/rooms/${rm.id}/propose-roles`, { body: {} }); if (S.cur !== rm.id) loadRoom(rm.id); toast('담당 제안을 받는 중이에요'); } catch (e) { toast(e.message); }
    };
  } else {
    const list = await api(`/api/rooms/${rm.id}/archive/${encodeURIComponent(spec.month)}`);
    txt.value = list.filter(x => x.role !== 'system').map(x => `[${new Date(x.ts).toLocaleString('ko-KR')}] ${x.role === 'user' ? '나' : (member(x.ai) || { name: x.ai }).name}: ${x.text}`).join('\n\n');
  }
  el.addEventListener('mousedown', () => el.style.zIndex = ++zTop);
  el.querySelector('[data-close]').onclick = () => { el.remove(); S.memos = S.memos.filter(m => m.key !== key); saveMemos(); };
  const head = el.querySelector('.mh');
  head.addEventListener('mousedown', e => {
    if (e.target.closest('button')) return;
    e.preventDefault();
    const sx = e.clientX - el.offsetLeft, sy = e.clientY - el.offsetTop;
    const mv = ev => {
      const main = $('#main');
      el.style.left = Math.max(0, Math.min(main.clientWidth - 60, ev.clientX - sx)) + 'px';
      el.style.top = Math.max(0, Math.min(main.clientHeight - 40, ev.clientY - sy)) + 'px';
    };
    const upf = () => { removeEventListener('mousemove', mv); removeEventListener('mouseup', upf); st.x = el.offsetLeft; st.y = el.offsetTop; saveMemos(); };
    addEventListener('mousemove', mv); addEventListener('mouseup', upf);
  });
  new ResizeObserver(() => { if (el.isConnected) { st.w = el.offsetWidth; st.h = el.offsetHeight; saveMemos(); } }).observe(el);
}
async function refreshBoardMemo(roomId) {
  const el = document.querySelector(`.memo[data-key="${CSS.escape('board:' + roomId)}"]`);
  if (!el) return;
  const t = el.querySelector('textarea');
  if (document.activeElement === t) return;
  t.value = (await api(`/api/rooms/${roomId}/board`)).text;
}

// ---------- 팝업 ----------
function closePop() { document.querySelectorAll('.pop,.scrim').forEach(x => x.remove()); }
function pop(html, anchor, opts = {}) {
  closePop();
  const sc = document.createElement('div'); sc.className = 'scrim'; sc.onclick = closePop; document.body.appendChild(sc);
  const p = document.createElement('div'); p.className = 'pop' + (opts.menu ? ' menu' : ''); p.innerHTML = html; document.body.appendChild(p);
  const r = anchor ? anchor.getBoundingClientRect() : { left: innerWidth / 2 - 150, bottom: innerHeight / 3, right: innerWidth / 2 + 150, top: innerHeight / 3 };
  let x = opts.alignRight ? r.right - p.offsetWidth : r.left, y = r.bottom + 6;
  x = Math.max(8, Math.min(innerWidth - p.offsetWidth - 8, x));
  if (y + p.offsetHeight > innerHeight - 8) y = Math.max(8, r.top - p.offsetHeight - 6);
  Object.assign(p.style, { left: x + 'px', top: y + 'px' });
  const f = p.querySelector('input[type=text],input[type=number]'); if (f) { f.focus(); f.select && f.select(); }
  return p;
}
function askText(title, value, anchor, onOk, label = '이름') {
  const p = pop(`<h3>${esc(title)}</h3><label>${esc(label)}</label><input type="text" value="${esc(value)}"><div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>확인</button></div>`, anchor);
  const inp = p.querySelector('input');
  const ok = async () => { const v = inp.value.trim(); if (!v) return; closePop(); try { await onOk(v); } catch (e) { toast(e.message); } };
  p.querySelector('[data-ok]').onclick = ok; p.querySelector('[data-x]').onclick = closePop;
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing) ok(); });
}

// ---------- 파일 저장 ----------
const EXT = { js: 'js', javascript: 'js', ts: 'ts', typescript: 'ts', python: 'py', py: 'py', html: 'html', css: 'css', json: 'json', md: 'md', markdown: 'md', sh: 'sh', bash: 'sh', powershell: 'ps1', ps1: 'ps1', sql: 'sql', java: 'java', c: 'c', cpp: 'cpp', csv: 'csv', yaml: 'yml', yml: 'yml', xml: 'xml', txt: 'txt' };
async function saveMessage(m, anchor) {
  const r = room();
  const blocks = [...m.text.matchAll(/```([\w+#.-]*)\n([\s\S]*?)```/g)];
  let content = m.text, ext = 'md';
  if (blocks.length === 1) { content = blocks[0][2]; ext = EXT[blocks[0][1].toLowerCase()] || 'txt'; }
  const who = m.role === 'user' ? '나' : (member(m.ai) || { name: 'AI' }).name;
  const suggested = `${r.name}-${who}.${ext}`.replace(/[\\/:*?"<>|]/g, '_');
  if (window.showSaveFilePicker) {
    try {
      const h = await showSaveFilePicker({ suggestedName: suggested });
      const w = await h.createWritable(); await w.write(content); await w.close();
      return toast(`저장했어요: ${h.name}`);
    } catch (e) { if (e.name === 'AbortError') return; }
  }
  askText('파일로 저장', `${S.home}\\Documents\\${suggested}`, anchor, async v => { const j = await api('/api/save', { body: { path: v, content } }); toast('저장했어요: ' + j.path); }, '저장할 전체 경로 (없는 폴더는 새로 만들어요)');
}

// ---------- 동작 ----------
const actions = {
  toggleSide() { $('#app').classList.toggle('collapsed'); localStorage.setItem('collapsed', $('#app').classList.contains('collapsed') ? '1' : ''); renderRail(); },
  setView(v) {
    const app = $('#app');
    if (app.classList.contains('collapsed')) { app.classList.remove('collapsed'); localStorage.setItem('collapsed', ''); }
    else if (S.view === v) return actions.toggleSide();
    if (S.view === 'cal' && v !== 'cal' && !leaveEdit()) return;
    const was = S.view; S.view = v; localStorage.setItem('view', v);
    if (v === 'cal' && PV) closePreview();
    renderSide();
    if (v === 'cal') renderCal(); else if (was === 'cal') renderMsgs(true);
  },
  openDrawer(el) { S.drawerTab = el.dataset.tab; $('#drawer').classList.add('show'); renderDrawer(); },
  settings(el) {
    const p = pop(`<button data-a="rn">${ic('pencil', 16)}작업실 이름 바꾸기</button><button data-a="noti">${ic('refresh', 16)}AI 연결 다시 확인</button>`, el, { menu: true });
    p.querySelector('[data-a=rn]').onclick = () => actions.renameWr(el);
    p.querySelector('[data-a=noti]').onclick = async () => { closePop(); toast('연결 확인 중…'); S.status = await api('/api/status', { body: {} }); renderSide(); };
  },
  async usagePop(el) {
    try { S.images = (await api('/api/state')).images || S.images; renderUsage(); } catch { } // 작업실 밖에서 만든 것도 반영
    const im = S.images || { today: 0 }, md = d => `${+d.slice(5, 7)}월 ${+d.slice(8)}일`;
    const rows = S.config.members.map(m => {
      const ws = liveWins(m.id), lim = (S.limits || {})[m.id];
      const u = S.usage[m.id] || { tokens: 0, calls: 0 };
      const bars = ws.length ? ws.map(w => `<div class="ubar"><div class="t"><span>${esc(w.name)} <span style="color:var(--muted)">· ${whenReset(w.resetsAt)}</span></span><span style="${w.used >= 90 ? 'color:#E24B4A' : ''}">${w.used}% 사용</span></div><div class="track"><div class="fill" style="width:${w.used}%;background:${esc(limColor(w.used, m.color))}"></div></div></div>`).join('')
        : '<div class="ubar" style="font-size:12px;color:var(--muted)">아직 정보 없음 (한 번 부르면 나와요)</div>';
      return `<div style="margin:10px 0 2px;display:flex;align-items:center;gap:8px">${avatar(m, 20)}<b style="font-size:13px">${esc(m.name)}</b><span style="margin-left:auto;font-size:11px;color:var(--muted)">${lim ? hhmm(lim.at) + ' 기준' : ''}</span></div>${bars}<div style="font-size:11px;color:var(--muted);margin:-3px 0 4px">작업실에서 오늘 ${u.tokens.toLocaleString()} 토큰 · ${u.calls}회</div>${m.kind === 'codex' ? `<div class="imgrow">${ic('photo', 15)}<span>오늘 만든 이미지 <b>${im.today}장</b></span><span>${im.top ? `하루 최다 ${im.top.n}장 (${md(im.top.day)})` : ''}</span></div><div style="font-size:11px;color:var(--muted);margin:2px 0 4px">이미지 한도는 몇 장인지 알려주지 않아서 장수만 세요. 이 PC에서 GPT 프로그램으로 만든 것 전부예요.</div>` : ''}`;
    }).join('');
    const p = pop(`<h3>${ic('chart', 17)}사용 한도</h3><p>데스크앱 등 다른 곳에서 쓴 양까지 합친 실제 한도예요. AI를 부를 때마다 새로 받아와요.</p>${rows}<div class="btns"><button class="btn pri" data-x>닫기</button></div>`, el);
    p.style.maxWidth = '380px'; p.style.width = '340px';
    p.querySelector('[data-x]').onclick = closePop;
  },
  meMenu(el) {
    const pr = S.config.profile || {};
    const p = pop(`<button data-a="nm">${ic('pencil', 16)}이름 바꾸기</button><button data-a="role">${ic('pencil', 16)}한 줄 소개 바꾸기</button><button data-a="photo">${ic('photo', 16)}프로필 사진 바꾸기</button>${pr.avatar ? `<button data-a="reset">${ic('refresh', 16)}사진 지우기</button>` : ''}`, el, { menu: true });
    p.querySelector('[data-a=nm]').onclick = () => askText('내 이름', pr.name || '', el, v => api('/api/config', { body: { profile: { name: v } } }));
    p.querySelector('[data-a=role]').onclick = () => askText('한 줄 소개', pr.role || '', el, v => api('/api/config', { body: { profile: { role: v } } }), '소개');
    p.querySelector('[data-a=photo]').onclick = () => { closePop(); const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.onchange = async () => { const file = f.files[0]; if (!file) return; const blob = await shrinkAvatar(file).catch(() => null); await api(`/api/profile/avatar?ext=${blob ? 'png' : (file.name.split('.').pop() || 'png').toLowerCase()}`, { method: 'POST', body: blob || file, raw: true }); }; f.click(); };
    const rs = p.querySelector('[data-a=reset]'); if (rs) rs.onclick = async () => { closePop(); await api('/api/config', { body: { profile: { resetAvatar: true } } }); };
  },
  connAcct(el, svc) {
    const st = (S.conns || {})[svc] || {};
    const guide = svc === 'github'
      ? '공개 저장소는 키 없이 읽을 수 있어요. 비공개 저장소를 읽으려면 GitHub → Settings → Developer settings → Personal access tokens → Fine-grained tokens에서 키를 만들어 넣어 주세요. 권한은 Contents: Read-only 하나면 돼요.'
      : 'Notion → 설정 → 연결 → 통합 개발(또는 notion.so/profile/integrations)에서 내부 연결을 하나 만들고, 나온 키를 넣어 주세요. 그다음 읽게 할 페이지에서 ⋯ → 연결 → 방금 만든 연결을 추가해야 그 페이지만 읽혀요.';
    const p = pop(`<h3>${SLOGO(svc)}${svc === 'github' ? 'GitHub' : 'Notion'} 키</h3><p>${guide}</p>${st.on ? `<p>지금: <b>${esc(st.who || '연결됨')}</b>로 연결돼 있어요.</p>` : ''}<label>키 (이 PC의 작업실 데이터 폴더에만 저장돼요)</label><input type="password" autocomplete="off" placeholder="${st.on ? '새 키로 바꾸려면 입력' : '키 붙여넣기'}"><div class="btns">${st.on ? '<button class="btn dan" data-del>키 지우기</button>' : ''}<button class="btn" data-x>취소</button><button class="btn pri" data-ok>저장</button></div>`, el);
    const inp = p.querySelector('input'); inp.focus();
    p.querySelector('[data-x]').onclick = closePop;
    const dl = p.querySelector('[data-del]'); if (dl) dl.onclick = async () => { closePop(); S.conns = await api('/api/connections', { body: { service: svc, token: '' } }); renderSide(); toast('키를 지웠어요'); };
    p.querySelector('[data-ok]').onclick = async () => {
      const token = inp.value.trim(); if (!token) return toast('키를 넣어 주세요');
      closePop(); toast('확인 중…');
      try { S.conns = await api('/api/connections', { body: { service: svc, token } }); renderSide(); toast('연결했어요'); } catch (e) { toast(e.message); }
    };
  },
  openShortcut(el, id) { const x = (S.config.shortcuts || []).find(y => y.id === id); if (x) window.open(x.url, '_blank', 'noopener'); },
  editShortcut(el, id) {
    const x = (S.config.shortcuts || []).find(y => y.id === id) || { name: '', url: '' };
    const p = pop(`<h3>바로가기</h3><label>이름</label><input type="text" data-n value="${esc(x.name)}" placeholder="콘텐츠 계획"><label>주소</label><input type="text" data-u value="${esc(x.url)}" placeholder="https://..."><div class="btns">${x.id ? '<button class="btn dan" data-del>지우기</button>' : ''}<button class="btn" data-x>취소</button><button class="btn pri" data-ok>저장</button></div>`, el);
    p.querySelector('[data-n]').focus();
    p.querySelector('[data-x]').onclick = closePop;
    const dl = p.querySelector('[data-del]'); if (dl) dl.onclick = async () => { closePop(); try { await api(`/api/shortcuts/${x.id}`, { method: 'DELETE' }); } catch (e) { toast(e.message); } };
    const ok = async () => { try { await api('/api/shortcuts', { body: { id: x.id, name: p.querySelector('[data-n]').value, url: p.querySelector('[data-u]').value } }); closePop(); } catch (e) { toast(e.message); } };
    p.querySelector('[data-ok]').onclick = ok;
    p.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.isComposing && e.target.tagName === 'INPUT') ok(); });
  },
  async models(el) {
    const r = room(); if (!r) return;
    let all; try { all = await api('/api/models'); } catch (e) { return toast(e.message); }
    if (room() !== r && S.cur !== r.id) return;
    const ms = r.members.map(member).filter(Boolean);
    const p = pop(`<h3>${ic('chip', 17)}이 톡방에서 쓸 모델</h3><p>이 톡방에만 적용돼요. 가벼울수록 빠르고 한도를 덜 써요. 평소용으로 쓰다가 답이 아쉬우면 똑똑한 걸로 올려 보세요.</p>${ms.map(m => {
      const cur = ((r.models || {})[m.id] || {}).id || '', l = all[m.id] || [], old = l.filter(x => x.old);
      const opt = x => `<option value="${esc(x.id)}"${x.id === cur ? ' selected' : ''}>${x.note ? esc(x.note) + ' · ' : ''}${esc(x.name)}</option>`;
      return `<label class="mdl">${avatar(m, 22)}<b>${esc(m.name)}</b>${l.length ? `<select data-m="${m.id}"><option value="">기본${m.kind === 'claude' && S.config.claudeDefault ? ` (${esc((S.config.claudeDefault.match(/haiku|sonnet|opus|fable/i) || [S.config.claudeDefault])[0].replace(/^./, c => c.toUpperCase()))})` : ''}</option>${l.filter(x => !x.old).map(opt).join('')}${old.length ? `<optgroup label="예전 모델">${old.map(opt).join('')}</optgroup>` : ''}</select>` : '<span class="pmuted">고를 수 있는 모델이 없어요</span>'}</label>`;
    }).join('')}<div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>저장</button></div>`, el, { alignRight: true });
    p.querySelector('[data-x]').onclick = closePop;
    p.querySelector('[data-ok]').onclick = async () => {
      const models = {}; p.querySelectorAll('select').forEach(s => { models[s.dataset.m] = s.value; });
      try { await api(`/api/rooms/${r.id}`, { method: 'PATCH', body: { models } }); closePop(); toast('모델을 저장했어요. 다음 답부터 적용돼요'); } catch (e) { toast(e.message); }
    };
  },
  addLink(el) {
    const r = room(); if (!r) return;
    const ph = { folder: 'C:\\Users\\...\\폴더 (전체 경로)', github: 'github.com/이름/저장소', notion: 'Notion 페이지 주소' };
    const p = pop(`<h3>${ic('plug', 17)}자료 연결</h3><p>AI가 질문에 필요할 때만 열어서 읽어요. 읽기만 하고 고치지 않아요.</p><label>종류</label><select><option value="folder">이 PC 폴더</option><option value="github">GitHub 저장소</option><option value="notion">Notion 페이지 (하위 페이지까지)</option></select><label>주소</label><input type="text" placeholder="${ph.folder}"><div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>연결</button></div>`, el);
    const sel = p.querySelector('select'), inp = p.querySelector('input');
    sel.onchange = () => inp.placeholder = ph[sel.value];
    p.querySelector('[data-x]').onclick = closePop;
    p.querySelector('[data-ok]').onclick = async () => {
      const value = inp.value.trim(); if (!value) return toast('주소를 적어 주세요');
      closePop(); toast(sel.value === 'folder' ? '연결 중…' : '받아오는 중… (조금 걸릴 수 있어요)');
      try { await api(`/api/rooms/${r.id}/links`, { body: { type: sel.value, value } }); toast('연결했어요'); } catch (e) { toast(e.message); }
    };
  },
  linkMenu(el, id) {
    const r = room(); const x = (r.links || []).find(y => y.id === id); if (!x) return;
    const when = x.syncedAt ? new Date(x.syncedAt).toLocaleString('ko-KR') : '';
    const p = pop(`<div class="note"><b style="color:var(--text)">${esc(x.label || x.value)}</b><br>${x.error ? '<span style="color:var(--danger)">' + esc(x.error) + '</span>' : (x.type === 'folder' ? esc(x.value) : `${x.count ?? 0}개 파일 · ${esc(when)} 받음`)}</div>${!x.error ? `<button data-a="html">${ic('eye', 16)}HTML 파일 미리보기</button>` : ''}${x.type !== 'folder' ? `<button data-a="sync">${ic('refresh', 16)}지금 새로 받기</button>` : ''}<button data-a="del" style="color:var(--danger)">${ic('trash', 16)}연결 끊기</button>`, el, { menu: true });
    const hb = p.querySelector('[data-a=html]'); if (hb) hb.onclick = () => actions.linkHtml(el, r, x);
    const sy = p.querySelector('[data-a=sync]'); if (sy) sy.onclick = async () => { closePop(); toast('받아오는 중…'); try { await api(`/api/rooms/${r.id}/links/${id}/sync`, { body: {} }); toast('새로 받았어요'); } catch (e) { toast(e.message); } };
    p.querySelector('[data-a=del]').onclick = async () => { closePop(); await api(`/api/rooms/${r.id}/links/${id}`, { method: 'DELETE' }); };
  },
  renameWr(el) { askText('작업실 이름 바꾸기', S.config.workroomName, el, async v => { await api('/api/config', { body: { workroomName: v } }); }); },
  renameRoom(el) { const r = room(); askText('톡방 이름 바꾸기', r.name, el, async v => { await api(`/api/rooms/${r.id}`, { method: 'PATCH', body: { name: v } }); }); },
  newRoom(el) {
    const ms = S.config.members.map(m => `<label class="chk"><input type="checkbox" value="${m.id}" checked>${avatar(m, 22)}${esc(m.name)}</label>`).join('');
    const p = pop(`<h3>새 톡방</h3><label>이름</label><input type="text" placeholder="포트폴리오 사이트"><label>들어올 AI</label>${ms}<div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>만들기</button></div>`, el);
    p.querySelector('[data-x]').onclick = closePop;
    p.querySelector('[data-ok]').onclick = async () => {
      const name = p.querySelector('input[type=text]').value.trim() || '새 톡방';
      const members = [...p.querySelectorAll('input[type=checkbox]:checked')].map(x => x.value);
      if (!members.length) return toast('AI를 한 명 이상 골라 주세요');
      closePop();
      const r = await api('/api/rooms', { body: { name, members } });
      await refreshState(); await loadRoom(r.id); openMemo({ kind: 'board', roomId: r.id });
      toast('보드에 목표를 적고 "역할 정하기"를 눌러 보세요');
    };
  },
  roomMenu(el, id) {
    const r = S.rooms.find(x => x.id === id);
    const p = pop(`<button data-a="rn">${ic('pencil', 16)}이름 바꾸기</button><button data-a="mem">${ic('users', 16)}멤버 바꾸기</button><button data-a="del" style="color:var(--danger)">${ic('trash', 16)}톡방 지우기</button>`, el, { menu: true });
    p.querySelector('[data-a=rn]').onclick = () => askText('톡방 이름 바꾸기', r.name, el, v => api(`/api/rooms/${id}`, { method: 'PATCH', body: { name: v } }));
    p.querySelector('[data-a=mem]').onclick = () => {
      const ms = S.config.members.map(m => `<label class="chk"><input type="checkbox" value="${m.id}" ${r.members.includes(m.id) ? 'checked' : ''}>${avatar(m, 22)}${esc(m.name)}</label>`).join('');
      const q = pop(`<h3>멤버 바꾸기</h3>${ms}<div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>저장</button></div>`, el);
      q.querySelector('[data-x]').onclick = closePop;
      q.querySelector('[data-ok]').onclick = async () => { const members = [...q.querySelectorAll('input:checked')].map(x => x.value); closePop(); await api(`/api/rooms/${id}`, { method: 'PATCH', body: { members } }); };
    };
    p.querySelector('[data-a=del]').onclick = () => {
      const q = pop(`<h3>톡방을 지울까요?</h3><p>"${esc(r.name)}" 대화가 목록에서 사라져요. 파일은 "기록 정리"를 할 때 완전히 지워져요.</p><div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>지우기</button></div>`, el);
      q.querySelector('[data-x]').onclick = closePop;
      q.querySelector('[data-ok]').onclick = async () => { closePop(); await api(`/api/rooms/${id}`, { method: 'DELETE' }); if (S.cur === id) { await refreshState(); loadRoom(S.rooms[0] && S.rooms[0].id); } };
    };
  },
  memberMenu(el, id) {
    const m = member(id); const st = S.status[id] || { state: 'unknown' };
    const label = { ok: '연결됨', auth: '로그인이 필요해요', missing: 'CLI가 없어요', error: '오류가 났어요', unknown: '확인 중' }[st.state];
    const p = pop(`<div class="note"><b style="color:var(--text)">${esc(m.name)}</b> · ${label}${st.note ? '<br>' + esc(st.note) : ''}</div><button data-a="photo">${ic('photo', 16)}프로필 사진 바꾸기</button>${m.avatar ? `<button data-a="reset">${ic('refresh', 16)}기본 로고로 되돌리기</button>` : ''}<button data-a="check">${ic('refresh', 16)}연결 다시 확인</button>${m.kind === 'custom' ? `<button data-a="del" style="color:var(--danger)">${ic('trash', 16)}이 AI 빼기</button>` : ''}`, el, { menu: true });
    p.querySelector('[data-a=photo]').onclick = () => { closePop(); const f = document.createElement('input'); f.type = 'file'; f.accept = 'image/*'; f.onchange = async () => { const file = f.files[0]; if (!file) return; const ext = (file.name.split('.').pop() || 'png').toLowerCase(); await api(`/api/members/${id}/avatar?ext=${ext}`, { method: 'POST', body: file, raw: true }); }; f.click(); };
    const rs = p.querySelector('[data-a=reset]'); if (rs) rs.onclick = async () => { closePop(); await api(`/api/members/${id}`, { method: 'PATCH', body: { resetAvatar: true } }); };
    p.querySelector('[data-a=check]').onclick = async () => { closePop(); toast('연결 확인 중…'); S.status = await api('/api/status', { body: {} }); renderSide(); };
    const dl = p.querySelector('[data-a=del]'); if (dl) dl.onclick = async () => { closePop(); await api(`/api/members/${id}`, { method: 'DELETE' }); };
  },
  addMember(el) {
    const p = pop(`<h3>AI 추가</h3><label>이름</label><input type="text" placeholder="Pickle"><label>색</label><input type="color" value="#7F77DD" style="width:60px;height:30px;border:0;background:none"><label>연결 방식</label><select><option value="custom">직접 명령어 (표준입력으로 질문, 표준출력으로 답)</option><option value="claude">Claude CLI</option><option value="codex">Codex CLI (GPT)</option><option value="gemini">Gemini CLI</option></select><label>명령어 (직접 명령어일 때)</label><input type="text" data-cmd placeholder="예: pickle ask"><p style="margin-top:8px">API나 CLI가 없는 서비스는 연결할 수 없어요.</p><div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>추가</button></div>`, el);
    p.querySelector('[data-x]').onclick = closePop;
    p.querySelector('[data-ok]').onclick = async () => {
      const name = p.querySelector('input[type=text]').value.trim(); if (!name) return toast('이름을 적어 주세요');
      closePop();
      await api('/api/members', { body: { name, color: p.querySelector('input[type=color]').value, kind: p.querySelector('select').value, command: p.querySelector('[data-cmd]').value } });
    };
  },
  async collab(el) {
    const r = room(); if (!r) return;
    if (r.collab) { await api(`/api/rooms/${r.id}`, { method: 'PATCH', body: { collab: false } }); return toast('협업 모드를 껐어요. 이제 AI마다 내 메시지와 자기 답만 봐요'); }
    const est = await api(`/api/rooms/${r.id}/estimate`).catch(() => ({ perMessage: 0 }));
    const p = pop(`<h3>${ic('users', 17)}협업 모드 켤까요?</h3><p>AI가 이 방에서 다른 AI가 한 말까지 읽고 이어서 작업해요. 분담 작업할 때 좋아요. 대신 오늘 대화가 길수록 사용량이 늘어요.</p><div class="est"><span>예상 추가 사용량</span><b>메시지당 약 +${est.perMessage.toLocaleString()} 토큰</b></div><div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>실행</button></div>`, el, { alignRight: true });
    p.querySelector('[data-x]').onclick = closePop;
    p.querySelector('[data-ok]').onclick = async () => { closePop(); await api(`/api/rooms/${r.id}`, { method: 'PATCH', body: { collab: true } }); toast('협업 모드를 켰어요'); };
  },
  search() {
    S.search.on = !S.search.on;
    $('#searchBar').classList.toggle('show', S.search.on);
    $('#searchBtn').classList.toggle('on', S.search.on);
    if (S.search.on) $('#searchInput').focus(); else { S.search.q = ''; $('#searchInput').value = ''; clearMarks(); $('#searchCnt').textContent = ''; }
  },
  drawer() { const d = $('#drawer'); d.classList.toggle('show'); if (d.classList.contains('show')) renderDrawer(); },
  async makeGo(el) { const r = room(); el.disabled = true; try { await api(`/api/rooms/${r.id}/make`, { body: { id: el.dataset.id } }); } catch (e) { el.disabled = false; toast(e.message); } },
  async makeStop(el) { el.disabled = true; await api(`/api/rooms/${room().id}/make`, { body: { act: 'stop' } }).catch(e => toast(e.message)); },
  async makeRevert(el) { el.disabled = true; try { await api(`/api/rooms/${room().id}/make`, { body: { act: 'revert', id: el.dataset.id } }); toast('원래대로 되돌렸어요'); } catch (e) { el.disabled = false; toast(e.message); } },
  async more(el) { const r = room(); el.disabled = true; try { await api(`/api/rooms/${r.id}/more`, { body: { q: el.dataset.q } }); } catch (e) { el.disabled = false; toast(e.message); } },
  async conclude(el) { const r = room(); el.disabled = true; try { await api(`/api/rooms/${r.id}/conclude`, { body: { q: el.dataset.q } }); } catch (e) { el.disabled = false; toast(e.message); } },
  async stop() { const r = room(); if (r) await api(`/api/rooms/${r.id}/stop`, { body: {} }); },
  reply(el, id) {
    if (S.reply && S.reply.id === id) return actions.cancelReply(); // 한 번 더 누르면 취소
    const m = S.msgs.find(x => x.id === id); if (!m) return;
    S.reply = { id, name: m.role === 'user' ? '내 글' : `${(member(m.ai) || {}).name} 글`, text: m.text.replace(/\s+/g, ' ').slice(0, 60) };
    updateReply(); ta().focus(); rowOf(id).scrollIntoView({ block: 'end' }); // 고른 글이 입력칸 바로 위에 오게
  },
  openTh(el, id) { S.openTh.has(id) ? S.openTh.delete(id) : S.openTh.add(id); renderMsgs(true); },
  jump(el, id) { el.classList.remove('show'); const n = rowOf(id); if (n) n.scrollIntoView({ block: 'start' }); },
  save(el, id) { const m = S.msgs.find(x => x.id === id); if (m) saveMessage(m, el); },
  async copy(el, id) { const m = S.msgs.find(x => x.id === id); if (m) { await navigator.clipboard.writeText(m.text); toast('복사했어요'); } },
  async confirmRoles(el, id) {
    const m = S.msgs.find(x => x.id === id); if (!m || !m.roles) return;
    await api(`/api/rooms/${S.cur}/roles`, { body: { roles: m.roles } });
    toast('담당을 보드에 저장했어요');
  },
  async cleanup(el) {
    const { items } = await api('/api/cleanup');
    if (!items.length) { pop(`<h3>${ic('broom', 17)}기록 정리</h3><p>지금은 정리할 게 없어요.</p><div class="btns"><button class="btn pri" data-x>확인</button></div>`, el).querySelector('[data-x]').onclick = closePop; return; }
    const total = items.reduce((s, x) => s + x.bytes, 0);
    const kb = b => b > 1048576 ? (b / 1048576).toFixed(1) + 'MB' : Math.max(1, Math.round(b / 1024)) + 'KB';
    const p = pop(`<h3>${ic('broom', 17)}기록 정리</h3><p>필요 없는 것만 정리해요. 오래된 대화는 지우지 않고 압축해서 서랍의 "보관함"에 둬요.</p><div class="list">${items.map(x => `<div><span>${esc(x.label)}</span><span>${kb(x.bytes)}</span></div>`).join('')}</div><div class="est"><span>줄어드는 용량</span><b>약 ${kb(total)}</b></div><div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>정리하기</button></div>`, el);
    p.querySelector('[data-x]').onclick = closePop;
    p.querySelector('[data-ok]').onclick = async () => { closePop(); try { await api('/api/cleanup', { body: {} }); toast('정리했어요'); if (S.cur) loadRoom(S.cur); } catch (e) { toast(e.message); } };
  },
  goals(el) {
    const rows = S.config.members.map(m => { const g = S.config.goals[m.id] || { unit: 'tokens', limit: 200000 }; return `<label>${esc(m.name)} 하루 목표 (${g.unit === 'calls' ? '회' : '토큰'})</label><input type="number" min="1" data-g="${m.id}" data-u="${g.unit}" value="${g.limit}">`; }).join('');
    const p = pop(`<h3>${ic('chart', 17)}하루 목표 정하기</h3><p>Claude·GPT는 남은 한도를 정확히 알 수 없어서, 네가 정한 목표 대비 얼마나 썼는지로 보여줘요. 실제 남은 한도는 각 앱의 사용량 화면에서 확인해 주세요.</p>${rows}<div class="btns"><button class="btn" data-x>취소</button><button class="btn pri" data-ok>저장</button></div>`, el);
    p.querySelector('[data-x]').onclick = closePop;
    p.querySelector('[data-ok]').onclick = async () => { const goals = {}; p.querySelectorAll('[data-g]').forEach(i => goals[i.dataset.g] = { unit: i.dataset.u, limit: +i.value }); closePop(); await api('/api/config', { body: { goals } }); };
  },
  openArchive(el) { openMemo({ kind: 'archive', roomId: S.cur, month: el.dataset.month }); },
  pvCode(el) { openPreview({ title: 'AI가 쓴 HTML', code: PVCODE[+el.dataset.i] }); },
  pvFile(el) { openPreview({ title: el.dataset.f.replace(/^[0-9a-f]{8}-/, ''), url: `/files/${S.cur}/${encodeURIComponent(el.dataset.f)}` }); },
  async linkHtml(el, r, x) {
    closePop();
    const list = await api(`/api/rooms/${r.id}/links/${x.id}/html`).catch(() => []);
    const url = f => `/linked/${r.id}/${x.id}/${f.split('/').map(encodeURIComponent).join('/')}`;
    const p = pop(`<h3>${ic('eye', 17)}HTML 파일 · ${esc(x.label || x.value)}</h3>${list.length ? `<div class="pvlist">${list.map((f, i) => `<button data-i="${i}">${ic('code', 15)}<span>${esc(f)}</span></button>`).join('')}</div>` : '<p>이 자료에는 HTML 파일이 없어요.</p>'}<div class="btns"><button class="btn" data-x>닫기</button></div>`, el);
    p.style.width = '340px';
    p.querySelector('[data-x]').onclick = closePop;
    p.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { const f = list[+b.dataset.i]; openPreview({ title: f.split('/').pop(), url: url(f) }); });
  },
  pvReload() { if (PV) openPreview(PV); },
  async pvOpen() { if (!PV) return; const w = window.open('about:blank', '_blank'); const u = PV.code != null ? (await api('/api/pv', { body: { code: PV.code } })).url : PV.url; if (w) w.location = u; else window.open(u, '_blank'); },
  pvClose() { closePreview(); },
  rmFile(el) { S.files.splice(+el.dataset.i, 1); renderChips(); },
  cancelReply() { S.reply = null; updateReply(); ta().focus(); },
};

document.addEventListener('click', e => {
  const v = e.target.closest('img[data-view]');
  if (v) { const d = document.createElement('div'); d.className = 'viewer'; d.innerHTML = `<img src="${v.src}" alt="">`; d.onclick = () => d.remove(); document.body.appendChild(d); return; }
  const vd = e.target.closest('[data-video]');
  if (vd) { const d = document.createElement('div'); d.className = 'viewer'; d.innerHTML = `<video src="${esc(vd.dataset.video)}" controls autoplay playsinline></video>`; d.onclick = ev => { if (ev.target === d) d.remove(); }; document.body.appendChild(d); return; }
  const vw = e.target.closest('[data-pane]'); if (vw) return actions.setView(vw.dataset.pane);
  const a = e.target.closest('[data-act]');
  if (a && actions[a.dataset.act]) { e.preventDefault(); return actions[a.dataset.act](a, a.dataset.id); }
  const it = e.target.closest('[data-room]'); if (it) return loadRoom(it.dataset.room);
  const bd = e.target.closest('[data-board]'); if (bd) return openMemo({ kind: 'board', roomId: bd.dataset.board });
  const mw = e.target.closest('[data-member]'); if (mw) return actions.memberMenu(mw, mw.dataset.member);
  const tab = e.target.closest('#drawer .tabs button'); if (tab) { S.drawerTab = tab.dataset.tab; renderDrawer(); }
});
document.addEventListener('contextmenu', e => { const it = e.target.closest('[data-room]'); if (it) { e.preventDefault(); actions.roomMenu(it, it.dataset.room); } });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePop(); document.querySelector('.viewer')?.remove(); }
  if ((e.ctrlKey || e.metaKey) && e.key === 'f' && room() && S.view !== 'cal') { e.preventDefault(); if (!S.search.on) actions.search(); else $('#searchInput').focus(); }
});

// ---------- 실시간 ----------
async function refreshState() {
  const s = await api('/api/state');
  S.config = s.config; S.rooms = s.rooms; S.status = s.status; S.usage = s.usage; S.busy = new Set(s.busy); S.making = s.making || {}; S.home = s.home || ''; S.conns = s.conns || {}; S.images = s.images || { today: 0 }; S.limits = s.limits || {}; S.posts = s.posts || [];
  renderSide(); renderHeader(); renderCal();
}
function notify(roomId, m) {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  if (!document.hidden && roomId === S.cur) return;
  const mm = member(m.ai); const r = S.rooms.find(x => x.id === roomId);
  try { new Notification(`${mm ? mm.name : 'AI'} · ${r ? r.name : ''}`, { body: m.text.slice(0, 100), tag: roomId }); } catch { }
}
function connect() {
  const es = new EventSource('/api/events');
  es.onmessage = async ev => {
    const d = JSON.parse(ev.data);
    if (d.type === 'message') {
      if (d.roomId === S.cur) { S.msgs.push(d.msg); renderMsgs(true); if (d.msg.role === 'user') { const n = rowOf(d.msg.id); if (n) n.scrollIntoView({ block: 'nearest' }); } else if (d.msg.role === 'ai') jumpHint(d.msg); if ($('#drawer').classList.contains('show')) renderDrawer(); if (S.view === 'drawer') renderSide(); }
      else if (d.msg.role === 'ai') { S.unread[d.roomId] = (S.unread[d.roomId] || 0) + 1; renderSide(); }
      if (d.msg.role === 'ai' && !d.msg.status) notify(d.roomId, d.msg);
    } else if (d.type === 'msgupdate') {
      if (d.roomId === S.cur) { const i = S.msgs.findIndex(x => x.id === d.msg.id); if (i >= 0) { S.msgs[i] = d.msg; renderMsgs(true); } }
    } else if (d.type === 'make') {
      const had = !!(S.making || {})[S.cur]; S.making = d.making; const cur = d.making[S.cur], st = document.querySelector('.mkcard [data-mkat]');
      if (cur && had && st) { st.dataset.mkat = cur.at; st.closest('.mkcard').querySelector('.mkstep').textContent = cur.step; mkTick(); } else if (had || cur) renderMsgs(true);
    } else if (d.type === 'typing') {
      if (d.on) S.typing[d.roomId] = { ai: d.ai, label: d.label, q: d.q }; else if (S.typing[d.roomId] && S.typing[d.roomId].ai === d.ai) delete S.typing[d.roomId];
      if (d.roomId === S.cur) renderMsgs(true);
    } else if (d.type === 'busy') { d.on ? S.busy.add(d.roomId) : S.busy.delete(d.roomId); if (d.on && d.roomId === S.cur) renderMsgs(true); if (!d.on) { delete S.typing[d.roomId]; if (d.roomId === S.cur) renderMsgs(true); } }
    else if (d.type === 'status') { S.status = d.status; renderSide(); }
    else if (d.type === 'usage') { S.usage = d.usage; renderUsage(); }
    else if (d.type === 'posts') { S.posts = d.posts; renderCal(); if (S.view === 'cal') renderSide(); }
    else if (d.type === 'images') { S.images = d.images; renderUsage(); }
    else if (d.type === 'limits') { S.limits = d.limits; renderSide(); }
    else if (d.type === 'board') { if (d.from !== 'memo') refreshBoardMemo(d.roomId); }
    else if (d.type === 'config' || d.type === 'rooms') { await refreshState(); renderMsgs(true); }
  };
  es.onerror = () => { es.close(); setTimeout(async () => { try { await refreshState(); if (S.cur) S.msgs = await api(`/api/rooms/${S.cur}/messages`); renderMsgs(true); } catch { } connect(); }, 2000); };
}

// ---------- 시작 ----------
(async function init() {
  if (document.readyState === 'loading') await new Promise(r => document.addEventListener('DOMContentLoaded', r, { once: true })); // calendar.js까지 불러온 뒤 시작
  if (localStorage.getItem('collapsed')) $('#app').classList.add('collapsed');
  $('#modelBtn').innerHTML = ic('chip', 18);
  $('#input').addEventListener('input', () => { autosize(); mentionCheck(); updateTo(); });
  $('#input').addEventListener('click', mentionCheck);
  $('#input').addEventListener('blur', () => setTimeout(mentionClose, 150));
  $('#mentionPop').addEventListener('mousedown', e => { const b = e.target.closest('[data-mi]'); if (b) { e.preventDefault(); mentionPick(+b.dataset.mi); } });
  $('#input').addEventListener('keydown', e => {
    if (mentionKey(e)) return;
    if (e.key === 'Enter' && !e.shiftKey && !e.isComposing && e.keyCode !== 229) { e.preventDefault(); sendMsg(); }
    else if (e.key === 'Escape' && !e.isComposing && S.reply) { e.preventDefault(); actions.cancelReply(); }
  });
  $('#input').addEventListener('paste', e => { const fs = [...(e.clipboardData?.files || [])]; if (fs.length) { e.preventDefault(); addFiles(fs); } });
  $('#fileInput').addEventListener('change', e => { addFiles([...e.target.files]); e.target.value = ''; });
  $('#searchInput').addEventListener('input', e => { S.search.q = e.target.value; S.search.i = 0; doSearch(true); });
  $('#searchInput').addEventListener('keydown', e => { if (e.key === 'Enter') { S.search.i = (S.search.i + (e.shiftKey ? -1 : 1) + S.search.hits.length) % Math.max(1, S.search.hits.length); showHit(true); } });
  $('#main').addEventListener('dragover', e => e.preventDefault());
  $('#main').addEventListener('drop', e => { e.preventDefault(); if (e.dataTransfer.files.length) addFiles([...e.dataTransfer.files]); });
  await refreshState();
  if (!S.rooms.find(r => r.id === S.cur)) S.cur = S.rooms[0] ? S.rooms[0].id : null;
  await loadRoom(S.cur);
  for (const m of [...S.memos]) if (S.rooms.find(r => r.id === m.roomId)) openMemo(m); else S.memos = S.memos.filter(x => x !== m);
  connect();
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(() => { });
})();
