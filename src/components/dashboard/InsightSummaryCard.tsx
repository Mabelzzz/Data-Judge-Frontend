import { motion } from "framer-motion";
import { Lightbulb, AlertCircle, CheckCircle2, Sparkles } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { cn } from "@/lib/utils";

type Meta = {
  restaurantName?: string;
  totalReviews?: number;
  positivePercent?: number;
  score?: number;
};

type LegacyInsights = {
  executiveSummary: string;
  issues: string[];
  strengths: string[];
};

interface InsightSummaryCardProps {
  // ✅ new API (as used in Dashboard)
  overview?: string;
  issues?: string[];
  strengths?: string[];

  // ✅ legacy API (keep compatible)
  insights?: LegacyInsights;

  meta?: Meta;
  className?: string;
}

export function InsightSummaryCard({
  overview,
  issues,
  strengths,
  insights,
  meta,
  className,
}: InsightSummaryCardProps) {
  const resolvedOverview = insights?.executiveSummary ?? overview ?? "";
  const resolvedIssues = insights?.issues ?? issues ?? [];
  const resolvedStrengths = insights?.strengths ?? strengths ?? [];

  return (
    <GlassCard className={cn("overflow-hidden", className)} hover={false}>
      <div className="relative p-6 pb-4 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-accent/10 to-secondary/20" />
        <div className="relative flex items-center gap-3">
          <motion.div
            className="p-3 rounded-xl bg-primary/20"
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Sparkles className="w-6 h-6 text-primary" />
          </motion.div>

          <div>
            <h3 className="text-xl font-bold text-foreground">สรุปผลวิเคราะห์</h3>
            <p className="text-sm text-muted-foreground">ข้อมูลเชิงลึกจาก AI</p>

            {meta && (
              <div className="mt-2 flex flex-wrap gap-2">
                {meta.restaurantName && (
                  <span className="text-xs px-2 py-1 rounded-full bg-card/40 text-foreground/80 border border-border/40">
                    {meta.restaurantName}
                  </span>
                )}
                {typeof meta.totalReviews === "number" && (
                  <span className="text-xs px-2 py-1 rounded-full bg-card/40 text-foreground/80 border border-border/40">
                    {meta.totalReviews} รีวิว
                  </span>
                )}
                {typeof meta.positivePercent === "number" && (
                  <span className="text-xs px-2 py-1 rounded-full bg-card/40 text-foreground/80 border border-border/40">
                    {meta.positivePercent}% พอใจ
                  </span>
                )}
                {typeof meta.score === "number" && (
                  <span className="text-xs px-2 py-1 rounded-full bg-card/40 text-foreground/80 border border-border/40">
                    Score {meta.score.toFixed(2)}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="p-6 pt-2 space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-5 h-5 text-secondary" />
            <span className="font-medium text-foreground">ภาพรวม</span>
          </div>
          <p className="text-foreground/90 leading-relaxed pl-7">{resolvedOverview}</p>
        </motion.div>

        {resolvedIssues.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <div className="flex items-center gap-2 mb-3">
              <AlertCircle className="w-5 h-5 text-destructive" />
              <span className="font-medium text-foreground">สิ่งที่ต้องปรับปรุง</span>
            </div>
            <ul className="space-y-2 pl-7">
              {resolvedIssues.map((issue, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-2 text-foreground/90"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + index * 0.06 }}
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-destructive/60 flex-shrink-0" />
                  <span>{issue}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}

        {resolvedStrengths.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle2 className="w-5 h-5 text-positive" />
              <span className="font-medium text-foreground">จุดแข็งที่ควรรักษา</span>
            </div>
            <ul className="space-y-2 pl-7">
              {resolvedStrengths.map((strength, index) => (
                <motion.li
                  key={index}
                  className="flex items-start gap-2 text-foreground/90"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + index * 0.06 }}
                >
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-positive/60 flex-shrink-0" />
                  <span>{strength}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </GlassCard>
  );
}
