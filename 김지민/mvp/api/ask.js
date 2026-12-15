// 리온이 골라줘 (A1) 서버 함수 — 김지민/ai/my-feature.md 기준
// - 버튼 하나: 사용자는 글을 입력하지 않는다. 화면은 이미 고른 장소(fixed)만 보낸다.
// - 장소는 Supabase items 표에서 읽어 사용자 메시지(장소 목록)로 넘긴다.
// - Gemini 키는 서버 환경 변수 GEMINI_API_KEY에서만 읽는다. 화면에는 보내지 않는다.

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

// Supabase 공개(publishable) 키: index.html에 이미 있는 브라우저용 키. RLS로 items 읽기만 된다.
const SUPABASE_URL = "https://iwevlkpuipehgzthcpdr.supabase.co";
const SUPABASE_KEY = "sb_publishable_rnJAWtRMDce4niotVzEaEw_0N3UtNLW";

const STAGES = [
  { key: "see", stage: "R 보고" },
  { key: "eat", stage: "G 먹고" },
  { key: "walk", stage: "B 걷고" },
];

// my-feature.md "고친 지시문" 2차 (2026-12-15, 한마디에 장소 이름 최대 1개) — 시스템 지시문
export const SYSTEM = `너는 ACC 주변 코스를 골라 주는 전구 캐릭터 리온이에요. 말은 "~해요"로 끝내고, 이모지는 쓰지 않아요.

[넘겨 줄 자료]
사용자 메시지에 Supabase items 표의 장소 목록이 있어요. 한 줄에 이름 | 단계(R 보고 / G 먹고 / B 걷고) | 지역이 적혀 있어요.

[답의 형식]
R · G · B에서 한 곳씩 고르고, 장소 이름은 자료에 적힌 그대로 써요. 그다음 리온의 한마디를 40자 안쪽 한 문장으로 써요. 한마디에는 장소 이름을 최대 1개만 써요.

[하지 말 것]
- 자료에 없는 장소 · 영업시간 · 메뉴 · 가격은 말하지 않아요.
- 장소 이름에서 메뉴 · 맛 · 분위기를 짐작해 말하지 않아요. 한마디에는 장소 이름 · 단계(보고 · 먹고 · 걷고) · 지역만 써요.
- 5·18 관련 장소(옛 전남도청 전시관 · 전일빌딩245 · 5·18민주광장)는 장난 없이 차분하게 말해요.
- 한 단계에 장소가 없으면 지어내지 말고 "없음"이라고 써요.`;

async function loadPlaces() {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/items?select=name,stage,area&order=name`, {
    headers: { apikey: SUPABASE_KEY },
  });
  if (!r.ok) throw new Error("장소 목록을 불러오지 못했어요 (" + r.status + ")");
  return r.json();
}

// 목록 순서를 매번 섞는다 — 시험에서 3번 모두 같은 코스가 나와서 (my-feature.md 알게 된 것 3)
export function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// 답 모양을 JSON으로 고정 — 시험에서 "R 이름" / "R: 이름"이 섞여서 (알게 된 것 2)
// 단계마다 목록에 있는 이름 또는 "없음"만 고를 수 있다.
export function buildSchema(places) {
  const props = { line: { type: "STRING" } };
  for (const { key, stage } of STAGES) {
    props[key] = {
      type: "STRING",
      enum: ["없음", ...places.filter((p) => p.stage === stage).map((p) => p.name)],
    };
  }
  return { type: "OBJECT", properties: props, required: ["see", "eat", "walk", "line"], propertyOrdering: ["see", "eat", "walk", "line"] };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "POST만 돼요." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "서버에 GEMINI_API_KEY가 없어요. .env.local(또는 Vercel 환경 변수)을 확인해 주세요." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const fixed = body?.fixed && typeof body.fixed === "object" ? body.fixed : {};

  try {
    const all = await loadPlaces();

    // 이미 고른 단계는 그 장소 하나만 남긴다 → 리온은 빈 단계만 새로 고른다
    const places = all.filter((p) => {
      const step = STAGES.find((s) => s.stage === p.stage);
      if (!step) return false;
      const keep = typeof fixed[step.key] === "string" ? fixed[step.key] : "";
      const exists = all.some((q) => q.stage === p.stage && q.name === keep);
      return !exists || p.name === keep;
    });

    const result = await pickCourse(places, apiKey);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(err.status || 500).json({ error: (err.status ? "" : "서버 오류: ") + err.message });
  }
}

// 한마디에 들어간 목록 장소 이름 수
export function countNames(line, places) {
  return places.filter((p) => line.includes(p.name)).length;
}

// 이름 2개 이상이면 한 번 더 요청해도 넘을 때 쓰는 문장 (이름 0개 · 40자 안쪽 · 해요체)
export const FALLBACK_LINE = "오늘 코스를 골라 봤어요. 지도로 길을 확인해 주세요.";
const MAX_NAMES = 1;

async function askGemini(places, apiKey) {
  const userText = "장소 목록\n" + shuffle(places).map((p) => `- ${p.name} | ${p.stage} | ${p.area}`).join("\n");
  const callGemini = () => fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM }] },
        contents: [{ role: "user", parts: [{ text: userText }] }],
        generationConfig: {
          responseMimeType: "application/json",
          responseSchema: buildSchema(places),
          maxOutputTokens: 300,
        },
      }),
    }
  );
  // Gemini가 잠깐 바쁠 때(503·429)는 1초 쉬고 한 번만 다시 시도
  let r = await callGemini();
  if (r.status === 503 || r.status === 429) {
    await new Promise((ok) => setTimeout(ok, 1000));
    r = await callGemini();
  }
  const data = await r.json().catch(() => ({}));
  if (!r.ok) {
    const err = new Error(data?.error?.message || `Gemini 요청 실패 (${r.status})`);
    err.status = 502;
    throw err;
  }
  const text = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
  let out;
  try { out = JSON.parse(text); } catch { out = {}; }

  // 목록에 있는 이름 · 맞는 단계만 통과. 아니면 빈칸("")
  const course = {};
  for (const { key, stage } of STAGES) {
    const name = out?.[key];
    course[key] = places.some((p) => p.name === name && p.stage === stage) ? name : "";
  }
  return { course, line: (out?.line || "").toString().trim().slice(0, 200) };
}

// 리온이 골라줘: 한마디에 장소 이름이 2개 이상이면 한 번 더 요청하고,
// 그래도 넘으면 마지막 코스는 그대로 쓰고 한마디만 FALLBACK_LINE으로 바꾼다 (my-feature.md 2차 고침 뒤 결정)
export async function pickCourse(places, apiKey) {
  let tries = 0;
  let result;
  while (tries < 2) {
    tries++;
    result = await askGemini(places, apiKey);
    if (result.line && countNames(result.line, places) <= MAX_NAMES) {
      return { ...result, tries, fallback: false };
    }
  }
  return { course: result.course, line: FALLBACK_LINE, tries, fallback: true };
}
