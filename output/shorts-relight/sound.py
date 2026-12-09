"""리온 쇼츠 배경음악 + 효과음 (직접 합성, 저작권 걱정 없음)

기계음 티가 덜 나게:
- 우쿨렐레·베이스: 줄 뜯는 소리 모델(Karplus-Strong)로 진짜 현처럼 울림
- 글로켄: 실제 철판 배음 비율(1, 2.76, 5.40)로 만듦
- 박자·세기를 조금씩 흔들고(사람이 치는 느낌), 잔향을 살짝 넣음

곡: 120BPM, 한 마디 2초. 장면 경계에 마디 첫 박을 맞추려고 0.5초부터 시작
 마디1 0.5  Am 아르페지오 (생각 말풍선, 살짝 고민)
 마디2 2.5  F  아르페지오
 마디3 4.5  C  스트럼 + 드럼 시작 (리온 달려옴)
 마디4 6.5  G  (리온 말하기)
 마디5 8.5  Am
 마디6 10.5 F→G (걸어 나감, 점프 준비)
 마디7 12.5 C  포스터 '딱!'과 같은 박
 마디8 14.5 C  마지막 울림, 16초에 페이드아웃

사용법: python sound.py   → sound.wav, rion_shorts_final.mp4 (rion_shorts.mp4에 소리 입힘)
"""
import subprocess
from pathlib import Path

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, lfilter, fftconvolve

HERE = Path(__file__).resolve().parent
SR = 44100
DUR = 16.0
N = int(SR * DUR)
rng = np.random.default_rng(7)
FFMPEG = r"C:\Users\LGPC\AppData\Local\Microsoft\WinGet\Packages\Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe\ffmpeg-9.1-full_build\bin\ffmpeg.exe"

# 장면 시간 (make.py와 같은 값)
BURSTS = [0.15, 1.25, 2.35, 3.45]
T1, T2, T3, T4, T5 = 4.6, 6.6, 9.6, 10.8, 12.5

START, BAR, BEAT = 0.5, 2.0, 0.5


def hz(m):
    return 440.0 * 2 ** ((m - 69) / 12)


def lp(x, f, order=2):
    b, a = butter(order, f / (SR / 2), "low")
    return lfilter(b, a, x)


def hp(x, f, order=2):
    b, a = butter(order, f / (SR / 2), "high")
    return lfilter(b, a, x)


def bp(x, f1, f2, order=2):
    b, a = butter(order, [f1 / (SR / 2), f2 / (SR / 2)], "band")
    return lfilter(b, a, x)


def add(buf, sig, t, gain=1.0, pan=0.0):
    """buf: (N,2). pan -1 왼쪽 ~ 1 오른쪽"""
    i = int(t * SR)
    if i >= N:
        return
    sig = sig[: N - i]
    l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    buf[i:i + len(sig), 0] += sig * gain * l
    buf[i:i + len(sig), 1] += sig * gain * r


# ------------------------------------------------------------ 악기
def pluck(freq, dur, bright=0.5, damp=0.996):
    """Karplus-Strong 줄 뜯는 소리"""
    n = int(dur * SR)
    p = max(2, int(round(SR / freq - 0.5)))   # 필터 지연 0.5샘플 보정 (음정 맞춤)
    burst = rng.uniform(-1, 1, p)
    burst = lp(np.concatenate([burst, np.zeros(8)]), 1500 + 6000 * bright)[:p]
    x = np.zeros(n)
    x[:p] = burst
    a = np.zeros(p + 2)
    a[0] = 1
    a[p] = a[p + 1] = -0.5 * damp
    y = lfilter([1.0], a, x)
    env = np.ones(n)
    rel = int(0.03 * SR)
    env[-rel:] = np.linspace(1, 0, rel)
    return y * env


def uke(m, dur=1.6, vel=1.0):
    return pluck(hz(m), dur, bright=0.35 + 0.2 * vel, damp=0.995) * vel


def bass(m, dur=0.9, vel=1.0):
    y = pluck(hz(m), dur, bright=0.05, damp=0.993)
    return lp(y, 600) * vel * 1.6


def glock(m, dur=1.4, vel=1.0):
    t = np.arange(int(dur * SR)) / SR
    f = hz(m)
    y = (np.sin(2 * np.pi * f * t) * np.exp(-t / 0.9)
         + 0.22 * np.sin(2 * np.pi * f * 2.76 * t) * np.exp(-t / 0.25)
         + 0.07 * np.sin(2 * np.pi * f * 5.40 * t) * np.exp(-t / 0.08))
    att = np.minimum(1, t / 0.002)
    return y * att * vel


def kick(vel=1.0):
    t = np.arange(int(0.3 * SR)) / SR
    f = 45 + 70 * np.exp(-t / 0.03)
    ph = 2 * np.pi * np.cumsum(f) / SR
    return np.sin(ph) * np.exp(-t / 0.09) * vel


def shaker(vel=1.0):
    t = np.arange(int(0.07 * SR)) / SR
    y = bp(rng.uniform(-1, 1, len(t)), 5000, 11000)
    env = np.minimum(1, t / 0.012) * np.exp(-t / 0.02)
    return y * env * vel


# ------------------------------------------------------------ 효과음
def sfx_pop():
    """말풍선 '뽁'"""
    t = np.arange(int(0.12 * SR)) / SR
    f = 520 + 700 * (1 - np.exp(-t / 0.025))
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.035)
    return lp(y, 3500)


def sfx_step(vel=1.0, low=150):
    t = np.arange(int(0.06 * SR)) / SR
    n = lp(rng.uniform(-1, 1, len(t)), 1800) * np.exp(-t / 0.012)
    s = np.sin(2 * np.pi * low * t) * np.exp(-t / 0.02)
    return (0.7 * n + 0.6 * s) * vel


def sfx_whoosh(dur, up=True):
    t = np.arange(int(dur * SR)) / SR
    x = rng.uniform(-1, 1, len(t))
    env = np.sin(np.pi * t / dur) ** 2
    lo, hi = (bp(x, 400, 1500), bp(x, 1500, 5000))
    mix = t / dur if up else 1 - t / dur
    return (lo * (1 - mix) + hi * mix) * env


def sfx_boing():
    t = np.arange(int(0.35 * SR)) / SR
    f = 180 + 520 * (1 - np.exp(-t / 0.12)) + 25 * np.sin(2 * np.pi * 18 * t)
    y = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.15) * np.minimum(1, t / 0.005)
    return lp(y, 2500)


def brass(m, dur, vel=1.0):
    """금관 느낌 화음 소리: 살짝 어긋난 톱니파 3개 + 소리가 열리는 필터"""
    t = np.arange(int(dur * SR)) / SR
    f0 = hz(m) * (1 + 0.004 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.3))
    y = np.zeros_like(t)
    for det in (-0.006, 0.0, 0.006):
        ph = 2 * np.pi * np.cumsum(f0 * (1 + det)) / SR
        for k in range(1, int(7000 / hz(m)) + 1):
            y += np.sin(k * ph) / k
    dark, bright = lp(y, 900), lp(y, 4500)
    open_ = np.minimum(1, t / 0.05) * np.exp(-t / 0.5)
    y = dark * (1 - open_) + bright * open_
    env = np.minimum(1, t / 0.015) * (0.75 + 0.25 * np.exp(-t / 0.08))
    rel = min(len(t), int(0.25 * SR))
    env[-rel:] *= np.linspace(1, 0, rel)
    return y * env * vel / 3


def cymbal():
    t = np.arange(int(1.6 * SR)) / SR
    return hp(rng.uniform(-1, 1, len(t)), 5000) * np.exp(-t / 0.45) * np.minimum(1, t / 0.003)


def marimba(m, dur=0.6):
    """나무 건반 소리: 기음 + 4배음, 빨리 사라짐"""
    t = np.arange(int(dur * SR)) / SR
    f = hz(m)
    y = np.sin(2 * np.pi * f * t) * np.exp(-t / 0.18) + 0.25 * np.sin(2 * np.pi * f * 3.9 * t) * np.exp(-t / 0.03)
    return y * np.minimum(1, t / 0.002)


def sfx_slap():
    """포스터 '딱!' — 종이 치는 소리 + 낮은 쿵"""
    t = np.arange(int(0.25 * SR)) / SR
    n = bp(rng.uniform(-1, 1, len(t)), 900, 5000) * np.exp(-t / 0.018)
    th = np.sin(2 * np.pi * (70 + 60 * np.exp(-t / 0.02)) * t) * np.exp(-t / 0.07)
    return 1.1 * n + 0.9 * th


# ------------------------------------------------------------ 곡
CHORD = {
    "C": [60, 64, 67, 72],
    "Am": [57, 60, 64, 69],
    "F": [57, 60, 65, 69],
    "G": [59, 62, 67, 71],
}
ROOT = {"C": 36, "Am": 45, "F": 41, "G": 43}
BARS = [["Am"], ["F"], ["C"], ["G"], ["Am"], ["F", "G"], ["C"], ["C"]]
MELODY = {  # 마디: [(박, 음, 세기)]
    2: [(0, 76, .8), (1, 79, .7), (2, 81, .8), (3, 79, .6)],
    3: [(0, 74, .7), (1.5, 76, .6), (2, 79, .7), (3, 74, .6)],
    4: [(0, 72, .7), (1, 76, .6), (2, 81, .7), (3.5, 79, .6)],
    5: [(0, 77, .7), (1, 76, .6), (2, 74, .7), (3, 79, .8)],
    6: [(0, 84, 1.0), (0.5, 79, .7), (1, 76, .7), (2, 79, .8), (3, 84, .9)],
    7: [(0, 84, .9)],
}


def hum(x=0.012):
    return rng.uniform(-x, x)


def music():
    m = np.zeros((N, 2))
    for bi, chords in enumerate(BARS):
        t0 = START + bi * BAR
        half = len(chords) == 2

        def chord_at(beat):
            return chords[1] if half and beat >= 2 else chords[0]

        if bi < 2:  # 아르페지오 (조용히)
            order = [0, 2, 1, 3, 2, 1, 2, 3]
            for k, idx in enumerate(order):
                c = CHORD[chord_at(k * 0.5)]
                add(m, uke(c[idx], 1.4, 0.45 + hum(0.08)), t0 + k * 0.5 * BEAT * 2 / 2 + hum(), pan=-0.2)
            add(m, bass(ROOT[chords[0]] + 12, 1.8, 0.5), t0)
            continue

        if bi == 7:  # 마지막 한 번 길게
            for j, n_ in enumerate(CHORD["C"]):
                add(m, uke(n_, 1.5, 0.8), t0 + j * 0.018, pan=-0.2)
            add(m, bass(ROOT["C"] + 12, 1.5, 0.8), t0)
            add(m, glock(84, 1.4, 0.7), t0, pan=0.3)
            continue

        # 스트럼: 박 위치, 방향(1 내림/-1 올림), 세기
        pattern = [(0, 1, 1.0), (1, 1, .75), (1.5, -1, .55), (2.5, -1, .55), (3, 1, .8), (3.5, -1, .55)]
        if bi == 3 or bi == 4:  # 말하는 동안은 살짝 작게
            pattern = [(b, d, v * 0.8) for b, d, v in pattern]
        for beat, d, v in pattern:
            c = CHORD[chord_at(beat)]
            notes = c if d == 1 else c[::-1]
            st = t0 + beat * BEAT + hum()
            for j, n_ in enumerate(notes):
                add(m, uke(n_, 1.2, v * (0.75 if d == -1 else 1) + hum(0.05)), st + j * 0.014, 0.55, pan=-0.2)
        for beat in (0, 2):
            add(m, bass(ROOT[chord_at(beat)] + 12, 0.95, 0.9), t0 + beat * BEAT + hum(0.005))
        for beat in (0, 2):
            add(m, kick(0.55 if bi != 6 else 0.8), t0 + beat * BEAT)
        for e in range(8):
            add(m, shaker(0.22 if e % 2 else 0.13), t0 + e * BEAT / 2 + hum(0.006), pan=0.35)
        for beat, n_, v in MELODY.get(bi, []):
            add(m, glock(n_, 1.2, v * 0.5), t0 + beat * BEAT + hum(0.006), pan=0.3)
    return m


def effects():
    s = np.zeros((N, 2))
    for i, t in enumerate(BURSTS):  # 말풍선
        add(s, sfx_pop(), t, 0.5, pan=[-0.3, 0.3, -0.3, 0.3][i])
    t = T1  # 달려옴: 빠른 발소리, 가까워질수록 크게
    while t < T2 - 0.05:
        u = (t - T1) / (T2 - T1)
        add(s, sfx_step(0.5 + 0.7 * u), t + hum(0.008), 1.8, pan=0.15 * (-1) ** int(t * 11))
        t += 0.095
    add(s, sfx_whoosh(T2 - T1, up=True), T1, 0.35)
    # 리온 자막 등장 (T2 + 0.2초): 마림바 느낌 '뾰롱' 두 음 (솔 → 도)
    for j, n_ in enumerate([79, 84]):
        add(s, marimba(n_), T2 + 0.2 + j * 0.09, 0.4, pan=-0.1 + 0.2 * j)
    t = T3 + 0.15  # 걸어 나감: 느린 발소리
    while t < T4:
        add(s, sfx_step(0.6, 120), t)
        t += 0.32
    add(s, sfx_whoosh(0.45, up=True), T4, 0.25)            # 쑥 올라옴
    add(s, sfx_boing(), T4 + 0.9, 0.4)                      # 점프
    add(s, sfx_whoosh(0.35, up=True), T4 + 1.35, 0.3)       # 포스터 날아감
    add(s, sfx_slap(), T5, 0.9)                             # 딱!
    # 짜잔! — '짜'(G 화음, 짧게) → '잔'(C 화음, 길게) + 심벌
    for j, n_ in enumerate([55, 59, 62, 67]):
        add(s, brass(n_, 0.16, 0.8), T5 - 0.2 + j * 0.004, 0.32, pan=-0.3 + 0.2 * j)
    for j, n_ in enumerate([48, 60, 64, 67, 72]):
        add(s, brass(n_, 1.3, 1.0), T5 + j * 0.004, 0.32, pan=-0.3 + 0.15 * j)
    add(s, cymbal(), T5, 0.35)
    return s


def reverb(x, secs=1.3, decay=0.35, wet=0.16):
    t = np.arange(int(secs * SR)) / SR
    out = x.copy()
    for ch in range(2):
        ir = lp(rng.uniform(-1, 1, len(t)), 5000) * np.exp(-t / decay)
        ir /= np.sqrt(np.sum(ir ** 2))
        out[:, ch] += wet * fftconvolve(x[:, ch], ir)[:N]
    return out


def main():
    # 배경음악은 뺌 (인스타 음원 쓰기로 함). 다시 넣으려면 아래 두 줄 살리고 m = 0 지우기
    # m = music()
    # m = m / np.max(np.abs(m)) * 0.55
    m = 0
    s = effects()
    s = s / np.max(np.abs(s)) * 0.75
    mix = reverb(m + s)
    fade = int(1.2 * SR)
    mix[-fade:] *= np.linspace(1, 0, fade)[:, None] ** 1.5
    mix[: int(0.01 * SR)] *= np.linspace(0, 1, int(0.01 * SR))[:, None]
    mix = np.tanh(mix * 1.1) / np.tanh(1.1)     # 살짝 눌러서 자연스럽게
    mix = mix / np.max(np.abs(mix)) * 0.89       # 최고 -1dB
    wav = Path(__import__("tempfile").gettempdir()) / "rion_sound.wav"   # OneDrive가 파일 잡고 있을 때가 있어서 임시 폴더에 씀
    wavfile.write(wav, SR, (mix * 32767).astype(np.int16))
    out = HERE / "rion_shorts_final.mp4"
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", "rion_shorts.mp4", "-i", str(wav),
                    "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", out.name], cwd=HERE,
                   check=True)
    print("saved", wav, out)


if __name__ == "__main__":
    main()
