'use strict';
// ---------- 게시물 캘린더 ----------
// 게시물: { id, title, date:'YYYY-MM-DD', type:'reels'|'feed', status:0~3, text, files:[], roomId, msgId }
const P_STATUS = ['기획', '만드는 중', '최종본', '올림'];
const P_LABEL = ['메모', '초안', '최종본', '올린 글'];
const P_TYPE = { reels: ['film', '릴스'], feed: ['photo', '피드'] };
const P_WEEK = '일월화수목금토';
const ymd = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromYmd = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const dateKo = s => { const d = fromYmd(s); return `${d.getMonth() + 1}월 ${d.getDate()}일 (${P_WEEK[d.getDay()]})`; };
const CAL = { month: new Date(new Date().getFullYear(), new Date().getMonth(), 1), sel: null, edit: null, orig: '', uploading: 0 };
const postOf = id => (S.posts || []).find(p => p.id === id);
const isVid = f => /\.(mp4|mov|webm)$/i.test(f);
const mediaUrl = f => '/posts/' + encodeURIComponent(f);
const stTag = s => `<span class="pst s${s}">${P_STATUS[s]}</span>`;
const byDate = (a, b) => a.date.localeCompare(b.date) || a.createdAt - b.createdAt;

function renderCal() {
  if (S.view !== 'cal') return;
  if (CAL.drag) { CAL.late = true; return; } // 끄는 중에는 다시 그리지 않고 놓은 뒤에 그린다
  const m = CAL.month, y = m.getFullYear(), mo = m.getMonth(), today = ymd(new Date());
  $('#calTitle').textContent = `${y}년 ${mo + 1}월`;
  const lead = m.getDay(), total = Math.ceil((lead + new Date(y, mo + 1, 0).getDate()) / 7) * 7;
  const posts = [...(S.posts || [])].sort(byDate);
  let h = '';
  for (let i = 0; i < total; i++) {
    const d = new Date(y, mo, 1 - lead + i), k = ymd(d);
    h += `<div class="cday${d.getMonth() !== mo ? ' out' : ''}${k === today ? ' today' : ''}" data-day="${k}"><button class="dnum" data-act="calNew" data-day="${k}" title="이 날짜에 게시물 추가">${d.getDate()}</button>`
      + posts.filter(p => p.date === k).map(p => `<button class="cpost s${p.status}${p.id === CAL.sel ? ' sel' : ''}" draggable="true" data-act="calOpen" data-id="${p.id}" title="${esc(p.title)} · ${P_STATUS[p.status]}">${ic(P_TYPE[p.type][0], 13)}<span>${esc(p.title)}</span></button>`).join('') + '</div>';
  }
  $('#calGrid').innerHTML = h;
  if (!CAL.edit) renderPost();
}
function mediaHTML(files, edit) {
  return (files || []).map((f, i) => `<div class="pm">${isVid(f) ? `<video src="${mediaUrl(f)}" controls preload="metadata"></video>` : `<img src="${mediaUrl(f)}" alt=""${edit ? '' : ' data-view'}>`}${edit ? `<button class="ibtn" data-act="calRmFile" data-i="${i}" title="빼기">${ic('x', 14)}</button>` : ''}</div>`).join('');
}
function renderPost() {
  const b = $('#calSide'), p = postOf(CAL.sel);
  if (!p) { CAL.sel = null; $('#cal').classList.remove('open'); b.innerHTML = ''; return; }
  $('#cal').classList.add('open');
  const rm = p.roomId && S.rooms.find(r => r.id === p.roomId);
  const html = `<div class="ptop">${ic(P_TYPE[p.type][0], 15)}<span>${P_TYPE[p.type][1]} · ${dateKo(p.date)}</span><button class="ibtn" data-act="calClose" title="닫기">${ic('x', 15)}</button></div>
    <h3>${esc(p.title)}</h3>
    <div class="pstat">${P_STATUS.map((n, i) => `<button class="s${i}${i === p.status ? ' on' : ''}" data-act="calStatus" data-i="${i}" aria-pressed="${i === p.status}">${n}</button>`).join('')}</div>
    <div class="pmedia">${mediaHTML(p.files)}</div>
    <div class="plab">${P_LABEL[p.status]}</div><div class="ptext">${p.text ? esc(p.text) : '<span class="pmuted">아직 글이 없어요</span>'}</div>
    <div class="pbtns"><button class="btn pri" data-act="calCopy">${ic('copy', 15)} 글 복사</button><button class="btn" data-act="calEdit">${ic('pencil', 15)} 고치기</button>${rm ? `<button class="btn" data-act="calRoom">${ic('chat', 15)} ${esc(rm.name)}</button>` : ''}<button class="btn dan" data-act="calDel">${ic('trash', 15)} 지우기</button></div>`;
  // 바뀐 게 없으면 다시 그리지 않는다 (보던 영상이 처음으로 돌아가지 않게)
  if (b._html !== html || !b.querySelector('.pstat')) { b.innerHTML = html; b._html = html; }
}
function renderEdit() {
  const e = CAL.edit;
  $('#cal').classList.add('open');
  $('#calSide').innerHTML = `<div class="ptop"><span>${e.id ? '게시물 고치기' : '새 게시물'}</span></div>
    <label>제목<input type="text" id="peTitle" maxlength="60" value="${esc(e.title)}" placeholder="달력에 보일 이름"></label>
    <label>올릴 날짜<input type="date" id="peDate" value="${e.date}"></label>
    <div class="prow"><label>종류<select id="peType">${Object.entries(P_TYPE).map(([k, v]) => `<option value="${k}"${k === e.type ? ' selected' : ''}>${v[1]}</option>`).join('')}</select></label>
    <label>상태<select id="peStatus">${P_STATUS.map((n, i) => `<option value="${i}"${i === e.status ? ' selected' : ''}>${n}</option>`).join('')}</select></label></div>
    <label>글<textarea id="peText" rows="10" placeholder="게시물에 올릴 글">${esc(e.text)}</textarea></label>
    <div class="plab">사진 · 영상</div><div class="pmedia" id="peMedia">${mediaHTML(e.files, true)}</div>
    <button class="btn" data-act="calAddFile">${ic('plus', 15)} 사진 · 영상 넣기</button>
    <div class="pbtns end"><button class="btn" data-act="calCancel">취소</button><button class="btn pri" data-act="calSave">저장</button></div>`;
}
function readEdit() {
  const e = CAL.edit; if (!e || !$('#peTitle')) return e;
  return Object.assign(e, { title: $('#peTitle').value, date: $('#peDate').value, type: $('#peType').value, status: +$('#peStatus').value, text: $('#peText').value });
}
function startEdit(p) {
  CAL.edit = { title: '', date: ymd(new Date()), type: 'reels', status: 0, text: '', files: [], ...p, files: [...(p.files || [])] };
  CAL.orig = JSON.stringify(CAL.edit); renderEdit(); $('#peTitle').focus();
}
// 고치던 내용이 있으면 버려도 되는지 묻는다
function leaveEdit() {
  if (!CAL.edit) return true;
  if (JSON.stringify(readEdit()) !== CAL.orig && !confirm('저장하지 않은 내용이 있어요. 버릴까요?')) return false;
  CAL.edit = null; return true;
}
async function savePost(body) {
  const p = await api('/api/posts', { body });
  const i = S.posts.findIndex(x => x.id === p.id); if (i < 0) S.posts.push(p); else S.posts[i] = p;
  return p;
}
const calTry = fn => async (...a) => { try { await fn(...a); } catch (e) { toast(e.message); } };
async function addPostFiles(files) {
  const e = CAL.edit; if (!e) return;
  CAL.uploading++; toast('올리는 중…');
  try {
    for (const f of files) { const r = await api(`/api/posts/media?name=${encodeURIComponent(f.name)}`, { method: 'POST', body: f, raw: true }); e.files.push(r.name); if (CAL.edit === e) $('#peMedia').innerHTML = mediaHTML(e.files, true); }
  } catch (err) { toast(err.message); } finally { CAL.uploading--; }
}
Object.assign(actions, {
  calMove(el) { const n = +el.dataset.n; CAL.month = n ? new Date(CAL.month.getFullYear(), CAL.month.getMonth() + n, 1) : new Date(new Date().getFullYear(), new Date().getMonth(), 1); renderCal(); },
  calNew(el) { if (leaveEdit()) { CAL.sel = null; startEdit(el.dataset.day ? { date: el.dataset.day } : {}); renderCal(); } },
  calOpen(el, id) { const p = postOf(id); if (!p || !leaveEdit()) return; CAL.sel = id; const d = fromYmd(p.date); CAL.month = new Date(d.getFullYear(), d.getMonth(), 1); renderCal(); },
  calClose() { CAL.sel = null; renderCal(); },
  calEdit() { startEdit(postOf(CAL.sel)); },
  calCancel() { if (leaveEdit()) renderCal(); },
  calSave: calTry(async () => {
    if (CAL.uploading) return toast('아직 올리는 중이에요');
    const e = readEdit(); if (!e.title.trim()) return toast('제목을 적어 주세요'); if (!e.date) return toast('날짜를 골라 주세요');
    const p = await savePost(e); CAL.edit = null; CAL.sel = p.id; const d = fromYmd(p.date); CAL.month = new Date(d.getFullYear(), d.getMonth(), 1); renderCal(); renderSide(); toast('저장했어요');
  }),
  calStatus: calTry(async el => { await savePost({ id: CAL.sel, status: +el.dataset.i }); renderCal(); renderSide(); }),
  calCopy: calTry(async () => { await navigator.clipboard.writeText(postOf(CAL.sel).text); toast('글을 복사했어요'); }),
  calRoom: calTry(async () => { const p = postOf(CAL.sel); actions.setView('talk'); await loadRoom(p.roomId); const b = document.querySelector(`#msgs [data-act="reply"][data-id="${p.msgId}"]`); if (b) b.closest('.line').scrollIntoView({ block: 'center' }); }),
  calDel(el) {
    const p = postOf(CAL.sel);
    const q = pop(`<h3>"${esc(p.title)}" 지울까요?</h3><p>글이랑 넣어둔 사진·영상도 같이 지워지고, 되돌릴 수 없어요.</p><div class="btns"><button class="btn" data-x>취소</button><button class="btn dan" data-ok>지우기</button></div>`, el, { alignRight: true });
    q.querySelector('[data-x]').onclick = closePop;
    q.querySelector('[data-ok]').onclick = calTry(async () => { closePop(); await api(`/api/posts/${p.id}`, { method: 'DELETE' }); S.posts = S.posts.filter(x => x.id !== p.id); CAL.sel = null; renderCal(); renderSide(); });
  },
  calRmFile(el) { readEdit().files.splice(+el.dataset.i, 1); $('#peMedia').innerHTML = mediaHTML(CAL.edit.files, true); },
  calAddFile() { const f = document.createElement('input'); f.type = 'file'; f.multiple = true; f.accept = '.png,.jpg,.jpeg,.gif,.webp,.mp4,.mov,.webm'; f.onchange = () => addPostFiles([...f.files]); f.click(); },
  toCal(el, id) {
    const m = S.msgs.find(x => x.id === id); if (!m || !leaveEdit()) return;
    const text = m.text.replace(/\*\*([^*\n]+)\*\*/g, '$1').trim();
    const title = (text.split('\n').find(l => l.trim() && !l.startsWith('```')) || '새 게시물').replace(/^[#>\-\s]+/, '').slice(0, 30);
    if (S.view !== 'cal') actions.setView('cal');
    CAL.sel = null; startEdit({ title, text, status: 1, roomId: S.cur, msgId: id }); renderCal();
  },
});
function calSideHTML() {
  const today = ymd(new Date()), posts = [...(S.posts || [])].sort(byDate);
  const row = p => `<div class="item${p.id === CAL.sel ? ' sel' : ''}" data-act="calOpen" data-id="${p.id}">${ic(P_TYPE[p.type][0], 15)}<span class="nm">${esc(p.title)}</span><span class="r">${fromYmd(p.date).getMonth() + 1}/${fromYmd(p.date).getDate()}</span></div>`;
  const late = posts.filter(p => p.date < today && p.status < 3), next = posts.filter(p => p.date >= today && p.status < 3);
  return (late.length ? `<div class="lab">날짜 지났는데 안 올림</div>${late.map(row).join('')}` : '')
    + `<div class="lab">올릴 게시물</div>${next.length ? next.map(row).join('') : '<div class="item dim">아직 없어요</div>'}<div class="item dim" data-act="calNew">${ic('plus', 16)}게시물 추가</div>`;
}
(() => {
  const g = $('#calGrid');
  const done = () => { CAL.drag = null; off(); if (CAL.late) { CAL.late = false; renderCal(); } };
  const off = () => g.querySelectorAll('.over').forEach(x => x.classList.remove('over'));
  g.addEventListener('dragstart', e => { const b = e.target.closest('.cpost'); if (b) { CAL.drag = b.dataset.id; e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', CAL.drag); } });
  g.addEventListener('dragover', e => { const d = e.target.closest('.cday'); if (d && CAL.drag) { e.preventDefault(); off(); d.classList.add('over'); } });
  g.addEventListener('dragend', done);
  g.addEventListener('drop', calTry(async e => {
    const d = e.target.closest('.cday'), p = postOf(CAL.drag); e.preventDefault(); done();
    if (!d || !p || p.date === d.dataset.day) return;
    if (CAL.edit && CAL.edit.id === p.id) return toast('고치는 중인 게시물은 저장한 뒤 옮겨 주세요');
    await savePost({ id: p.id, date: d.dataset.day }); renderCal(); renderSide(); toast(`${dateKo(d.dataset.day)}로 옮겼어요`);
  }));
  // 사진·영상 파일을 캘린더에 끌어다 놓으면 고치는 중인 게시물에 넣는다
  const c = $('#cal');
  c.addEventListener('dragover', e => { if (e.dataTransfer.types.includes('Files')) e.preventDefault(); });
  c.addEventListener('drop', e => { if (e.dataTransfer.files.length) { e.preventDefault(); CAL.edit ? addPostFiles([...e.dataTransfer.files]) : toast('게시물을 고치는 중일 때 넣을 수 있어요'); } });
  window.addEventListener('beforeunload', e => { if (CAL.edit && JSON.stringify(readEdit()) !== CAL.orig) e.preventDefault(); });
})();
