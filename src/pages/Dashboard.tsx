import { useMemo } from "react";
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
  Sparkles,
  PieChart,
  BarChartHorizontal,
  Table2,
  TrendingUpDown,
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
import { TrendLineChart } from "@/components/charts/TrendLineChart";
import { PriorityColumns } from "@/components/dashboard/PriorityColumns";
import { InsightCard } from "@/components/dashboard/InsightCard";
import { ReviewsExplorer } from "@/components/dashboard/ReviewsExplorer";
import { TopicSentimentTable } from "@/components/dashboard/TopicSentimentTable";
import {
  mockRestaurants,
  mockReviews,
  generateMockAnalysis,
  TopicSentiment
} from "@/lib/mockData";
import { useToast } from "@/hooks/use-toast";

export default function Dashboard() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();

  const restaurant = mockRestaurants.find(r => r.id === id);
  const reviews = mockReviews.filter(r => r.restaurantId === id);

  // Generate mock analysis
  const analysis = useMemo(() => {
    if (!id) return null;
    return generateMockAnalysis(id);
  }, [id]);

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

  const handleRefresh = () => {
    toast({
      title: "กำลังวิเคราะห์ใหม่",
      description: "กรุณารอสักครู่...",
    });
  };

  // Calculate KPIs
  const totalReviews = analysis.totalReviews;
  const positivePercent = Math.round((analysis.sentimentSummary.positive / totalReviews) * 100);
  const negativePercent = Math.round((analysis.sentimentSummary.negative / totalReviews) * 100);
  const priorityScore = analysis.priority.immediate.reduce((sum, t) => sum + t.priorityScore, 0);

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
            <Button onClick={handleExport} className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90">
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

        {/* Priority Matrix */}
        <SectionHeader
          title={
            <span className="inline-flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Priority Matrix
            </span>
          }
          subtitle="จัดลำดับความสำคัญของปัญหาที่ลูกค้าพูดถึง"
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

        <TopicSentimentTable
          data={analysis.topicSentiments}
          className="mb-12"
        />

        {/* Trend Chart */}
        <TrendLineChart
          title={
            <span className="inline-flex items-center gap-2">
              <TrendingUpDown className="w-5 h-5" />
              แนวโน้มรีวิว 7 วันล่าสุด"
            </span>
          }
        />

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

        <InsightCard
          insights={analysis.insights}
          className="mb-12"
        />

        {/* Reviews Explorer */}
        <SectionHeader
          title={
            <span className="inline-flex items-center gap-2">
              <MessagesSquare className="w-5 h-5" />
              สำรวจรีวิว
            </span>
          }
          subtitle="ค้นหาและกรองรีวิวตามความต้องการ"
        />

        <ReviewsExplorer
          reviews={reviews}
          className="mb-12"
        />

        {/* Explainability */}
        <GlassCard className="p-6" hover={false}>
          <details className="group">
            <summary className="flex items-center justify-between cursor-pointer list-none">
              <div className="flex items-center gap-3">
                <Search className="w-5 h-5 text-muted-foreground" />
                <div>
                  <h3 className="font-semibold text-foreground">ทำไมระบบสรุปแบบนี้?</h3>
                  <p className="text-sm text-muted-foreground">อธิบายวิธีการคำนวณและวิเคราะห์</p>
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
                  Priority Score = ความถี่ของหัวข้อ × (จำนวนรีวิวเชิงลบ × 1.5)
                  <br />
                  หัวข้อที่มีคะแนนสูงหมายถึงมีลูกค้าพูดถึงบ่อยและส่วนใหญ่ไม่พอใจ
                </p>
              </div>
              <div>
                <h4 className="font-medium mb-2">การแบ่งกลุ่มปัญหา</h4>
                <p className="text-sm text-muted-foreground">
                  • ต้องแก้ทันที: มากกว่า 40% ของรีวิวในหัวข้อนั้นเป็นเชิงลบ
                  <br />
                  • เฝ้าระวัง: 20-40% เป็นเชิงลบ
                  <br />
                  • จุดแข็ง: น้อยกว่า 20% เป็นเชิงลบ
                </p>
              </div>
            </motion.div>
          </details>
        </GlassCard>
      </div>
    </PageShell>
  );
}
