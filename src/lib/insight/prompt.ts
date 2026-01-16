import type { Evidence } from "./evidence";

export function buildInsightsPrompt(evidence: Evidence) {
  return `
คุณคือผู้ช่วยวิเคราะห์เสียงลูกค้าสำหรับผู้ประกอบการร้านอาหารไทย

เป้าหมาย: สร้าง “สรุปเชิงลึกจาก AI” ที่ actionable และเข้าใจง่าย
ใช้ข้อมูล “หลักฐาน” ที่ให้มาเท่านั้น ห้ามแต่งข้อมูลเพิ่ม

ข้อกำหนด:
- ภาษาไทย
- executiveSummary: 1–2 ประโยค กระชับ
- issues: 3–7 ข้อ เรียงจากเร่งด่วนที่สุด -> น้อยที่สุด (ให้เป็นคำแนะนำเชิงปฏิบัติ)
- strengths: 2–5 ข้อ เรียงจากเด่นที่สุด -> รองลงมา (ให้เป็นคำแนะนำเชิงกลยุทธ์/จุดขาย)
- ห้ามใช้คำว่า “โมเดล”, “embedding”, “LLM”, “NLP”
- ตอบเป็น JSON เท่านั้น (ไม่มี markdown)

รูปแบบ:
{
  "executiveSummary": "…",
  "issues": ["…","…"],
  "strengths": ["…","…"]
}

หลักฐาน:
${JSON.stringify(evidence, null, 2)}
`.trim();
}
