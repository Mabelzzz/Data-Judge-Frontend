import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { askChat } from "@/lib/insight/insightsClient";

const SUGGESTED = [
  "ควรแก้ปัญหาอะไรก่อน 3 อันดับแรก? (อ้างอิงจากข้อมูลที่ระบบ ingest ไว้)",
  "ลูกค้าบ่นเรื่องไหนบ่อยและกระทบมากที่สุด?",
  "มี quick wins อะไรที่ทำได้ภายใน 7 วัน?",
  "ควรสื่อสารจุดแข็งของร้านกับลูกค้ายังไงดี?",
];

export function AiChatBox({
  evidence,
  className,
}: {
  evidence: any;
  className?: string;
}) {
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState<string>("");

  async function run(question: string) {
    if (!evidence || loading) return;

    setLoading(true);
    setAnswer("");

    try {
      // เรียกใช้ askChat ที่เชื่อมกับ POST /chat ของ Backend
      // เพิ่ม top_k เป็น 8-10 เพื่อให้ AI เห็นบริบทที่กว้างขึ้นสำหรับคำถามเชิงกลยุทธ์
      const res = await askChat(question, 10);

      if (res.answer) {
        setAnswer(res.answer);
      } else {
        setAnswer("ขออภัยค่ะ AI ไม่สามารถสรุปคำตอบได้ในขณะนี้");
      }
    } catch (e: any) {
      // Error Handling ที่ละเอียดขึ้น
      setAnswer(`เกิดข้อผิดพลาด: ${e.message || "ไม่สามารถติดต่อ Server ได้"}`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <GlassCard className={cn("p-6", className)} hover={false}>
      <div className="flex items-center gap-3 mb-4">
        <div className="p-2 rounded-xl bg-primary/15">
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <div>
          <div className="font-semibold">ถาม AI (แบบคุมคุณภาพ)</div>
          <div className="text-sm text-muted-foreground">
            ตอบจากข้อมูลที่ ingest เข้า RAG เท่านั้น
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {SUGGESTED.map((q) => (
          <Button
            key={q}
            variant="outline"
            size="sm"
            disabled={loading || !evidence}
            onClick={() => run(q)}
            className="rounded-full"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            {q}
          </Button>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-[64px] text-sm text-foreground/90 whitespace-pre-wrap"
      >
        {!evidence
          ? "ยังไม่มี evidence (กำลังโหลดข้อมูลร้าน/วิเคราะห์)"
          : loading
          ? "AI กำลังตอบจาก RAG..."
          : answer || "กดปุ่มคำถามด้านบนเพื่อรับคำตอบ"}
      </motion.div>
    </GlassCard>
  );
}
