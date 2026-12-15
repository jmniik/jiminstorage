// 로컬 실행용 작은 서버 (설치할 패키지 없음, Node 18+)
// - .env.local 을 읽어 process.env 에 넣고
// - "/"  → index.html,  "/api/chat" → api/chat.js,  "/api/ask" → api/ask.js 를 실행합니다.
// Vercel에 올리면 이 파일은 쓰이지 않고 api/*.js 가 그대로 서버 함수가 됩니다.

import http from "node:http";
import { readFile } from "node:fs/promises";
import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const dir = path.dirname(fileURLToPath(import.meta.url));

// .env.local 읽기 (KEY=VALUE 형식)
const envPath = path.join(dir, ".env.local");
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!m || line.trim().startsWith("#")) continue;
    let v = m[2];
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'"))) v = v.slice(1, -1);
    if (!(m[1] in process.env)) process.env[m[1]] = v;
  }
}

// /api/chat → 리온 챗봇,  /api/ask → 리온이 골라줘 (A1)
const routes = {
  "/api/chat": (await import("./api/chat.js")).default,
  "/api/ask": (await import("./api/ask.js")).default,
};
const PORT = Number(process.env.PORT) || 3001;

http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");

  // Vercel 스타일의 res.status().json() 흉내
  res.status = (code) => { res.statusCode = code; return res; };
  res.json = (obj) => {
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    res.end(JSON.stringify(obj));
    return res;
  };

  const route = routes[url.pathname];
  if (route) {
    let raw = "";
    for await (const chunk of req) {
      raw += chunk;
      if (raw.length > 100_000) return res.status(413).json({ error: "요청이 너무 큽니다." });
    }
    try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
    return route(req, res);
  }

  if (url.pathname === "/" || url.pathname === "/index.html") {
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.end(await readFile(path.join(dir, "index.html")));
  }

  res.statusCode = 404;
  res.end("Not found");
}).listen(PORT, "127.0.0.1", () => {
  console.log(`http://localhost:${PORT} 에서 열렸습니다.`);
  if (!process.env.GEMINI_API_KEY) console.log("⚠ GEMINI_API_KEY가 없습니다. .env.local에 넣어 주세요.");
});
