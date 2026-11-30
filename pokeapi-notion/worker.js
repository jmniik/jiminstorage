// PokeAPI → 노션 페이지 덮어쓰기 (Cloudflare Worker)
// 크론 "* * * * *" 로 1분마다 실행, 5번 갱신하면 그 뒤로는 아무것도 안 함.
// 필요한 시크릿: NOTION_TOKEN (노션 연결의 API 토큰)

const PAGE_ID = "428e66042a9a81eda352e9b306fb4069"; // 피카츄 정보 (PokeAPI 자동 갱신)
const POKEMON = "pikachu";
const MAX_RUNS = 5;
const NOTION = "https://api.notion.com/v1";

function notion(env, path, method = "GET", body) {
  return fetch(NOTION + path, {
    method,
    headers: {
      Authorization: `Bearer ${env.NOTION_TOKEN}`,
      "Notion-Version": "2022-06-28",
      "Content-Type": "application/json",
    },
    body: body ? JSON.stringify(body) : undefined,
  }).then(async (r) => {
    if (!r.ok) throw new Error(`Notion ${method} ${path} → ${r.status} ${await r.text()}`);
    return r.json();
  });
}

const text = (t) => [{ type: "text", text: { content: String(t) } }];
const para = (t) => ({ type: "paragraph", paragraph: { rich_text: text(t) } });
const h2 = (t) => ({ type: "heading_2", heading_2: { rich_text: text(t) } });
const bullet = (t) => ({ type: "bulleted_list_item", bulleted_list_item: { rich_text: text(t) } });

async function update(env) {
  // 1) 지금 페이지 내용 읽고 "갱신 횟수: n/5" 찾기
  const { results: blocks } = await notion(env, `/blocks/${PAGE_ID}/children?page_size=100`);
  let count = 0;
  for (const b of blocks) {
    const t = (b[b.type]?.rich_text || []).map((x) => x.plain_text).join("");
    const m = t.match(/갱신 횟수:\s*(\d+)/);
    if (m) { count = Number(m[1]); break; }
  }
  if (count >= MAX_RUNS) return `이미 ${MAX_RUNS}번 끝남`;

  // 2) PokeAPI 가져오기
  const p = await fetch(`https://pokeapi.co/api/v2/pokemon/${POKEMON}`).then((r) => r.json());
  const types = p.types.map((t) => t.type.name).join(", ");
  const image = p.sprites.other["official-artwork"].front_default || p.sprites.front_default;
  const now = new Date().toLocaleString("ko-KR", { timeZone: "Asia/Seoul" });

  // 3) 기존 내용 지우기 (덮어쓰기)
  for (const b of blocks) await notion(env, `/blocks/${b.id}`, "DELETE");

  // 4) 새 내용 넣기
  await notion(env, `/blocks/${PAGE_ID}/children`, "PATCH", {
    children: [
      para(`갱신 횟수: ${count + 1}/${MAX_RUNS} (마지막 갱신: ${now})`),
      h2("이름"),
      para(p.name),
      h2("타입"),
      para(types),
      h2("능력치"),
      ...p.stats.map((s) => bullet(`${s.stat.name}: ${s.base_stat}`)),
      h2("이미지"),
      { type: "image", image: { type: "external", external: { url: image } } },
    ],
  });
  return `${count + 1}/${MAX_RUNS} 갱신 완료`;
}

export default {
  async scheduled(controller, env, ctx) {
    ctx.waitUntil(update(env).then(console.log));
  },
  // 브라우저로 주소 열면 상태만 보여줌 (갱신은 안 함)
  async fetch() {
    return new Response("pokeapi-notion worker 동작 중. 갱신은 크론으로만 해.");
  },
};
