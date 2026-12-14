"""캐릭터 모양 QR 시안 생성기 (흑백).

사용법: python qr/make_qr.py "https://주소"
결과: qr/out/A_bulb.png       전구 유리 안에 QR, 나머지는 흑백 라인아트
      qr/out/B_silhouette.png 캐릭터 실루엣 전체를 QR 점으로 채움
"""
import sys, os
import numpy as np, cv2
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
URL = sys.argv[1] if len(sys.argv) > 1 else "https://example.com"
S = 4                 # 원본 1px -> 출력 4px
SEED = 7
WHITE = np.array([255, 255, 255], np.uint8)
BLACK = np.array([0, 0, 0], np.uint8)     # 진짜 QR 점
DECO = np.array([178, 178, 178], np.uint8)   # 장식 점 (연회색)

src = np.array(Image.open(os.path.join(HERE, "character.png")).convert("RGB")).astype(np.int32)
H, W, _ = src.shape
lum = (src * [0.299, 0.587, 0.114]).sum(2)
r, g, b = src[..., 0], src[..., 1], src[..., 2]

# ---- 영역 분리 -------------------------------------------------------------
reg = (lum >= 70).astype(np.uint8)
_, lab = cv2.connectedComponents(reg, connectivity=4)
border = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1])
char = ~(np.isin(lab, [x for x in border if x != 0]) & (reg == 1))
glass = char & (r > 225) & (g > 170) & (b < 215) & ~((r > 250) & (g > 235) & (b > 215))
glass = cv2.morphologyEx(glass.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)).astype(bool) & char
outline = char & (lum < 70)


def up(m):
    return np.repeat(np.repeat(m, S, 0), S, 1)


def qr_matrix(text):
    p = cv2.QRCodeEncoder_Params()
    p.correction_level = cv2.QRCODE_ENCODER_CORRECT_LEVEL_H
    img = cv2.QRCodeEncoder.create(p).encode(text)
    m = img < 128
    ys, xs = np.where(m)
    return m[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def largest_square(mask):
    m = mask.astype(np.int32)
    dp = np.zeros_like(m)
    best = (0, 0, 0)
    for y in range(m.shape[0]):
        for x in range(m.shape[1]):
            if m[y, x]:
                dp[y, x] = 1 if x == 0 or y == 0 else 1 + min(dp[y - 1, x], dp[y, x - 1], dp[y - 1, x - 1])
                if dp[y, x] > best[2]:
                    best = (x - dp[y, x] + 1, y - dp[y, x] + 1, dp[y, x])
    return best


def finder_cells(n):
    f = np.zeros((n, n), bool)
    for oy, ox in [(0, 0), (0, n - 7), (n - 7, 0)]:
        f[oy:oy + 7, ox:ox + 7] = True
    return f


Q = qr_matrix(URL)
N = Q.shape[0]
FIND = finder_cells(N)
os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
GAP = 1   # QR과 장식 점 사이 빈 칸 수


def place(mask):
    x, y, side = largest_square(mask)
    cell = int(side * S // (N + 2 * GAP))
    total = cell * (N + 2 * GAP)
    ox = x * S + (side * S - total) // 2 + GAP * cell
    oy = y * S + (side * S - total) // 2 + GAP * cell
    return ox, oy, cell


def draw(img, region_big, ox, oy, cell, density, seed, deco=DECO, gap=GAP):
    """region 안을 QR 격자에 맞춰 장식 점으로 채우고, 가운데에 진짜 QR을 그림."""
    rng = np.random.default_rng(seed)
    pad = max(1, cell // 7)
    Hb, Wb = region_big.shape
    inner = cv2.erode(region_big.astype(np.uint8), np.ones((S * 2, S * 2), np.uint8)).astype(bool)

    def dot(i, j, col, full=False):
        y, x = oy + i * cell, ox + j * cell
        p = 0 if full else pad
        img[y + p:y + cell - p, x + p:x + cell - p] = col

    for i in range(-(oy // cell) - 1, (Hb - oy) // cell + 1):
        for j in range(-(ox // cell) - 1, (Wb - ox) // cell + 1):
            if -gap <= i < N + gap and -gap <= j < N + gap:
                continue
            y, x = oy + i * cell, ox + j * cell
            if y < 0 or x < 0 or y + cell > Hb or x + cell > Wb:
                continue
            if inner[y:y + cell, x:x + cell].all() and rng.random() < density:
                dot(i, j, deco)
    y0, x0 = oy - gap * cell, ox - gap * cell
    img[y0:y0 + (N + 2 * gap) * cell, x0:x0 + (N + 2 * gap) * cell] = WHITE
    for i in range(N):
        for j in range(N):
            if Q[i, j]:
                dot(i, j, BLACK, full=FIND[i, j])


def save(img, name):
    p = os.path.join(HERE, "out", name)
    for t in range(10):   # OneDrive가 잠깐 파일을 잡고 있을 때 재시도
        try:
            Image.fromarray(img).save(p)
            break
        except OSError:
            import time; time.sleep(1)
    return p


# ---- A: 전구 유리 안에 QR, 나머지 캐릭터는 흑백 라인아트 ----------------------
def make_A():
    img = np.full((H * S, W * S, 3), 255, np.uint8)
    feet = char & (g > 150) & (r < 120)            # 초록 발
    cheek = char & (r > 240) & (g < 190) & (b < 150) & ~glass
    img[up(feet)] = (150, 150, 150)
    img[up(cheek)] = (215, 215, 215)
    img[up(outline)] = BLACK
    ox, oy, cell = place(cv2.erode(glass.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool))
    draw(img, up(glass), ox, oy, cell, 0.42, SEED)
    return save(img, "A_bulb.png"), cell


# ---- B: 캐릭터 실루엣 전체를 QR 점으로 -------------------------------------
def make_B():
    img = np.full((H * S, W * S, 3), 255, np.uint8)
    body = cv2.erode(char.astype(np.uint8), np.ones((7, 7), np.uint8)).astype(bool)
    ox, oy, cell = place(body)
    draw(img, up(body), ox, oy, cell, 0.45, SEED)
    # 실루엣 테두리 (두께 원본 2px)
    edge = char & ~cv2.erode(char.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
    img[up(edge)] = BLACK
    return save(img, "B_silhouette.png"), cell


# ---- C: 전구+얼굴만 QR, 나선·팔·다리는 회색 + 원래 테두리 --------------------
PART_GRAY = np.array([255, 255, 255], np.uint8)   # 나선·팔·다리 채우기 (흰색)


def bulb_face_region():
    # 테두리로 나뉜 안쪽 덩어리: 큰 순서로 전구 유리, 얼굴, 나선(맨 위) -> 나선 빼고 2개
    inner = (char & (lum >= 70)).astype(np.uint8)
    n, lab_, st, cen = cv2.connectedComponentsWithStats(inner, connectivity=4)
    big3 = sorted(range(1, n), key=lambda i: -st[i, 4])[:3]
    top = min(big3, key=lambda i: cen[i][1])
    R = np.isin(lab_, [i for i in big3 if i != top]).astype(np.uint8)
    R = cv2.morphologyEx(R, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))   # 전구-얼굴 사이 선 메우기
    # 구멍(눈·입·볼·하이라이트) 메우기
    ff = R.copy()
    mask = np.zeros((H + 2, W + 2), np.uint8)
    cv2.floodFill(ff, mask, (0, 0), 1)
    R = (R | (1 - ff)).astype(bool)
    return R & char, lab_ == top


C_GAP = int(os.environ.get("C_GAP", 1))
SCREW_LINE = BLACK


def make_C():
    R, screw = bulb_face_region()
    img = np.full((H * S, W * S, 3), 255, np.uint8)
    img[up(char & ~R)] = PART_GRAY                      # 나선·팔·다리 흰색
    img[up(screw & (lum < 160))] = SCREW_LINE           # 나선 줄무늬 (원본 두께 그대로)
    ox, oy, cell = place(cv2.erode(R.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool))
    draw(img, up(R), ox, oy, cell, 0.45, SEED, deco=BLACK, gap=C_GAP)   # 꾸밈 점도 검정 -> 전체가 동그란 QR
    img[up(outline & ~R)] = BLACK                       # 원래 두께 테두리 (QR 영역 안쪽 선은 뺌)
    return save(img, "C_bulb_face.png"), cell


# ---- D: C와 같고, 나선·팔·다리만 원본 캐릭터 색 ---------------------------
def make_D():
    R, _ = bulb_face_region()
    img = np.full((H * S, W * S, 3), 255, np.uint8)
    parts = up(char & ~R)
    img[parts] = np.repeat(np.repeat(src.astype(np.uint8), S, 0), S, 1)[parts]   # 원본 색 그대로
    ox, oy, cell = place(cv2.erode(R.astype(np.uint8), np.ones((3, 3), np.uint8)).astype(bool))
    draw(img, up(R), ox, oy, cell, 0.45, SEED, deco=BLACK, gap=C_GAP)
    img[up(outline & ~R)] = BLACK
    return save(img, "D_color_parts.png"), cell


if __name__ == "__main__":
    print("URL:", URL, "| QR", N, "x", N, "modules, EC=H")
    for f in (make_A, make_B, make_C, make_D):
        p, cell = f()
        print(os.path.basename(p), "module", cell, "px, QR side", cell * N, "px of width", W * S)
