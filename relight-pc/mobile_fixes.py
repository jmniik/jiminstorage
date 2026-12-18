"""모바일·PC 둘 다에 들어가는 수정. build.py(PC)가 불러다 쓰고,
직접 실행하면 팀 레포 최신 모바일 버전에 이 수정만 넣어 relight-merged/index.html 로 저장한다."""
import os, sys
FIXES = [
 # 리온 색: 코스를 만들자마자가 아니라, 코스의 도장을 다 찍어야 노랑. 그 전엔 마지막에 먹은 조각 색
 ("return {key:(AIC?AIC.length&&aiRes&&aiRes.done:courseDone&&mine.length)?'yellow':last?FACE_OF[last.k]:'white',n}}   // 담을 때마다 그 색 → '코스 완성'을 눌러야 노랑",
  "const ks=[...new Set(C.map(stampKey))],hit=!AIC&&courseDone?[...got].filter(k=>ks.includes(k)):[];\n"
  " return {key:hit.length&&hit.length===ks.length?'yellow':hit.length?FACE_OF[SGRP[hit[hit.length-1]]]:last?FACE_OF[last.k]:'white',n}}   // 담을 때마다 그 색 → 도착해서 도장을 찍으면 그 색 → 코스 도장을 다 찍으면 노랑"),
 ("`img/smooth/${rk==='white'&&n?'yellow':rk}-idle.png`", "`img/smooth/${rk==='white'&&n?GK[SGRP[[...got].pop()]].face:rk}-idle.png`"),
 # '처음부터 다시'를 누르면 도장 바 리온도 바로 새로 그림 (예전 색이 남아 있었음)
 ("else if('new' in d){setDone(false);mine=[];saveC();startId=null;saveStart();goU(0);", "else if('new' in d){setDone(false);mine=[];saveC();startId=null;saveStart();qMove(false);goU(0);"),
]
def apply(s):
    """(고친 글, 못 찾은 줄) — 이미 들어가 있는 수정은 건너뜀"""
    bad = []
    for old, new in FIXES:
        if new in s: continue
        if s.count(old) != 1: bad.append((s.count(old), old[:90])); continue
        s = s.replace(old, new)
    return s, bad
if __name__ == "__main__":
    here = os.path.dirname(os.path.abspath(__file__))
    team = os.path.join(os.environ["LOCALAPPDATA"], "AXC_team5", "조정민", "26.12.17", "mobile_merged", "index.html")
    raw = open(team, encoding="utf-8", newline="").read(); crlf = "\r\n" in raw
    s, bad = apply(raw.replace("\r\n", "\n"))
    if bad: print("저장 안 함. 바꿀 자리를 못 찾음:", bad); sys.exit(1)
    out = os.path.join(here, "..", "relight-merged", "index.html")
    open(out, "w", encoding="utf-8", newline="").write(s.replace("\n", "\r\n") if crlf else s); print("ok mobile")
