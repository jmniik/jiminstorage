# 미리보기 서버: 이 폴더에 있는 파일을 먼저 쓰고, 없으면 팀 레포(조정민/26.12.17/mobile_merged) 것을 보여 준다.
import os
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
HERE = os.path.dirname(os.path.abspath(__file__))
TEAM = os.path.join(os.environ["LOCALAPPDATA"], "AXC_team5", "조정민", "26.12.17", "mobile_merged")
class H(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        p = super().translate_path(path)
        return p if os.path.exists(p) else os.path.join(TEAM, os.path.relpath(p, HERE))
    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")
        super().end_headers()
ThreadingHTTPServer(("127.0.0.1", 8781), lambda *a: H(*a, directory=HERE)).serve_forever()
