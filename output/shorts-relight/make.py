"""리온 인스타 쇼츠 (1080x1920, 30fps, 16초) — 흰 배경

장면
 1  0.0~4.6   사람들 생각 말풍선(집중선 타원) 4개
 2  4.6~6.6   멀리서 노랑 리온이 우다다다 뛰어옴
 3  6.6~9.6   가까이 온 리온이 말함
 4  9.6~11.4  리온이 아래로 뚜벅뚜벅 걸어 나감
 5 11.4~12.8  화면 밑에 놓인 포스터를 집어 올림
 6 12.8~16.0  포스터 딱!

사용법: python make.py           → rion_shorts.mp4
        python make.py --preview → 장면별 PNG
대사는 script.json
"""
import io, json, math, random, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
IMG = HERE.parents[1] / "design" / "relight-v2" / "img"
W, H, FPS, DUR = 1080, 1920, 30, 16.0
FFMPEG = r"C:\Users\LGPC\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin\ffmpeg.exe"
_FD = "C:/Users/LGPC/AppData/Local/Microsoft/Windows/Fonts/"
FONT_BYTES = {
    "gmarket": Path(_FD + "(TTF)GmarketSansTTFBold.ttf").read_bytes(),
    "pretendard": Path(_FD + "Pretendard-Bold.otf").read_bytes(),   # 생각 말풍선
    "tteok": (HERE / "fonts" / "떡상체.ttf").read_bytes(),            # 리온 대사
}
INK = (10, 10, 24)
BGC = (255, 255, 255, 255)
S = json.loads((HERE / "script.json").read_text(encoding="utf-8"))

T1, T2, T3, T4, T5 = 4.6, 6.6, 9.6, 10.8, 12.5  # 장면 경계
NEAR_FOOT = 1640      # 가까이 왔을 때 발 위치
NEAR_K = 2.6          # 가까이 왔을 때 배율 (270x360 원본 기준)


def font(n, which="gmarket"):
    return ImageFont.truetype(io.BytesIO(FONT_BYTES[which]), n)


def sheet(name, fw):
    im = Image.open(IMG / name).convert("RGBA")
    return [im.crop((i * fw, 0, (i + 1) * fw, im.height)) for i in range(im.width // fw)]


def up(im, k):
    return im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.NEAREST)


def ease(t):
    t = max(0.0, min(1.0, t))
    return 1 - (1 - t) ** 3


def ease_in(t):
    t = max(0.0, min(1.0, t))
    return t * t


def pop(t):
    t = max(0.0, min(1.0, t))
    return 1.15 * math.sin(t * math.pi / 2) if t < 0.7 else 1 + 0.15 * (1 - (t - 0.7) / 0.3)


def paste_c(dst, im, cx, cy):
    dst.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))


def paste_foot(dst, im, cx, foot):
    dst.alpha_composite(im, (int(cx - im.width / 2), int(foot - im.height)))


# ------------------------------------------------------------ 소스
YWALK = sheet("yellow-walk.png", 270)
YIDLE = Image.open(IMG / "yellow-idle.png").convert("RGBA")
POSTER = Image.open(HERE / "poster.png").convert("RGBA")
PW, PH = W, round(POSTER.height * W / POSTER.width)          # 1080 x 1528
POSTER_FIT = POSTER.resize((PW, PH), Image.LANCZOS)
# 마지막 화면 꽉 채우기: 포스터는 자르지 않고, 위는 포스터 하늘색, 아래는 맨 아랫줄(잔디·길)을 늘려 이어 붙임
POSTER_FULL = Image.new("RGBA", (W, H), POSTER_FIT.getpixel((W // 2, 2)))
POSTER_FULL.alpha_composite(POSTER_FIT.crop((0, PH - 1, W, PH)).resize((W, H - (H - PH) // 2 - PH + 1)), (0, (H - PH) // 2 + PH - 1))
POSTER_FULL.alpha_composite(POSTER_FIT, (0, (H - PH) // 2))
PY = (H - PH) // 2


def text_img(txt, size, fill=INK, spacing=16, which="gmarket"):
    f = font(size, which)
    tmp = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
    b = tmp.multiline_textbbox((0, 0), txt, font=f, spacing=spacing, align="center")
    b = [math.floor(b[0]), math.floor(b[1]), math.ceil(b[2]), math.ceil(b[3])]
    im = Image.new("RGBA", (b[2] - b[0] + 4, b[3] - b[1] + 4))
    ImageDraw.Draw(im).multiline_text((2 - b[0], 2 - b[1]), txt, font=f, fill=fill, spacing=spacing, align="center")
    return im


def burst(txt, seed):
    """레퍼런스 같은 집중선 타원 말풍선 — 글 크기에 맞춰 타원 크기 결정"""
    t = text_img(txt, 46, which="pretendard")
    rx, ry = t.width / 2 + 95, t.height / 2 + 75
    pad = 70
    im = Image.new("RGBA", (int(2 * (rx + pad)), int(2 * (ry + pad))))
    d = ImageDraw.Draw(im)
    cx, cy = im.width / 2, im.height / 2
    rnd = random.Random(seed)
    n = 120
    for i in range(n):
        a = 2 * math.pi * i / n + rnd.uniform(-0.012, 0.012)
        r0, ln, w = 1.0 + rnd.uniform(-0.02, 0.07), rnd.uniform(26, 62), rnd.uniform(2.2, 5.2)
        ex, ey = math.cos(a), math.sin(a)
        nx, ny = -ey, ex
        bx, by = cx + ex * rx * r0, cy + ey * ry * r0
        d.polygon([(bx + nx * w, by + ny * w), (bx - nx * w, by - ny * w), (bx + ex * ln, by + ey * ln)], fill=INK)
        d.polygon([(bx + nx * w, by + ny * w), (bx - nx * w, by - ny * w), (bx - ex * ln * .3, by - ey * ln * .3)], fill=INK)
    im.alpha_composite(t, (int(cx - t.width / 2), int(cy - t.height / 2)))
    return im


def speech(txt, size=50):
    t = text_img(txt, size, spacing=20)
    pw, ph = t.width + 100, t.height + 80
    im = Image.new("RGBA", (pw + 16, ph + 60))
    d = ImageDraw.Draw(im)
    d.rectangle((10, 12, pw + 10, ph + 12), fill=(0, 0, 0, 60))
    d.rectangle((0, 0, pw, ph), fill=INK)
    d.rectangle((8, 8, pw - 8, ph - 8), fill=(255, 255, 255))
    mx = pw // 2
    d.polygon([(mx - 26, ph - 8), (mx + 26, ph - 8), (mx, ph + 42)], fill=INK)
    d.polygon([(mx - 16, ph - 9), (mx + 16, ph - 9), (mx, ph + 26)], fill=(255, 255, 255))
    im.alpha_composite(t, (50, 40))
    return im


def shadow(dst, cx, foot, w):
    sh = Image.new("RGBA", (int(w), int(w * 0.18) + 2))
    ImageDraw.Draw(sh).ellipse((0, 0, sh.width - 1, sh.height - 1), fill=(0, 0, 0, 40))
    paste_c(dst, sh, cx, foot - 6)


def dust(dst, cx, foot, k, t, seed):
    """뛸 때 발밑 먼지 (회색 픽셀 덩어리)"""
    rnd = random.Random(seed)
    for i in range(6):
        ph = (t * 3 + i / 6) % 1
        side = -1 if i % 2 else 1
        x = cx + side * (40 + 140 * ph) * k / 2.6 + rnd.uniform(-10, 10)
        y = foot - 10 - 60 * ph * k / 2.6
        r = (22 + 20 * ph) * k / 2.6
        a = int(150 * (1 - ph))
        d = ImageDraw.Draw(dst)
        x0, y0 = int(x - r) // 6 * 6, int(y - r) // 6 * 6
        d.rectangle((x0, y0, x0 + int(2 * r) // 6 * 6, y0 + int(2 * r) // 6 * 6), fill=(200, 200, 205, a))


def speed_lines(dst, cx, cy, r, t):
    """캐릭터 둘레로 퍼지는 짧은 선 (프레임마다 깜빡)"""
    d = ImageDraw.Draw(dst)
    rnd = random.Random(int(t * 15))          # 1초에 15번 바뀜
    for i in range(16):
        a = -math.pi / 2 + (i - 7.5) * 0.24 + rnd.uniform(-0.05, 0.05)
        if abs(math.cos(a)) < 0.25 and math.sin(a) < 0:   # 머리 바로 위는 글자 자리
            continue
        r0 = r * rnd.uniform(1.0, 1.15)
        ln = r * rnd.uniform(0.18, 0.32)
        x0, y0 = cx + math.cos(a) * r0, cy + math.sin(a) * r0
        x1, y1 = cx + math.cos(a) * (r0 + ln), cy + math.sin(a) * (r0 + ln)
        d.line((x0, y0, x1, y1), fill=INK, width=max(3, int(r / 60)))


def puffs(dst, cx, foot, k, t):
    """뒤쪽 양옆으로 피어오르는 흙먼지 (흰 동그라미 + 검은 테두리)"""
    d = ImageDraw.Draw(dst)
    s = k / NEAR_K
    for i in range(8):
        ph = (t * 2.2 + i / 8) % 1
        side = -1 if i % 2 else 1
        x = cx + side * (190 + 300 * ph) * s
        y = foot - (140 + 520 * ph) * s
        r = (30 + 55 * ph) * s * (1 - 0.35 * ph)
        if r < 4:
            continue
        w = max(2, int(5 * s))
        d.ellipse((x - r, y - r, x + r, y + r), fill=(255, 255, 255), outline=INK, width=w)


DU_CACHE = {}


def dududu(dst, cx, top, k, u):
    """머리 위로 둥글게 '두두두두두두' — 글자가 하나씩 생기고 들썩임"""
    s = 0.55 + 0.45 * k / NEAR_K
    size = int(110 * s)
    if size not in DU_CACHE:
        f = font(size)
        g = Image.new("RGBA", (size + 30, size + 30))
        ImageDraw.Draw(g).text((15, 10), "두", font=f, fill=INK, stroke_width=max(3, size // 14), stroke_fill=(255, 255, 255))
        DU_CACHE[size] = g
    g = DU_CACHE[size]
    n = min(6, 1 + int(u * 10))
    span = 1.45
    rad = size * 3.9
    for i in range(n):
        a = -math.pi / 2 + (i - 2.5) * span / 5
        jx = 6 * s * math.sin(u * 50 + i * 2)
        jy = 8 * s * math.sin(u * 44 + i * 3)
        x = cx + math.cos(a) * rad + jx
        y = top + rad + math.sin(a) * rad + jy
        rot = g.rotate(-math.degrees(a + math.pi / 2) + 8 * math.sin(u * 30 + i), resample=Image.BICUBIC, expand=True)
        paste_c(dst, rot, x, y)


def find_coeffs(dst_pts, src_pts):
    """PIL PERSPECTIVE 계수: 출력 좌표(dst) → 원본 좌표(src)"""
    import numpy as np
    A, B = [], []
    for (x, y), (u, v) in zip(dst_pts, src_pts):
        A.append([x, y, 1, 0, 0, 0, -u * x, -u * y]); B.append(u)
        A.append([0, 0, 0, x, y, 1, -v * x, -v * y]); B.append(v)
    return np.linalg.solve(np.array(A, float), np.array(B, float)).tolist()


def warp_poster(dst, quad):
    """quad = [좌상, 우상, 우하, 좌하] 화면 좌표로 포스터를 그린다"""
    src = [(0, 0), (POSTER.width, 0), (POSTER.width, POSTER.height), (0, POSTER.height)]
    c = find_coeffs(quad, src)
    layer = POSTER.transform((W, H), Image.PERSPECTIVE, c, Image.BICUBIC)
    mask = Image.new("L", (W, H), 0)
    ImageDraw.Draw(mask).polygon(quad, fill=255)
    a = layer.getchannel("A")
    from PIL import ImageChops
    layer.putalpha(ImageChops.multiply(a, mask))
    dst.alpha_composite(layer)


# 바닥에 누운 포스터 (원근)
LYING = [(372, 1650), (708, 1650), (790, 1880), (290, 1880)]
UPRIGHT = [(0, PY), (W, PY), (W, PY + PH), (0, PY + PH)]

BURSTS = [burst(t, i) for i, t in enumerate(S["thoughts"])]
BURST_POS = [(470, 360, 0.15), (600, 720, 1.25), (440, 1080, 2.35), (610, 1440, 3.45)]
RION_TEXT = text_img(S["rion"], 80, spacing=26, which="tteok")   # 말풍선 없이 글자만


def lying_poster(im):
    shadow(im, 540, 1890, 560)
    warp_poster(im, LYING)


# ------------------------------------------------------------ 장면
JUMP = sheet("yellow-jump.png", 334)      # 0~11 서기, 12~18 웅크림, 19~29 공중(팔 위로), 30~ 착지
JK = 1.9                                   # 점프 장면 배율
JUMP_FOOT = 400                            # 점프 프레임 안 발 위치(px)
HELD_W = 380
HELD = POSTER.resize((HELD_W, round(POSTER.height * HELD_W / POSTER.width)), Image.LANCZOS)
GROUND = 1760                              # 점프 장면 바닥


def jump_sprite(i):
    return up(JUMP[i], JK)


def draw_jumper(im, i, foot):
    spr = jump_sprite(i)
    im.alpha_composite(spr, (int(W / 2 - spr.width / 2), int(foot - JUMP_FOOT * JK)))
    return foot - JUMP_FOOT * JK + 20 * JK   # 머리 꼭대기 근처 y


def held_quad(top_y, tilt):
    """머리 위에 든 포스터의 네 꼭짓점"""
    w, h = HELD.width, HELD.height
    cx, cy = W / 2, top_y - h / 2 + 30
    pts = [(-w / 2, -h / 2), (w / 2, -h / 2), (w / 2, h / 2), (-w / 2, h / 2)]
    return [(cx + x * math.cos(tilt) - y * math.sin(tilt), cy + x * math.sin(tilt) + y * math.cos(tilt)) for x, y in pts]


def frame(t):
    im = Image.new("RGBA", (W, H), BGC)

    if t < T1:  # 1 생각 말풍선 (움직임 없이 하나씩 등장)
        for b, (x, y, t0) in zip(BURSTS, BURST_POS):
            if t >= t0:
                paste_c(im, b, x, y)
        return im

    if t < T2:  # 2 멀리서 빨리 뛰어옴
        u = (t - T1) / (T2 - T1)
        e = ease_in(u) * 0.6 + u * 0.4
        k = 0.35 + (NEAR_K - 0.35) * e
        foot = 820 + (NEAR_FOOT - 820) * e
        fi = int((t - T1) * FPS * 2) % len(YWALK)      # 두 배속
        bob = -abs(math.sin((t - T1) * 28)) * 18 * k / NEAR_K
        cx = W / 2 + 14 * math.sin((t - T1) * 14) * k / NEAR_K
        h = 360 * k
        speed_lines(im, cx, foot - h / 2, h * 0.62, t)
        shadow(im, cx, foot, 200 * k / NEAR_K * 2)
        paste_foot(im, up(YWALK[fi], k), cx, foot + bob)
        return im

    if t < T3:  # 3 가까이서 말하기 (말풍선 고정)
        u = t - T2
        shadow(im, W / 2, NEAR_FOOT, 400)
        breathe = 1 + 0.015 * math.sin(u * 5)
        paste_foot(im, up(YIDLE, NEAR_K * breathe), W / 2, NEAR_FOOT)
        if u > 0.2:
            paste_c(im, RION_TEXT, W / 2, 520)
        return im

    if t < T4:  # 4 아래로 뚜벅뚜벅 → 화면 밖
        u = (t - T3) / (T4 - T3)
        e = ease_in(u)
        k = NEAR_K + 1.4 * e
        foot = NEAR_FOOT + (H + 360 * 4 + 40 - NEAR_FOOT) * e
        fi = int((t - T3) * FPS) % len(YWALK)
        step = -abs(math.sin((t - T3) * 9)) * 22
        paste_foot(im, up(YWALK[fi], k), W / 2, foot + step)
        return im

    if t < T5:  # 5 포스터 주워 들고 올라옴 → 웅크림 → 점프 → 포스터 날려 붙이기
        u = t - T4
        a, b, c = 0.5, 0.9, 1.4          # 올라옴 / 웅크림 / 점프 끝
        if u < a:                         # 아래에서 포스터 들고 쑥 올라옴
            foot = H + 820 - (H + 820 - GROUND) * ease(u / a)
            top = draw_jumper(im, 23, foot)
            warp_poster(im, held_quad(top, 0.06 * math.sin(u * 14)))
        elif u < b:                       # 웅크림
            fi = 12 + min(6, int((u - a) / (b - a) * 7))
            shadow(im, W / 2, GROUND, 420)
            top = draw_jumper(im, fi, GROUND)
            warp_poster(im, held_quad(top + 10, 0))
        elif u < c:                       # 점프
            v = (u - b) / (c - b)
            fi = 19 + min(10, int(v * 11))
            foot = GROUND - 420 * ease(v)
            shadow(im, W / 2, GROUND, 420 * (1 - 0.5 * v))
            top = draw_jumper(im, fi, foot)
            warp_poster(im, held_quad(top, -0.05 * v))
        else:                             # 포스터는 날아가 붙고, 리온은 아래로 떨어짐
            v = (u - c) / (T5 - T4 - c)
            foot = GROUND - 420 + (H + 900 - GROUND + 420) * ease_in(v)
            top = draw_jumper(im, 27 + min(2, int(v * 3)), foot)
            start = held_quad(GROUND - 420 - JUMP_FOOT * JK + 20 * JK, -0.05)
            e = ease(v)
            tilt = -0.05 + 0.05 * e
            quad = []
            for (sx, sy), (ux, uy) in zip(start, UPRIGHT):
                quad.append((sx + (ux - sx) * e, sy + (uy - sy) * e))
            warp_poster(im, quad)
        return im

    # 6 포스터 딱! (화면 꽉 차게)
    u = t - T5
    k = 1 + 0.05 * math.exp(-u * 10) * abs(math.cos(u * 40))   # 딱 하고 튕김 (작아지지 않게)
    sx = 12 * math.exp(-u * 14) * math.sin(u * 90)              # 흔들림
    if k > 1.0005 or abs(sx) > 0.5:
        fw, fh = int(W * k), int(H * k)
        big = POSTER_FULL.resize((fw, fh), Image.LANCZOS)
        im = big.crop((int((fw - W) / 2 - sx), (fh - H) // 2, int((fw - W) / 2 - sx) + W, (fh - H) // 2 + H))
    else:
        im = POSTER_FULL.copy()
    if u < 0.18:
        im.alpha_composite(Image.new("RGBA", (W, H), (255, 255, 255, int(200 * (1 - u / 0.18)))))
    return im


def main():
    if "--preview" in sys.argv:
        ts = [4.2, 6.2, 8.5, 10.5, 11.1, 11.5, 12.0, 12.35, 14.0]
        for i, t in enumerate(ts):
            frame(t).convert("RGB").save(HERE / f"preview_{i + 1}.png")
        ims = [Image.open(HERE / f"preview_{i + 1}.png").resize((270, 480)) for i in range(len(ts))]
        s = Image.new("RGB", (280 * len(ims), 480), (180, 180, 180))
        for i, m in enumerate(ims):
            s.paste(m, (i * 280, 0))
        s.save(HERE / "preview_all.png")
        print("preview saved")
        return
    out = HERE / "rion_shorts.mp4"
    p = subprocess.Popen([FFMPEG, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24",
                          "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-", "-c:v", "libx264", "-preset", "medium",
                          "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(out)],
                         stdin=subprocess.PIPE)
    for n in range(int(DUR * FPS)):
        p.stdin.write(frame(n / FPS).convert("RGB").tobytes())
    p.stdin.close()
    p.wait()
    print("saved", out)


if __name__ == "__main__":
    main()
