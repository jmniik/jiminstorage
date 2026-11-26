# AI 아이디어 8개 — 페인포인트 TOP 3 · 밸류체인 병목 × AI 역량 5가지 (김지민)

- 페인포인트: 팀 레포 `journey/pain-top3.md` (김민솔 정리)의 TOP 1 · 2 · 3
- 병목: 팀 레포 `valuechain/team_map.html` 범례 "4명 모두 '누가'를 미정으로 적은 곳 — 협업 가게 · 제작 업체 · 판매처"와 `valuechain/chain-2.md` "4명이 모두 미정이라고 한 곳: C 누가 · D 누가 · G 누가"
  - ※ `valuechain/chain.md`의 "4. 병목" 표는 아직 비어 있다. 회의에서 채우면 그걸 기준으로 바꾼다
- 리뷰 번호(#): 팀 레포 `조정민/26.11.17/all-reviews.csv` (274건)
- 자료 확인: 팀 레포 커밋 2031843 (2026-11-25), 확인한 날짜 2026-11-26
- 모든 아이디어는 아직 **(제안)** 이다

## 무엇을 푸나 — 6곳

| 기호 | 종류 | 내용 | 근거 |
|---|---|---|---|
| P1 | 페인 TOP 1 | 기획전 내용이 어려워 혼자서는 이해하기 힘듦 (박도윤, 4. 기획전 체험) | #234, #232 |
| P2 | 페인 TOP 2 | 표를 찾느라 헤매고 티켓 바꾸는 줄이 김 (이하린, 4. 입장하기) | #236, #270 |
| P3 | 페인 TOP 3 | 장소 사이를 이어 주는 길 안내가 없어 헤맴 (이하린, 2. 충장로 → 동명동) | #201 |
| B1 | 병목 C. 코스·협업 | 협업 가게가 미정 (4명 모두 '누가' 미정) | chain-2.md |
| B2 | 병목 D. 상품 기획·제작 | 제작 업체가 미정 (4명 모두 '누가' 미정) | chain-2.md, design/products.md |
| B3 | 병목 G. 구매·수령 | 판매처가 미정 (4명 모두 '누가' 미정) | chain-2.md, design/products.md "판매처 미정" |

## AI 역량 5가지

| 역량 | 뜻 |
|---|---|
| 생성 | 글 · 그림 · 영상을 새로 만든다 |
| 예측 | 지난 숫자로 앞으로를 짐작한다 |
| 추천 | 사람에 맞게 골라 준다 |
| 자동화 | 정해진 일을 때맞춰 반복한다 |
| 에이전트 | 목표를 받아 여러 단계를 스스로 한다 |

## 아이디어 8개

| # | 푸는 곳 | AI 역량 | AI가 하는 일 한 줄 | 필요한 자료 — 팀 저장소에 있나 | AI 없이도 되나 |
|---|---|---|---|---|---|
| 1 | P1 | 생성 | 어려운 전시 · 장소 설명을 혼자 와도 읽히는 쉬운 안내문(3줄 카드)으로 다시 쓴다 | 장소 설명 13개: `inventory/inventory-v4.csv` 있음<br>전시 작품 설명 원문: **없음** | 됨 — 장소가 13개뿐이면 손으로 써도 된다. 전시가 자주 바뀌면 AI가 빠르다 |
| 2 | P1 | 에이전트 | 혼자 온 사람이 "이거 뭐야?"라고 물으면, 자료에서 찾아 → 쉬운 말로 답하고 → 이어서 볼 곳까지 알려 준다 | 장소 설명: `inventory/inventory-v4.csv` 있음<br>세계관: `brand/world-bible.md` 있음<br>전시 작품 설명 · 자주 묻는 질문: **없음** | 일부만 됨 — 자주 묻는 질문 표: `질문 \| 쉬운 답 \| 다음 볼 곳` (질문 밖은 해설사가 필요) |
| 3 | P2 | 예측 | 지난 입장 기록으로 시간대별 대기 시간을 짐작해 페이지 · 입구에 미리 띄운다 | 시간대별 입장 · 대기 기록: **없음** (리뷰는 작성일만 있고 대기 시간 칸이 없음) | 됨 — 기록이 없으면 표 한 줄로: `시간대 \| 예상 대기 (분)` |
| 4 | P2 | 자동화 | 현장 QR로 줄을 대신 서 주고, 차례가 오면 문자 · 알림을 때맞춰 보낸다 | 입장 · 대기 명단: **없음** (기획전 아직 안 열림) | 됨 — 번호표 + 대기 알림 서비스로 충분하다. AI가 꼭 필요하지 않다 |
| 5 | P3 | 추천 | 지금 있는 곳 · 남은 시간 · 걸을 수 있는 거리에 맞춰 다음 장소 1~2곳을 골라 준다 | 장소 목록 13개: `inventory/inventory-v4.csv` 있음<br>장소 사이 걷는 시간: **없음** (리뷰에 "3~13분"만, #32) | 됨 — 표 한 줄로: `출발 \| 도착 \| 걸어서 몇 분 \| 가는 길` |
| 6 | B1 | 추천 | 리뷰 274건에서 별점 · 웨이팅 언급 · 코스와의 거리로 협업 후보 가게를 골라 순위를 낸다 | 맛집 리뷰: `조정민/26.11.17/all-reviews.csv` 있음 (구시청 일대 27건, 김지민 my-journey 기준)<br>가게별 위치 · 연락처 · 협업 의사: **없음** | 됨 — 표 한 줄로: `가게 \| 별점 평균 \| 리뷰 수 \| 웨이팅 언급` 정렬 |
| 7 | B2 | 생성 | 굿즈 4종의 시안 이미지와 제작 의뢰서(크기 · 재질 · 수량)를 만들어 업체에 견적을 받기 쉽게 한다 | 굿즈 4종 · 예상 가격: `design/products.md`, `design/data-tables.csv` 있음<br>제작 업체 후보 · 견적: **없음** | 의뢰서는 됨 — 표 한 줄로: `상품 \| 크기 \| 재질 \| 수량 \| 희망 단가` (시안 그림은 AI나 디자이너 필요) |
| 8 | B3 | 에이전트 | "판매처를 정하라"는 목표를 받아, 후보(온라인 스토어 · ACC 안 가게 · 협업 가게)를 조사 → 수수료 · 조건 비교표 → 추천안까지 낸다 | 굿즈 · 가격: `design/products.md` 있음<br>비슷한 기업 판매 방식: `research/companies.md` 있음 (뮷즈 등)<br>판매처 후보 · 수수료 · 입점 조건: **없음** | 됨 — 표 한 줄로: `판매처 \| 수수료 \| 입점 조건 \| 수령 방법` (조사는 사람이 해야 함) |

## 역량별 개수

| 역량 | 개수 | 아이디어 # |
|---|---|---|
| 생성 | 2 | 1, 7 |
| 예측 | 1 | 3 |
| 추천 | 2 | 5, 6 |
| 자동화 | 1 | 4 |
| 에이전트 | 2 | 2, 8 |
| **합계** | **8** | |

| 푸는 곳 | 개수 | 아이디어 # |
|---|---|---|
| P1 | 2 | 1, 2 |
| P2 | 2 | 3, 4 |
| P3 | 1 | 5 |
| B1 | 1 | 6 |
| B2 | 1 | 7 |
| B3 | 1 | 8 |

## 팀 저장소에 없는 자료

| 없는 자료 | 필요한 아이디어 # | 개수 |
|---|---|---|
| 전시 작품 설명 원문 | 1, 2 | 2 |
| 자주 묻는 질문 | 2 | 1 |
| 시간대별 입장 · 대기 기록 | 3 | 1 |
| 입장 · 대기 명단 | 4 | 1 |
| 장소 사이 걷는 시간 | 5 | 1 |
| 가게별 위치 · 연락처 · 협업 의사 | 6 | 1 |
| 제작 업체 후보 · 견적 | 7 | 1 |
| 판매처 후보 · 수수료 · 입점 조건 | 8 | 1 |

- 8개 아이디어 **모두** 없는 자료가 하나 이상 있다
- 저장소 자료만으로 바로 시작할 수 있는 건 **6번** (리뷰 274건으로 후보 순위)과 **1번의 장소 설명 13개** 부분
- 3 · 4번 자료는 기획전을 열어야 생긴다

## 출처

| 사이트 | 주소 | 확인한 날짜 |
|---|---|---|
| GitHub AXC_team5 `journey/pain-top3.md` | https://github.com/starlike2you/AXC_team5/blob/main/journey/pain-top3.md | 2026-11-26 |
| GitHub AXC_team5 `valuechain/chain-2.md` | https://github.com/starlike2you/AXC_team5/blob/main/valuechain/chain-2.md | 2026-11-26 |
| GitHub AXC_team5 `valuechain/chain.md` | https://github.com/starlike2you/AXC_team5/blob/main/valuechain/chain.md | 2026-11-26 |
| GitHub AXC_team5 `valuechain/team_map.html` | https://github.com/starlike2you/AXC_team5/blob/main/valuechain/team_map.html | 2026-11-26 |
| GitHub AXC_team5 `inventory/inventory-v4.csv` | https://github.com/starlike2you/AXC_team5/blob/main/inventory/inventory-v4.csv | 2026-11-26 |
| GitHub AXC_team5 `조정민/26.11.17/all-reviews.csv` | https://github.com/starlike2you/AXC_team5/blob/main/조정민/26.11.17/all-reviews.csv | 2026-11-26 |
| GitHub AXC_team5 `design/products.md` · `design/data-tables.csv` | https://github.com/starlike2you/AXC_team5/tree/main/design | 2026-11-26 |
| GitHub AXC_team5 `brand/world-bible.md` | https://github.com/starlike2you/AXC_team5/blob/main/brand/world-bible.md | 2026-11-26 |
| GitHub AXC_team5 `research/companies.md` | https://github.com/starlike2you/AXC_team5/blob/main/research/companies.md | 2026-11-26 |
| GitHub AXC_team5 `김지민/journey/my-journey.md` | https://github.com/starlike2you/AXC_team5/blob/main/김지민/journey/my-journey.md | 2026-11-26 |
