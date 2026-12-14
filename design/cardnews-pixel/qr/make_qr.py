"""캐릭터 모양 QR 시안 생성기.

사용법: python qr/make_qr.py "https://주소"
결과: qr/out/A_bulb.png (전구 유리 QR), qr/out/B_silhouette.png (실루엣 QR)
"""
import sys, os
import numpy as np, cv2
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
URL = sys.argv[1] if len(sys.argv) > 1 else "https://example.com"
S = 4            # 원본 1px -> 출력 4px
SEED = 7

src = np.array(Image.open(os.path.join(HERE, "character.png")).convert("RGB")).astype(np.int32)
H, W, _ = src.shape
lum = (src * [0.299, 0.587, 0.114]).sum(2)
r, g, b = src[..., 0], src[..., 1], src[..., 2]

# ---- 영역 분리 -------------------------------------------------------------
reg = (lum >= 70).astype(np.uint8)
_, lab = cv2.connectedComponents(reg, connectivity=4)
border = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1])
bg = np.isin(lab, [x for x in border if x != 0]) & (reg == 1)
char = ~bg
k = np.ones((3, 3), np.uint8)
glass = char & (r > 225) & (g > 170) & (b < 215) & ~((r > 250) & (g > 235) & (b > 215))
# 유리 안 하이라이트·필라멘트 구멍 메우기
glass = cv2.morphologyEx(glass.astype(np.uint8), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)).astype(bool) & char


def qr_matrix(text):
    enc = cv2.QRCodeEncoder.create(_p())
    img = enc.encode(text)  # 흰 여백 포함, 1모듈=1px
    m = (img < 128)
    ys, xs = np.where(m)
    m = m[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    return m


def _p():
    p = cv2.QRCodeEncoder_Params()
    p.correction_level = cv2.QRCODE_ENCODER_CORRECT_LEVEL_H
    return p


def largest_square(mask):
    """mask 안에 들어가는 가장 큰 정사각형 (x, y, side)."""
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
    """파인더 패턴(7x7)+구분선 영역 표시."""
    f = np.zeros((n, n), bool)
    for oy, ox in [(0, 0), (0, n - 7), (n - 7, 0)]:
        f[max(0, oy - 1):oy + 8, max(0, ox - 1):ox + 8] = True
    return f


Q = qr_matrix(URL)
N = Q.shape[0]
FIND = finder_cells(N)
big = np.repeat(np.repeat(src, S, 0), S, 1).astype(np.uint8)
os.makedirs(os.path.join(HERE, "out"), exist_ok=True)
rng = np.random.default_rng(SEED)


def grid_for(mask, gap):
    """mask 안 최대 정사각형에 QR(+gap 모듈 여백)을 넣는 모듈 격자 계산 (출력 px 기준)."""
    x, y, side = largest_square(mask)
    cell = int(side * S // (N + 2 * gap))
    total = cell * (N + 2 * gap)
    ox = x * S + (side * S - total) // 2 + gap * cell
    oy = y * S + (side * S - total) // 2 + gap * cell
    return ox, oy, cell


def cells_over(mask_big, ox, oy, cell, thresh):
    """QR 격자를 바깥으로 늘렸을 때 mask 안에 thresh 비율 이상 들어가는 칸 목록."""
    out = []
    Hb, Wb = mask_big.shape
    i0, i1 = -(oy // cell) - 1, (Hb - oy) // cell + 1
    j0, j1 = -(ox // cell) - 1, (Wb - ox) // cell + 1
    for i in range(i0, i1):
        for j in range(j0, j1):
            y, x = oy + i * cell, ox + j * cell
            if y < 0 or x < 0 or y + cell > Hb or x + cell > Wb:
                continue
            if mask_big[y:y + cell, x:x + cell].mean() >= thresh:
                out.append((i, j))
    return out


def save(img, name):
    p = os.path.join(HERE, "out", name)
    Image.fromarray(img).save(p)
    return p


# ---- A: 전구 유리 안 원형 QR -------------------------------------------------
def make_A():
    img = big.copy()
    gl_big = np.repeat(np.repeat(glass, S, 0), S, 1)
    gl_in = cv2.erode(gl_big.astype(np.uint8), np.ones((S * 3, S * 3), np.uint8)).astype(bool)
    GAP = 1
    ox, oy, cell = grid_for(cv2.erode(glass.astype(np.uint8), k).astype(bool), GAP)
    LIGHT = np.array([255, 224, 140])   # 유리 노랑
    DARK = np.array([92, 52, 18])       # 진한 갈색
    DECO = np.array([214, 138, 40])     # 장식 점 (주황)
    pad = max(1, cell // 7)            # 픽셀 사이 틈

    def dot(i, j, col, full=False):
        y, x = oy + i * cell, ox + j * cell
        p = 0 if full else pad
        img[y + p:y + cell - p, x + p:x + cell - p] = col

    # 유리 전체를 연노랑으로
    img[gl_big] = LIGHT
    # 장식 점
    for i, j in cells_over(gl_in, ox, oy, cell, 0.999):
        if -GAP <= i < N + GAP and -GAP <= j < N + GAP:
            continue
        if rng.random() < 0.42:
            dot(i, j, DECO)
    # QR 영역 + 여백
    y0, x0 = oy - GAP * cell, ox - GAP * cell
    img[y0:y0 + (N + 2 * GAP) * cell, x0:x0 + (N + 2 * GAP) * cell] = LIGHT
    for i in range(N):
        for j in range(N):
            if Q[i, j]:
                dot(i, j, DARK, full=FIND[i, j])
    return save(img, "A_bulb.png"), (ox, oy, cell)


# ---- B: 캐릭터 실루엣 QR (하프톤) --------------------------------------------
def make_B():
    img = big.copy()
    ch_big = np.repeat(np.repeat(char, S, 0), S, 1)
    GAP = 0
    body = cv2.erode(char.astype(np.uint8), np.ones((5, 5), np.uint8)).astype(bool)
    ox, oy, cell = grid_for(body, GAP)
    c = cell // 2                     # 모듈 가운데 점 크기 (모듈의 50%)
    off = (cell - c) // 2

    def shade(col, dark):
        col = col.astype(float)
        L = (col * [0.299, 0.587, 0.114]).sum()
        if dark:   # 어둡게: 원래 색조 유지, 밝기 <= 60
            return (col * min(1, 55 / max(L, 1))).astype(np.uint8)
        # 밝게: 흰색 쪽으로 섞어 밝기 >= 215
        t = 0 if L >= 215 else (215 - L) / (255 - L)
        return (col + (255 - col) * t).astype(np.uint8)

    def mod(i, j, dark, full=False):
        y, x = oy + i * cell, ox + j * cell
        if full:
            base = img[y:y + cell, x:x + cell].reshape(-1, 3).mean(0)
            img[y:y + cell, x:x + cell] = shade(base, dark)
        else:
            base = img[y + off:y + off + c, x + off:x + off + c].reshape(-1, 3).mean(0)
            img[y + off:y + off + c, x + off:x + off + c] = shade(base, dark)

    for i, j in cells_over(ch_big, ox, oy, cell, 0.6):
        if 0 <= i < N and 0 <= j < N:
            continue
        mod(i, j, rng.random() < 0.45)
    for i in range(N):
        for j in range(N):
            mod(i, j, bool(Q[i, j]), full=FIND[i, j])
    return save(img, "B_silhouette.png"), (ox, oy, cell)


if __name__ == "__main__":
    print("URL:", URL, "| QR", N, "x", N, "modules, EC=H")
    for f in (make_A, make_B):
        p, (ox, oy, cell) = f()
        print(os.path.basename(p), "module", cell, "px, QR side", cell * N, "px of", W * S)
