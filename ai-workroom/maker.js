// 만들기 기능의 파일 보호: 시작 전에 원래 파일을 PC에 보관해 두고, 끝나면 바뀐 원래 파일을 찾아 되돌릴 수 있게 한다.
const fs = require('fs'), path = require('path');
const SKIP = /^(\.git|node_modules|\.venv|__pycache__)$/;

function scan(dir) {
  const out = {};
  const walk = (d, rel) => {
    for (const e of fs.readdirSync(d, { withFileTypes: true })) {
      if (SKIP.test(e.name)) continue;
      const r = rel ? rel + '/' + e.name : e.name, fp = path.join(d, e.name);
      if (e.isDirectory()) walk(fp, r);
      else if (e.isFile()) { try { const s = fs.statSync(fp); out[r] = { size: s.size, t: s.mtimeMs }; } catch {} }
    }
  };
  walk(dir, '');
  return out;
}
const same = (a, b) => !!a && !!b && a.size === b.size && a.t === b.t;

// 지난번과 달라진 파일만 복사한다. 돌려주는 값은 시작 시점의 파일 목록
async function backup(dir, store, stopped = () => false) {
  const mf = path.join(store, 'manifest.json'), now = scan(dir);
  let old = {}; try { old = JSON.parse(fs.readFileSync(mf, 'utf8')); } catch {}
  for (const r in now) {
    if (stopped()) return null;
    const to = path.join(store, 'files', r);
    if (same(old[r], now[r]) && fs.existsSync(to)) continue;
    await fs.promises.mkdir(path.dirname(to), { recursive: true });
    await fs.promises.copyFile(path.join(dir, r), to);
    old[r] = now[r];
  }
  fs.mkdirSync(store, { recursive: true });
  fs.writeFileSync(mf, JSON.stringify(old));
  return now;
}
// 시작 전과 비교. 바뀌거나 지워진 원래 파일은 되돌릴 수 있게 따로 남긴다
function finish(dir, store, before, runId) {
  const after = scan(dir);
  const added = Object.keys(after).filter(r => !before[r]);
  const changed = Object.keys(before).filter(r => !same(before[r], after[r])).map(r => ({ p: r, gone: !after[r] }));
  for (const c of changed) {
    const to = path.join(store, 'runs', runId, c.p);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(path.join(store, 'files', c.p), to);
  }
  return { added, changed };
}
function revert(dir, store, runId, changed) {
  for (const c of changed) {
    const to = path.join(dir, c.p);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.copyFileSync(path.join(store, 'runs', runId, c.p), to);
  }
}
module.exports = { scan, backup, finish, revert };
