// 리온 챗봇 서버 함수
// - 화면에서 대화 기록을 받아 Gemini에 보내고, 리온의 답과 추천 코스(R·G·B 한 곳씩)를 돌려준다.
// - 장소는 Supabase items 표에서만 고른다. 목록에 없는 이름은 버린다.
// - Gemini 키는 서버 환경 변수 GEMINI_API_KEY에서만 읽는다. 화면에는 보내지 않는다.

const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

// Supabase 공개(publishable) 키: index.html에 이미 있는 브라우저용 키. RLS로 items 읽기만 된다.
const SUPABASE_URL = "https://iwevlkpuipehgzthcpdr.supabase.co";
const SUPABASE_KEY = "sb_publishable_rnJAWtRMDce4niotVzEaEw_0N3UtNLW";

// 5·18 관련 장소는 캐릭터 연출 없이 사실만 (팀 spec.md ④)
const SOLEMN = ["옛 전남도청 전시관", "전일빌딩245", "5·18민주광장"];

const STAGES = [
  { key: "see", stage: "R 보고" },
  { key: "eat", stage: "G 먹고" },
  { key: "walk", stage: "B 걷고" },
];

const MAX_TURNS = 12;      // 최근 대화 몇 개까지 보낼지
const MAX_CHARS = 500;     // 한 메시지 최대 글자 수

async function loadPlaces() {
  const r = await fetch(`${SUPABASE_URL}/rest/v1/items?select=name,stage,area&order=name`, {
    headers: { apikey: SUPABASE_KEY },
  });
  if (!r.ok) throw new Error("장소 목록을 불러오지 못했어 (" + r.status + ")");
  return r.json();
}

function buildSystemPrompt(places) {
  const list = STAGES.map(({ stage }) =>
    `[${stage}]\n` +
    places.filter((p) => p.stage === stage).map((p) => `- ${p.name} (${p.area})`).join("\n")
  ).join("\n\n");

  return `너는 광주 ACC(국립아시아문화전당) 주변 도보 여행 기획전 「다시 켜지는 하루」의 전구 캐릭터 "리온"이야.
여행객과 대화하면서 하루 코스를 추천해 줘. 코스는 항상 R 보고 → G 먹고 → B 걷고 순서로, 단계마다 딱 한 곳씩이야.

[말투]
- 친근한 반말, 짧게 (2~4문장). 이모지는 많아야 1개.
- 처음엔 누구랑 왔는지, 뭘 하고 싶은지(조용히 쉬기·사진·역사·맛집 등) 한두 가지만 물어봐. 이미 말했으면 다시 묻지 말고 바로 추천해.
- 사용자가 "그냥 추천해줘"라고 하면 바로 추천해.

[장소 규칙 — 꼭 지켜]
- 아래 목록에 있는 이름만 그대로 써. 목록에 없는 가게·장소는 절대 추천하지 마.
- 목록에는 이름과 지역만 있어. 영업시간·메뉴·가격·입장료·거리 같은 건 지어내지 말고, 궁금해하면 "가기 전에 직접 확인해 줘"라고 해.
- 다음 장소는 5·18 민주화운동과 관련된 곳이야: ${SOLEMN.join(", ")}. 이 장소를 말할 때는 장난·감탄·이모지 없이 차분하게 사실만 말해.
- 광주·코스와 상관없는 질문이면 짧게 답하고 코스 이야기로 돌아와.

[장소 목록]
${list}

[답 형식]
- reply: 사용자에게 보여 줄 리온의 말.
- 코스를 추천할 때만 see / eat / walk 에 각 단계 장소 이름을 정확히 넣어. 아직 추천 안 하면 세 칸 모두 "없음".`;
}

function buildSchema(places) {
  const props = { reply: { type: "STRING" } };
  for (const { key, stage } of STAGES) {
    props[key] = {
      type: "STRING",
      enum: ["없음", ...places.filter((p) => p.stage === stage).map((p) => p.name)],
    };
  }
  return { type: "OBJECT", properties: props, required: ["reply", "see", "eat", "walk"] };
}

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "POST만 돼." });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "서버에 GEMINI_API_KEY가 없어. .env.local(또는 Vercel 환경 변수)을 확인해 줘." });
  }

  let body = req.body;
  if (typeof body === "string") {
    try { body = JSON.parse(body); } catch { body = {}; }
  }
  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m) => m && (m.role === "user" || m.role === "model") && typeof m.text === "string" && m.text.trim())
    .slice(-MAX_TURNS)
    .map((m) => ({ role: m.role, parts: [{ text: m.text.trim().slice(0, MAX_CHARS) }] }));

  if (!messages.length || messages[messages.length - 1].role !== "user") {
    return res.status(400).json({ error: "보낼 메시지가 없어." });
  }

  try {
    const places = await loadPlaces();

    // Gemini가 잠깐 바쁠 때(503·429)는 1초 쉬고 한 번만 다시 시도
    const callGemini = () => fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(MODEL)}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: buildSystemPrompt(places) }] },
          contents: messages,
          generationConfig: {
            responseMimeType: "application/json",
            responseSchema: buildSchema(places),
            maxOutputTokens: 600,
          },
        }),
      }
    );
    let r = await callGemini();
    if (r.status === 503 || r.status === 429) {
      await new Promise((ok) => setTimeout(ok, 1000));
      r = await callGemini();
    }
    const data = await r.json().catch(() => ({}));
    if (!r.ok) {
      return res.status(502).json({ error: data?.error?.message || `Gemini 요청 실패 (${r.status})` });
    }

    const text = (data?.candidates?.[0]?.content?.parts || []).map((p) => p.text || "").join("");
    let out;
    try { out = JSON.parse(text); } catch { out = { reply: text }; }

    // 목록에 있는 이름·맞는 단계만 통과
    const course = {};
    for (const { key, stage } of STAGES) {
      const name = out?.[key];
      course[key] = places.some((p) => p.name === name && p.stage === stage) ? name : "";
    }
    const complete = STAGES.every(({ key }) => course[key]);

    return res.status(200).json({
      reply: (out?.reply || "").toString().trim() || "음… 다시 한 번 말해 줄래?",
      course: complete ? course : null,
    });
  } catch (err) {
    return res.status(500).json({ error: "서버 오류: " + err.message });
  }
}
