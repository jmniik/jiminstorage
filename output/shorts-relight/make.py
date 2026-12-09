"""리온 인스타 쇼츠 (1080x1920, 30fps, 15초) — 손그림 시안 기준 초안

장면
 1  0.0~3.0  생각 말풍선(집중선 타원) 3개가 툭툭 뜸
 2  3.0~5.5  "후아아…" → 바닥에 누운 흰 리온으로 확대
 3  5.5~9.0  흰 리온이 걸어와서 인사 (말풍선)
 4  9.0~11.0 빛 조각 3개가 날아와 번쩍 → 노랑 리온
 5 11.0~12.5 노랑 리온 점프
 6 12.5~15.0 포스터

사용법: python make.py          → rion_shorts.mp4
        python make.py --preview → 장면별 PNG만
"""
import io, json, math, random, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

HERE = Path(__file__).resolve().parent
IMG = HERE.parents[1] / "design" / "relight-v2" / "img"
W, H, FPS, DUR = 1080, 1920, 30, 15.0
FFMPEG = r"C:\Users\LGPC\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin\ffmpeg.exe"
FONT = "C:/Users/LGPC/AppData/Local/Microsoft/Windows/Fonts/(TTF)GmarketSansTTFBold.ttf"
INK = (10, 10, 24)
S = json.loads((HERE / "script.json").read_text(encoding="utf-8"))
FONT_BYTES = Path(FONT).read_bytes()
GROUND_Y = 1500


def font(n):
    return ImageFont.truetype(io.BytesIO(FONT_BYTES), n)


def sheet(name, fw):
    im = Image.open(IMG / name).convert("RGBA")
    return [im.crop((i * fw, 0, (i + 1) * fw, im.height)) for i in range(im.width // fw)]


def up(im, k):
    return im.resize((round(im.width * k), round(im.height * k)), Image.NEAREST)


# ------------------------------------------------------------ 소스
sky = Image.open(IMG / "sky-m.png").convert("RGB")
sky = up(sky, W / sky.width).crop((0, 0, W, H))
WHITE_WALK = sheet("white-walk.png", 270)
YELLOW_WALK = sheet("yellow-walk.png", 270)
JUMP = sheet("yellow-jump.png", 334)
WHITE = Image.open(IMG / "white.png").convert("RGBA")
YELLOW = Image.open(IMG / "yellow.png").convert("RGBA")
poster = Image.open(HERE / "poster.png").convert("RGB")
poster = poster.resize((W, round(poster.height * W / poster.width)), Image.LANCZOS)
# 포스터 위·아래 빈칸: 위는 포스터 맨 윗줄 하늘색, 아래는 맨 아랫줄(잔디·길)을 늘려서 채움
POSTER_BG = Image.new("RGBA", (W, H), poster.getpixel((W // 2, 2)) + (255,))
POSTER_BG.paste(poster.crop((0, poster.height - 1, W, poster.height)).resize((W, H)), (0, (H + poster.height) // 2))


def ground():
    g = sky.copy()
    d = ImageDraw.Draw(g)
    # 계단식 언덕 (포스터 잔디색)
    for x in range(0, W, 24):
        bump = int(18 * math.sin(x / 140))
        d.rectangle((x, GROUND_Y + bump, x + 24, H), fill=(110, 190, 80))
        d.rectangle((x, GROUND_Y + bump, x + 24, GROUND_Y + bump + 12), fill=(140, 214, 100))
    rnd = random.Random(3)
    for _ in range(70):
        x, y = rnd.randrange(0, W), rnd.randrange(GROUND_Y + 60, H)
        d.rectangle((x, y, x + 8, y + 16), fill=(84, 160, 64))
    return g


BG = ground()


# ------------------------------------------------------------ 도구
def ease(t):
    t = max(0.0, min(1.0, t))
    return 1 - (1 - t) ** 3


def pop(t):  # 0→1.1→1
    t = max(0.0, min(1.0, t))
    return 1.15 * math.sin(t * math.pi / 2) if t < 0.7 else 1 + 0.15 * (1 - (t - 0.7) / 0.3)


def paste_c(dst, im, cx, cy, alpha=1.0):
    if alpha < 1:
        im = im.copy()
        im.putalpha(im.getchannel("A").point(lambda a: int(a * alpha)))
    dst.alpha_composite(im, (int(cx - im.width / 2), int(cy - im.height / 2)))


def text_img(txt, size, fill=INK, stroke=0, sfill=(255, 255, 255), spacing=14):
    f = font(size)
    tmp = ImageDraw.Draw(Image.new("RGBA", (1, 1)))
    box = tmp.multiline_textbbox((0, 0), txt, font=f, spacing=spacing, align="center", stroke_width=stroke)
    box = [math.floor(box[0]), math.floor(box[1]), math.ceil(box[2]), math.ceil(box[3])]
    im = Image.new("RGBA", (box[2] - box[0] + 4, box[3] - box[1] + 4))
    ImageDraw.Draw(im).multiline_text((2 - box[0], 2 - box[1]), txt, font=f, fill=fill, spacing=spacing,
                                       align="center", stroke_width=stroke, stroke_fill=sfill)
    return im


def burst(txt, rx, ry, seed):
    """레퍼런스 같은 집중선 타원 말풍선"""
    pad = 70
    im = Image.new("RGBA", (2 * (rx + pad), 2 * (ry + pad)))
    d = ImageDraw.Draw(im)
    cx, cy = im.width / 2, im.height / 2
    d.ellipse((cx - rx, cy - ry, cx + rx, cy + ry), fill=(255, 255, 255, 235))
    rnd = random.Random(seed)
    n = 110
    for i in range(n):
        a = 2 * math.pi * i / n + rnd.uniform(-0.01, 0.01)
        r0, ln, w = 1.0 + rnd.uniform(-0.02, 0.06), rnd.uniform(28, 62), rnd.uniform(2.5, 5.5)
        ex, ey = math.cos(a), math.sin(a)
        nx, ny = -ey, ex
        bx, by = cx + ex * rx * r0, cy + ey * ry * r0
        tx, ty = bx + ex * ln, by + ey * ln
        d.polygon([(bx + nx * w, by + ny * w), (bx - nx * w, by - ny * w), (tx, ty)], fill=INK)
        # 안쪽으로도 살짝
        ix, iy = bx - ex * ln * 0.25, by - ey * ln * 0.25
        d.polygon([(bx + nx * w, by + ny * w), (bx - nx * w, by - ny * w), (ix, iy)], fill=INK)
    t = text_img(txt, 50)
    im.alpha_composite(t, (int(cx - t.width / 2), int(cy - t.height / 2)))
    return im


def speech(txt, size=54, tail="down"):
    t = text_img(txt, size, spacing=18)
    pw, ph = t.width + 100, t.height + 80
    im = Image.new("RGBA", (pw + 16, ph + 60))
    d = ImageDraw.Draw(im)
    d.rectangle((8, 14, pw + 8, ph + 14), fill=INK)  # 그림자
    d.rectangle((0, 0, pw, ph), fill=INK)
    d.rectangle((8, 8, pw - 8, ph - 8), fill=(255, 255, 255))
    mx = pw // 2
    d.polygon([(mx - 26, ph - 8), (mx + 26, ph - 8), (mx, ph + 40)], fill=INK)
    d.polygon([(mx - 16, ph - 9), (mx + 16, ph - 9), (mx, ph + 24)], fill=(255, 255, 255))
    im.alpha_composite(t, (50, 40))
    return im


def glow(r, color, a=150):
    im = Image.new("RGBA", (2 * r, 2 * r))
    d = ImageDraw.Draw(im)
    for i in range(r, 0, -6):
        k = 1 - i / r
        d.ellipse((r - i, r - i, r + i, r + i), fill=color + (int(a * k * k),))
    return im


def piece(color, s=48):
    im = Image.new("RGBA", (s, s))
    d = ImageDraw.Draw(im)
    h = s // 2
    d.polygon([(h, 0), (s, h), (h, s), (0, h)], fill=INK)
    d.polygon([(h, 7), (s - 7, h), (h, s - 7), (7, h)], fill=color)
    d.rectangle((h - 6, h - 12, h, h - 6), fill=(255, 255, 255))
    return im


BURSTS = [burst(t, 300, 120, i) for i, t in enumerate(S["thoughts"])]
SPEECH_INTRO = speech(S["rion_intro"], 52)
SPEECH_LIGHT = speech(S["light_on"], 56)
SPEECH_ON = speech(S["on"], 64)
PIECES = [piece(c) for c in [(70, 140, 240), (240, 70, 70), (80, 200, 100)]]
GLOW = glow(520, (255, 214, 90))
SIGH = text_img(S["sigh"], 96, fill=(255, 255, 255), stroke=8, sfill=INK)
FOUND = text_img(S["found"], 58, fill=(255, 255, 255), stroke=7, sfill=INK)

# ------------------------------------------------------------ 장면
def frame(t):
    im = BG.copy().convert("RGBA")

    if t < 3.0:  # 1 생각 말풍선
        pos = [(470, 470, 0.15), (600, 830, 0.95), (440, 1200, 1.75)]
        for b, (x, y, t0) in zip(BURSTS, pos):
            if t >= t0:
                k = pop((t - t0) / 0.35)
                jit = 3 * math.sin(t * 40 + x)
                paste_c(im, up(b, k) if k != 1 else b, x + jit, y)
        return im

    if t < 5.5:  # 2 한숨 → 누운 흰 리온 확대
        u = (t - 3.0) / 2.5
        zoom = 1 + 0.9 * ease((u - 0.3) / 0.7)
        lying = up(WHITE.rotate(-80, expand=True, resample=Image.NEAREST), 0.9)
        scene = BG.copy().convert("RGBA")
        paste_c(scene, lying, 560, GROUND_Y + 40)
        if zoom != 1:
            cw, ch = W / zoom, H / zoom
            cx, cy = 560, GROUND_Y - 40
            box = (cx - cw / 2, cy - ch / 2, cx + cw / 2, cy + ch / 2)
            dx = max(0, -box[0]) - max(0, box[2] - W)
            dy = -max(0, box[3] - H)
            box = (box[0] + dx, box[1] + dy, box[2] + dx, box[3] + dy)
            scene = scene.crop(tuple(map(int, box))).resize((W, H), Image.NEAREST)
        im = scene
        if u < 0.45:
            paste_c(im, SIGH, W / 2, 620 - 40 * u, alpha=min(1, u * 6))
        else:
            paste_c(im, FOUND, W / 2, 420, alpha=min(1, (u - 0.45) * 6))
        return im

    if t < 9.0:  # 3 흰 리온 등장 + 인사
        u = t - 5.5
        fi = int(u * FPS) % len(WHITE_WALK)
        walk_in = ease(u / 1.4)
        x = -200 + (W / 2 + 200) * walk_in
        spr = up(WHITE_WALK[fi] if u < 1.4 else Image.open(IMG / "white-idle.png").convert("RGBA"), 2.6)
        paste_c(im, spr, x, GROUND_Y - spr.height / 2 + 60)
        if u > 1.5:
            k = pop((u - 1.5) / 0.3)
            b = up(SPEECH_INTRO, k) if k != 1 else SPEECH_INTRO
            paste_c(im, b, W / 2, 560)
        return im

    if t < 11.0:  # 4 빛 조각 → 켜짐
        u = t - 9.0
        on = u > 1.2
        base = YELLOW if on else WHITE
        spr = up(base, 1.55)
        cx, cy = W / 2, GROUND_Y - spr.height / 2 + 60
        if on:
            g = up(GLOW, 1 + 0.06 * math.sin(u * 12))
            paste_c(im, g, cx, cy)
        else:
            paste_c(im, SPEECH_LIGHT, W / 2, 380)
        paste_c(im, spr, cx, cy)
        for i, p in enumerate(PIECES):  # 날아오는 조각
            st = 0.15 + i * 0.25
            if st < u < 1.2:
                k = ease((u - st) / 0.5)
                a0 = -math.pi / 2 + (i - 1) * 1.1
                sx, sy = cx + 620 * math.cos(a0), cy - 300 + 620 * math.sin(a0)
                paste_c(im, up(p, 1.6), sx + (cx - sx) * k, sy + (cy - 120 - sy) * k)
        if 1.1 < u < 1.6:  # 번쩍
            a = 1 - abs(u - 1.25) / 0.35
            fl = Image.new("RGBA", (W, H), (255, 250, 220, int(255 * max(0, min(1, a)))))
            im.alpha_composite(fl)
        if u > 1.4:
            paste_c(im, SPEECH_ON, W / 2, 380)
        return im

    if t < 12.5:  # 5 점프
        u = t - 11.0
        fi = min(len(JUMP) - 1, int(u * FPS * 1.1))
        spr = up(JUMP[fi], 2.4)
        paste_c(im, up(GLOW, 0.8), W / 2, GROUND_Y - 400)
        im.alpha_composite(spr, (int(W / 2 - spr.width / 2), int(GROUND_Y + 60 - spr.height)))
        paste_c(im, SPEECH_ON, W / 2, 380)
        return im

    # 6 포스터
    u = t - 12.5
    im = POSTER_BG.copy()
    y =H - poster.height * ease(u / 0.6) - (H - poster.height) / 2 * ease(u / 0.6)
    im.alpha_composite(poster.convert("RGBA"), (0, int(y)))
    return im


def main():
    if "--preview" in sys.argv:
        for i, t in enumerate([1.8, 3.6, 5.2, 7.8, 10.6, 11.8, 14.0]):
            frame(t).convert("RGB").save(HERE / f"preview_{i + 1}.png")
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
