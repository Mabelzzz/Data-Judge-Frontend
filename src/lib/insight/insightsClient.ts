const API_BASE =
  import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") || "http://localhost:8000";

const API_KEY =
  import.meta.env.VITE_BACKEND_API_KEY ||
  import.meta.env.VITE_API_KEY ||
  "";

async function safeJson(res: Response) {
  const text = await res.text();
  try {
    return JSON.parse(text);
  } catch {
    // บางที backend/Cloudflare ส่ง text/plain
    throw new Error(text || `HTTP ${res.status}`);
  }
}

function withAuth(headers: Record<string, string>) {
  if (!API_KEY) return headers;
  return { ...headers, Authorization: `Bearer ${API_KEY}` };
}

/**
 * Ingest evidence เข้า RAG (vector store)
 * Backend: POST /chat/ingest
 */
export async function ingestEvidence(params: {
  title: string;
  evidence: any;
  url?: string | null;
  page?: number | null;
}) {
  const { title, evidence, url = null, page = null } = params;

  const text =
    typeof evidence === "string"
      ? evidence
      : JSON.stringify(evidence, null, 2);

  const res = await fetch(`${API_BASE}/chat/ingest`, {
    method: "POST",
    headers: withAuth({ "Content-Type": "application/json" }),
    body: JSON.stringify({ title, text, url, page }),
  });

  if (!res.ok) throw await safeJson(res);
  return res.json() as Promise<{ inserted: number }>;
}

/**
 * Ask RAG
 * Backend: POST /chat
 */
export async function askChat(question: string, top_k: number = 6) {
  const res = await fetch(`${API_BASE}/chat`, {
    method: "POST",
    headers: withAuth({ "Content-Type": "application/json" }),
    body: JSON.stringify({ question, top_k }),
  });

  if (!res.ok) throw await safeJson(res);
  return res.json() as Promise<{
    answer: string;
    sources?: Array<{
      title?: string;
      page?: number | null;
      url?: string | null;
      snippet?: string;
    }>;
  }>;
}

// ปรับปรุงการส่ง Evidence ให้ AI อ่านรู้เรื่องมากขึ้น
export async function ingestAnalysisEvidence(restaurantName: string, analysis: any) {
  // สร้างข้อมูลสรุปที่ AI จะเข้าใจง่าย
  const summaryText = `
ข้อมูลร้านอาหาร: ${restaurantName}
สรุปภาพรวม: ลูกค้าพึงพอใจ ${analysis.sentimentSummary.positive} ราย, ไม่พอใจ ${analysis.sentimentSummary.negative} ราย
ประเด็นเร่งด่วนที่ต้องแก้ไข: ${analysis.priority.immediate.map((t: any) => t.topicNameTh).join(", ")}
จุดแข็งของร้าน: ${analysis.priority.strengths.map((t: any) => t.topicNameTh).join(", ")}
รายละเอียดหัวข้อ:
${analysis.topicSentiments.map((t: any) =>
  `- ${t.topicNameTh}: พอใจ ${t.positive}, ไม่พอใจ ${t.negative} (ผลกระทบ: ${Math.round(t.negativeImpact * 100)}%)`
).join('\n')}
  `.trim();

  return await ingestEvidence({
    title: `สรุปวิเคราะห์_${restaurantName}`,
    evidence: summaryText // ส่งเป็น text ที่จัด format แล้ว
  });
}
