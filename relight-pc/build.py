"""PC 버전 만들기: 팀 레포 최신 모바일 버전(조정민/26.12.17/mobile_merged/index.html)에 PC용 수정만 얹어서
relight-pc/index.html 로 저장한다. 팀원이 모바일 버전을 업데이트하면 다시 실행하면 된다.
바꿀 자리를 못 찾으면 (팀원이 그 줄을 고쳤으면) 저장하지 않고 어느 줄인지 알려 준다.
창 너비 900px 이상에서만 PC 모양이고, 그보다 좁으면 원래 모바일 모양 그대로다."""
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
TEAM = os.path.join(os.environ["LOCALAPPDATA"], "AXC_team5", "조정민", "26.12.17", "mobile_merged", "index.html")
s = open(TEAM, encoding="utf-8", newline="").read().replace("\r\n", "\n")
bad = []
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
  "PCQ.addEventListener('change',e=>{const open=sGoal<=0;PC=e.matches;document.documentElement.classList.toggle('desk',PC);PN.classList.remove('tall');PCX=bw/2|0;sRun++;sGoal=sy=open?0:closedY();sv=0;sheetApply();resize();qMove(false)});   // 창 크기를 바꿔 PC ↔ 모바일로 넘어갈 때\n"
  "if(PC)$('grab').setAttribute('aria-label','패널 닫기'),$('grab').title='패널 닫기',HOME.title='패널 열기';")
# 첫 화면 노란 빛: 넓은 화면에서 느려지지 않게 굵은 픽셀로
r("const dims=()=>{const w=Math.ceil(c.clientWidth/PX),h=Math.ceil(c.clientHeight/PX);", "const BP=PC?4:PX,dims=()=>{const w=Math.ceil(c.clientWidth/BP),h=Math.ceil(c.clientHeight/BP);")

if bad:
    print("저장 안 함. 바꿀 자리를 못 찾음 (개수, 앞부분):"); [print(" ", *b) for b in bad]; sys.exit(1)
tmp = os.path.join(HERE, "index.html.tmp"); open(tmp, "w", encoding="utf-8", newline="").write(s); os.replace(tmp, os.path.join(HERE, "index.html"))
print("ok", len(s))
