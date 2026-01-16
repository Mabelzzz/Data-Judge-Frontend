import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  BarChart3,
  MessageSquare,
  Target,
  TrendingUp,
  Download,
  RefreshCw,
  PieChart,
  BarChartHorizontal,
  Table2,
  Bot,
  MessagesSquare,
  Search,
  ChevronDown,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageShell } from "@/components/common/PageShell";
import { GlassCard } from "@/components/common/GlassCard";
import { StatCard } from "@/components/common/StatCard";
import { SectionHeader } from "@/components/common/SectionHeader";
import { Header } from "@/components/layout/Header";
import { SentimentDonut } from "@/components/charts/SentimentDonut";
import { TopicBarChart } from "@/components/charts/TopicBarChart";
import { PriorityColumns } from "@/components/dashboard/PriorityColumns";
import { InsightSummaryCard } from "@/components/dashboard/InsightSummaryCard";
import { AiChatBox } from "@/components/dashboard/AiChatBox";
import { ReviewsExplorer } from "@/components/dashboard/ReviewsExplorer";
import { TopicSentimentTable } from "@/components/dashboard/TopicSentimentTable";
import {
  mockRestaurants,
  mockReviews,
  generateMockAnalysis,
  TopicSentiment,
} from "@/data/reviews/reviews-data";
import { useToast } from "@/hooks/use-toast";

import { buildEvidence } from "@/lib/insight/evidence";
import { ingestEvidence, askChat } from "@/lib/insight/insightsClient";
import { useEffect, useMemo, useState } from "react";

const SUMMARY_QUESTION = `
สรุปผลวิเคราะห์ร้านนี้แบบ "ใช้งานได้จริง" และตอบเป็น JSON เท่านั้น:
{
  "overview": "สรุปภาพรวม 3-5 บรรทัด",
  "issues": ["ปัญหาหลัก 3-6 ข้อ แบบสั้น ชัด"],
  "strengths": ["จุดแข็ง 3-6 ข้อ แบบสั้น ชัด"]
}
ห้ามใส่ข้อความนอก JSON
`.trim();

function tryParseJsonAnswer(text: string) {
  // พยายาม parse ตรง ๆ ก่อน
  try {
    return JSON.parse(text);
  } catch {}

  // เผื่อโมเดลใส่ข้อความอื่น ๆ ครอบมา → ดึงช่วง {...}
  const m = text.match(/\{[\s\S]*\}/);
  if (m) {
    try {
      return JSON.parse(m[0]);
    } catch {}
  }
  return null;
}

export default function Dashboard() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();

  // ✅ FIX LOOP: memoize restaurant + reviews (เดิมคำนวณทุก render)
  const restaurant = useMemo(() => {
    return mockRestaurants.find((r) => r.id === id);
  }, [id]);

  const reviews = useMemo(() => {
    return mockReviews.filter((r) => r.restaurantId === id);
  }, [id]);

  // Generate mock analysis
  const analysis = useMemo(() => {
    if (!id) return null;
    return generateMockAnalysis(id);
  }, [id]);

  const [aiSummary, setAiSummary] = useState<any>(null);
  const [aiLoading, setAiLoading] = useState(false);

  const evidence = useMemo(() => {
    if (!restaurant || !analysis) return null;
    return buildEvidence({ restaurant, analysis, reviews });
  }, [restaurant, analysis, reviews]);

  const handleRefresh = () => {
    toast({ title: "กำลังวิเคราะห์ใหม่", description: "กรุณารอสักครู่..." });
    // ลบ Cache เพื่อให้ useEffect รันการ Ingest และ Summary ใหม่
    localStorage.removeItem(`ai_summary_${restaurant.id}`);
    localStorage.removeItem(`rag_ingested_${restaurant.id}`);
    setAiSummary(null);
  };

  // ✅ รวมตรรกะ Ingest ข้อมูลเข้า RAG และดึง AI Summary มาไว้ในที่เดียว
  useEffect(() => {
    let cancelled = false;

    async function run() {
      // ตรวจสอบความพร้อมของข้อมูล
      if (!restaurant || !analysis || !evidence) return;

      const ingestKey = `rag_ingested_${restaurant.id}`;
      const cacheKey = `ai_summary_${restaurant.id}`;

      // 1. ตรวจสอบ Cache: ถ้ามีสรุปเดิมอยู่แล้วให้ดึงมาใช้เลย ไม่ต้องยิง API ใหม่
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        try {
          setAiSummary(JSON.parse(cached));
          // ถึงจะมี cache summary แต่เราควรเช็คเรื่องการ ingest ข้อมูลพื้นฐานด้วย
          if (localStorage.getItem(ingestKey)) return;
        } catch {}
      }

      setAiLoading(true);
      try {
        // 2. ขั้นตอน Ingest: ส่งข้อมูลหลักฐาน (Evidence) เข้าไปเก็บใน Qdrant (ทำครั้งเดียวต่อร้าน)
        const ingested = localStorage.getItem(ingestKey);
        if (!ingested) {
          console.log("🚀 Ingesting evidence to RAG...");
          // คุณสามารถเลือกได้ว่าจะส่ง evidence (JSON) หรือ summaryText (Text)
          // แนะนำให้ใช้ฟังก์ชันที่คุณเตรียมไว้ เช่น ingestAnalysisEvidence(restaurant.name, analysis)
          await ingestEvidence({ title: restaurant.name, evidence });
          localStorage.setItem(ingestKey, "true");
        }

        // 3. ขั้นตอน Generate Summary: ถาม AI ให้สรุปผลจากข้อมูลที่เพิ่ง Ingest ไป
        console.log("🧠 Requesting AI Summary via RAG...");
        const res = await askChat(SUMMARY_QUESTION, 10);

        if (cancelled) return;

        // 4. จัดการผลลัพธ์: Parse JSON จาก AI
        const parsed = tryParseJsonAnswer(res.answer || "");
        const safeSummary = parsed && typeof parsed === "object"
          ? {
              overview: String(parsed.overview ?? res.answer ?? ""),
              issues: Array.isArray(parsed.issues) ? parsed.issues.map(String) : [],
              strengths: Array.isArray(parsed.strengths) ? parsed.strengths.map(String) : [],
              meta: {
                restaurantName: restaurant.name,
                total: analysis.totalReviews,
              },
            }
          : {
              overview: res.answer || "ไม่สามารถสรุปข้อมูลได้",
              issues: [],
              strengths: [],
              meta: { restaurantName: restaurant.name, total: analysis.totalReviews },
            };

        // 5. บันทึกลง State และ Cache
        setAiSummary(safeSummary);
        localStorage.setItem(cacheKey, JSON.stringify(safeSummary));

      } catch (e: any) {
        console.error("❌ RAG/Summary Error:", e);
        if (cancelled) return;
        setAiSummary(null);
      } finally {
        if (!cancelled) setAiLoading(false);
      }
    }

    run();

    return () => {
      cancelled = true;
    };
  }, [restaurant?.id, analysis?.totalReviews, evidence]); // รันใหม่เมื่อเปลี่ยนร้าน หรือข้อมูลเปลี่ยน

  if (!restaurant || !analysis) {
    return (
      <PageShell backgroundVariant="dashboard">
        <Header />
        <div className="container mx-auto px-4 pt-32 pb-16 text-center">
          <h1 className="text-2xl font-bold mb-4">ไม่พบร้านอาหาร</h1>
          <Link to="/restaurants">
            <Button>กลับไปเลือกร้าน</Button>
          </Link>
        </div>
      </PageShell>
    );
  }

  const totalReviews = analysis.totalReviews;
  const positivePercent = Math.round(
    (analysis.sentimentSummary.positive / Math.max(1, totalReviews)) * 100
  );
  const negativePercent = Math.round(
    (analysis.sentimentSummary.negative / Math.max(1, totalReviews)) * 100
  );

  const priorityScore = analysis?.priority
  ? [...analysis.priority.immediate, ...analysis.priority.watchlist, ...analysis.priority.strengths]
      .reduce((acc, p) => acc + (p.priorityScore ?? 0), 0)
  : 0;

  const handleTopicClick = (topic: TopicSentiment) => {
    toast({
      title: topic.topicNameTh,
      description: `มี ${topic.frequency} รีวิวเกี่ยวกับหัวข้อนี้ (${topic.negative} ไม่พอใจ)`,
    });
  };

  const handleExport = () => {
    toast({
      title: "กำลังส่งออกรายงาน",
      description: "รายงานจะถูกดาวน์โหลดในไม่กี่วินาที",
    });
  };

  return (
    <PageShell backgroundVariant="dashboard">
      <Header />

      <div className="container mx-auto px-4 pt-32 pb-16">
        {/* Header */}
        <motion.div
          className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center gap-4">
            <Link to="/restaurants">
              <Button variant="ghost" size="icon" className="rounded-full">
                <ArrowLeft className="w-5 h-5" />
              </Button>
            </Link>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-foreground">
                {restaurant.name}
              </h1>
              <p className="text-muted-foreground">
                {restaurant.location} • {restaurant.cuisine}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="outline" onClick={handleRefresh} className="gap-2">
              <RefreshCw className="w-4 h-4" />
              วิเคราะห์ใหม่
            </Button>
            <Button
              onClick={handleExport}
              className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90"
            >
              <Download className="w-4 h-4" />
              ส่งออกรายงาน
            </Button>
          </div>
        </motion.div>

        {/* KPI Row */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <StatCard
            title="รีวิวทั้งหมด"
            value={totalReviews}
            subtitle="รายการที่วิเคราะห์"
            icon={MessageSquare}
          />
          <StatCard
            title="ความพึงพอใจ"
            value={`${positivePercent}%`}
            subtitle="ลูกค้าพอใจ"
            icon={TrendingUp}
            variant="positive"
            trend={{ value: 5, label: "จากสัปดาห์ก่อน" }}
          />
          <StatCard
            title="ไม่พึงพอใจ"
            value={`${negativePercent}%`}
            subtitle="ต้องปรับปรุง"
            icon={Target}
            variant="negative"
            trend={{ value: -3, label: "จากสัปดาห์ก่อน" }}
          />
          <StatCard
            title="คะแนนความเร่งด่วน"
            value={Math.round(priorityScore)}
            subtitle="ยิ่งสูงยิ่งต้องแก้ไข"
            icon={BarChart3}
          />
        </motion.div>

        {/* Priority */}
        <PriorityColumns
          priority={analysis.priority}
          onTopicClick={handleTopicClick}
          className="mb-12"
        />

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
          <SentimentDonut
            data={analysis.sentimentSummary}
            title={
              <span className="inline-flex items-center gap-2">
                <PieChart className="w-5 h-5" />
                ภาพรวมความพึงพอใจ
              </span>
            }
          />

          <TopicBarChart
            data={analysis.topicSentiments}
            title={
              <span className="inline-flex items-center gap-2">
                <BarChartHorizontal className="w-5 h-5" />
                ความพึงพอใจแยกหัวข้อ
              </span>
            }
          />
        </div>

        {/* Topic Sentiment Table */}
        <SectionHeader
          title={
            <span className="inline-flex items-center gap-2">
              <Table2 className="w-5 h-5" />
              ตารางสรุปหัวข้อ
            </span>
          }
          subtitle="แสดงจำนวนรีวิวแยกตามหัวข้อและความพึงพอใจ"
        />
        <TopicSentimentTable data={analysis.topicSentiments} className="mb-12" />

        {/* AI Insights */}
        <SectionHeader
          title={
            <span className="inline-flex items-center gap-2">
              <Bot className="w-5 h-5" />
              สรุปเชิงลึกจาก AI
            </span>
          }
          subtitle="ข้อแนะนำและแนวทางปรับปรุงจากการวิเคราะห์"
        />

        {aiSummary ? (
          <>
            <InsightSummaryCard
              overview={aiSummary.overview}
              issues={aiSummary.issues}
              strengths={aiSummary.strengths}
              meta={{
                restaurantName: restaurant.name,
                totalReviews: totalReviews,
                positivePercent,
                score: restaurant.score,
              }}
            />
            <AiChatBox evidence={evidence} className="mt-4 mb-6" />
          </>
        ) : (
          <GlassCard className="p-6" hover={false}>
            <div className="text-sm text-muted-foreground">
              {aiLoading
                ? "AI กำลังสรุปผลจาก RAG..."
                : "ยังไม่มีสรุปจาก AI (ตรวจสอบ backend / token / tunnel)"}
            </div>

            <AiChatBox evidence={evidence} className="mt-4" />
          </GlassCard>
        )}

        {/* Reviews Explorer */}
        <SectionHeader
          title={
            <span className="inline-flex items-center gap-2 mt-8">
              <MessagesSquare className="w-5 h-5" />
              สำรวจรีวิว
            </span>
          }
          subtitle="ค้นหาและกรองรีวิวตามความต้องการ"
        />
        <ReviewsExplorer reviews={reviews} className="mb-12" />

        {/* Explainability */}
        <GlassCard className="p-6" hover={false}>
          <details className="group">
            <summary className="flex items-center justify-between cursor-pointer list-none">
              <div className="flex items-center gap-3">
                <Search className="w-5 h-5 text-muted-foreground" />
                <div>
                  <h3 className="font-semibold text-foreground">ทำไมระบบสรุปแบบนี้?</h3>
                  <p className="text-sm text-muted-foreground">
                    อธิบายวิธีการคำนวณและวิเคราะห์
                  </p>
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-muted-foreground group-open:rotate-180 transition-transform" />
            </summary>
            <motion.div
              className="mt-4 pt-4 border-t border-border/30 space-y-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div>
                <h4 className="font-medium mb-2">การคำนวณ Priority Score</h4>
                <p className="text-sm text-muted-foreground">
                  Priority Score = ความถี่ของหัวข้อ × (จำนวนรีวิวเชิงลบ × 1.0 + จำนวนรีวิวเชิงบวก × 0.2)
                </p>
              </div>
            </motion.div>
          </details>
        </GlassCard>
      </div>
    </PageShell>
  );
}
