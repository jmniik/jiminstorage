"""index.html의 카드 5장을 1080x1350 PNG로 뽑는다. 실행: python render.py"""
import pathlib, subprocess, tempfile, time

CHROME = r"C:\Program Files\Google\Chrome\Application\chrome.exe"
here = pathlib.Path(__file__).resolve().parent
out = here / "out"
out.mkdir(exist_ok=True)
url = (here / "index.html").as_uri()

for n in range(1, 6):
    png = out / f"{n:02d}.png"
    subprocess.run([
        CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars",
        "--force-device-scale-factor=1", "--window-size=1080,1350",
        "--virtual-time-budget=4000", f"--user-data-dir={tempfile.mkdtemp()}", f"--screenshot={png}", f"{url}?t={time.time_ns()}#c{n}",
    ], check=True, capture_output=True)
    print(png)
