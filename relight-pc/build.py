"""PC 버전 만들기: 팀 레포 최신 모바일 버전(조정민/26.12.17/mobile_merged/index.html)에 PC용 수정만 얹어서
relight-pc/index.html 로 저장한다. 팀원이 모바일 버전을 업데이트하면 다시 실행하면 된다.
바꿀 자리를 못 찾으면 (팀원이 그 줄을 고쳤으면) 저장하지 않고 어느 줄인지 알려 준다.
창 너비 900px 이상에서만 PC 모양이고, 그보다 좁으면 원래 모바일 모양 그대로다."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
TEAM = os.path.join(os.environ["LOCALAPPDATA"], "AXC_team5", "조정민", "26.12.17", "mobile_merged", "index.html")
s = open(TEAM, encoding="utf-8", newline="").read().replace("\r\n", "\n")
from mobile_fixes import apply
s, bad = apply(s)   # 모바일에도 같이 들어갈 수정 먼저
def r(old, new):
    global s
    if s.count(old) != 1: bad.append((s.count(old), old[:90])); return
    s = s.replace(old, new)

CSS = open(os.path.join(HERE, "pc.css"), encoding="utf-8").read()
r("</style>\n</head>", CSS + "</style>\n</head>")
r("<title>다시 켜지는 하루 · 모바일 시안 v3</title>", "<title>다시 켜지는 하루 · PC 시안</title>")
# PC 여부: 화면을 그리기 전에 먼저 정함
r("const $=id=>document.getElementById(id);",
  "const $=id=>document.getElementById(id);\n"
  "/* PC 버전: 창 너비 900px 이상이면 패널이 오른쪽에서 나옴 */\n"
  "const PCQ=matchMedia('(min-width:900px)');let PC=PCQ.matches;document.documentElement.classList.toggle('desk',PC);\n"
  "const panelW=()=>PC?$('panel').offsetWidth+40:0;   // 패널이 차지하는 폭 (양옆 여백 20px 포함)")

# 행성 · 리온 자리: 패널을 뺀 왼쪽 빈 곳의 가운데
r("PR=Math.round(Math.max(bw*.62,bh*SIZE_R)*PLANET_K);", "PR=Math.round((PC?Math.max((W-panelW())/PX*.62,bh*PC_SIZE):Math.max(bw*.62,bh*SIZE_R))*PLANET_K);")
r("const feet=H-8-Math.min(H*PANEL_MAX,H-80)-12-Math.round(H*LIFT_R);", "const feet=PC?Math.round(H*PC_FEET):H-8-Math.min(H*PANEL_MAX,H-80)-12-Math.round(H*LIFT_R);")
r("const PX=2;let W,H,", "const PC_SIZE=1.02,PC_FEET=.64;   // PC: 반원 크기 · 리온 발 높이 (화면 높이 비율)\nconst PX=2;let W,H,")
r("let sRw=Math.min(bw*.4,bh*.26),sTw=bh*.5-sRw;",
  "let sRw=Math.min(bw*.4,bh*(PC?.3:.26)),sTw=bh*(PC?.54:.5)-sRw;\n PCX=PC?(W-panelW()*SHEET)/2/PX:bw/2|0;if(PC)$('app').style.setProperty('--free',(W-panelW()*SHEET).toFixed(1)+'px');   // PC: 패널이 나온 만큼 왼쪽으로 비켜 섬")
r("if(INTRO){const pt=$('panel').getBoundingClientRect().top,", "if(INTRO&&!PC){const pt=$('panel').getBoundingClientRect().top,")
r("pop=dh,fx=W/2,", "pop=dh,fx=PCX*PX,")
r("x0:W/2+({b:-1,r:0,g:1}[k]||0)", "x0:PCX*PX+({b:-1,r:0,g:1}[k]||0)")

# 화면 이름을 패널에 적어 둠 (내용이 짧은 화면은 세로 가운데로)
r("p.classList.remove('tall');\n p.style.setProperty('--ph'", "p.classList.remove('tall');p.dataset.view=v;\n p.style.setProperty('--ph'")

# 패널 움직임: 위아래 → 오른쪽에서 나오고 들어감
r("$('grab').onclick=()=>flipH(()=>$('panel').classList.toggle('tall'));", "$('grab').onclick=()=>PC?setP(0):flipH(()=>$('panel').classList.toggle('tall'));")
r("function flipH(fn){const pn=$('panel'),h0=pn.offsetHeight;", "function flipH(fn){if(PC){fn();return}const pn=$('panel'),h0=pn.offsetHeight;")
r("const closedY=()=>PN.offsetHeight+24;", "const closedY=()=>PC?PN.offsetWidth+70:PN.offsetHeight+24;")
r("`translateY(${sy.toFixed(1)}px)`", "`translate${PC?'X':'Y'}(${sy.toFixed(1)}px)`")
r("function dStart(e,home){if(e.type==='mousedown'&&e.button)return;const p=pt(e);",
  "function dStart(e,home){if(e.type==='mousedown'&&e.button)return;if(PC&&!home&&!e.target.closest('#grab'))return;const p=pt(e);   // PC: 손잡이로만 끌기 (글자 드래그와 안 겹치게)")
r("hist:[[performance.now(),p.clientY]]", "hist:[[performance.now(),PC?p.clientX:p.clientY]]")
r("if(!drag)return;const p=pt(e),dx=p.clientX-drag.x0,dy=p.clientY-drag.y0;", "if(!drag)return;const p=pt(e);let dx=p.clientX-drag.x0,dy=p.clientY-drag.y0;if(PC)[dx,dy]=[dy,dx];")
r("drag.hist.push([performance.now(),p.clientY]);", "drag.hist.push([performance.now(),PC?p.clientX:p.clientY]);")
r(" if(to<-30){sheetTo(0,v);", " if(to<-30&&!PC){sheetTo(0,v);")
r("function setP(i){i=Math.max(0,Math.min(2,i));", "function setP(i){i=Math.max(0,Math.min(PC?1:2,i));")
r("if(e.key==='ArrowDown'){setP", "if(e.key==='ArrowDown'||PC&&e.key==='ArrowRight'){setP")
r("else if(e.key==='ArrowUp'||", "else if(PC&&el!==HOME&&(e.key==='Enter'||e.key===' ')){setP(0);e.preventDefault()}else if(e.key==='ArrowUp'||PC&&e.key==='ArrowLeft'||")
r("PN.classList.remove('in');sy=innerHeight;sheetApply();",
  "PN.classList.remove('in');sy=PC?closedY():innerHeight;sheetApply();\n"
  "PCQ.addEventListener('change',e=>{const open=sGoal<=0;PC=e.matches;document.documentElement.classList.toggle('desk',PC);PN.classList.remove('tall');PCX=bw/2|0;sRun++;sGoal=sy=open?0:closedY();sv=0;sheetApply();resize();qReset();qMove(false)});   // 창 크기를 바꿔 PC ↔ 모바일로 넘어갈 때\n"
  "if(PC)$('grab').setAttribute('aria-label','패널 닫기'),$('grab').title='패널 닫기',HOME.title='패널 열기';")
# 첫 화면 노란 빛: 넓은 화면에서 느려지지 않게 굵은 픽셀로
r("const dims=()=>{const w=Math.ceil(c.clientWidth/PX),h=Math.ceil(c.clientHeight/PX);", "const BP=PC?4:PX,dims=()=>{const w=Math.ceil(c.clientWidth/BP),h=Math.ceil(c.clientHeight/BP);")

# 도장 바: 위쪽 가로 → 왼쪽 세로 (도장이 아래에서 위로 차고, 리온이 위로 뛰어 올라감)
r("let qPos=-1;\nfunction qLayout(){", """let qPos=-1;
/* PC: 왼쪽 세로 도장 바. 칸 사이는 72px, 화면이 낮으면 좁아짐 */
function qLayoutPC(){const ord=qOrder(),T=ord.length,n=got.size,e=44,gap=T?Math.min(72,(innerHeight-120-e*2)/T):0,Ht=e*2+T*gap,yAt=i=>e+(i-1)*gap;
 $('qtrack').style.height=Ht+'px';
 {const tk=$('qticks');while(tk.children.length<T)tk.insertAdjacentHTML('beforeend','<img class="qtick px" alt="">');while(tk.children.length>T)tk.lastElementChild.remove()}
 [...$('qticks').children].forEach((t,i)=>{const on=got.has(ord[i]),u=`img/smooth/${on?GK[SGRP[ord[i]]].face:'white'}-idle.png`;t.style.bottom=yAt(i+1)+'px';if(!t.src.endsWith(u))t.src=u;t.classList.toggle('on',on);t.title=sName(ord[i])});
 $('qgoal').style.bottom=yAt(T+1)+'px';$('qgoal').classList.toggle('on',T>0&&n>=T);
 const y=yAt(Math.min(n+1,T+1));$('qfill').style.height=y+36+'px';
 {const rk=rionNow().key;$('qimg').src=`img/smooth/${rk==='white'&&n?GK[SGRP[[...got].pop()]].face:rk}-idle.png`}
 $('qtrack').setAttribute('aria-label',`도장 ${n}개 / ${T}개 · 도장판 열기`);$('qtrack').title='도장판 열기';
 return y}
function qMovePC(animate,noPop){const kn=$('qknob'),y=qLayoutPC();
 if(!animate||qPos<0||CALM||y===qPos){kn.style.bottom=y+'px';qPos=y;return}
 const from=qPos;qPos=y;kn.style.bottom=y+'px';kn.style.transition='none';
 const B=v=>(from+(y-from)*v)+'px';   // 웅크렸다 → 쭉 늘어나며 칸보다 높이 → 철퍼덕 → 제자리
 kn.animate([
  {offset:0,  bottom:B(0),   transform:'scale(1,1)',easing:'ease-out'},
  {offset:.2, bottom:B(0),   transform:'scale(1.18,.8)',easing:'cubic-bezier(.2,.7,.4,1)'},
  {offset:.52,bottom:B(1.28),transform:'scale(.88,1.15)',easing:'cubic-bezier(.6,0,.8,.4)'},
  {offset:.72,bottom:B(1),   transform:'scale(1.22,.78)',easing:'ease-out'},
  {offset:.86,bottom:B(1),   transform:'scale(.94,1.07)',easing:'ease-in-out'},
  {offset:1,  bottom:B(1),   transform:'scale(1,1)'}],{duration:680}).onfinish=()=>{kn.style.transition=''};
 const t=!noPop&&$('qticks').children[got.size-1];if(t)setTimeout(()=>{t.classList.add('pop');setTimeout(()=>t.classList.remove('pop'),350)},480)}
function qReset(){for(const el of [$('qtrack'),$('qfill'),$('qgoal'),$('qknob'),...$('qticks').children])for(const k of ['left','bottom','width','height'])el.style[k]='';qPos=-1}   // PC ↔ 모바일로 바뀔 때
function qLayout(){if(PC)return qLayoutPC();""")
r("function qMove(animate,noPop){const kn", "function qMove(animate,noPop){if(PC)return qMovePC(animate,noPop);const kn")
r("b.style.left=(r.left+r.width/2-a.left)+'px';b.style.top=(r.bottom-a.top+14)+'px';", "b.style.left=(PC?r.right-a.left+20:r.left+r.width/2-a.left)+'px';b.style.top=(PC?r.top+r.height/2-a.top:r.bottom-a.top+14)+'px';")

r("맨 위 바에서", "${PC?'왼쪽':'맨 위'} 바에서")   # 도장판 설명

if bad:
    print("저장 안 함. 바꿀 자리를 못 찾음 (개수, 앞부분):"); [print(" ", *b) for b in bad]; sys.exit(1)
tmp = os.path.join(HERE, "index.html.tmp"); open(tmp, "w", encoding="utf-8", newline="").write(s); os.replace(tmp, os.path.join(HERE, "index.html"))
print("ok", len(s))
