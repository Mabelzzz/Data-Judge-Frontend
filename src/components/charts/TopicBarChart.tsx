import { motion } from "framer-motion";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, Legend } from "recharts";
import { GlassCard } from "@/components/common/GlassCard";
import { TopicSentiment } from "@/data/reviews/reviews-data";
import { R } from "node_modules/framer-motion/dist/types.d-a9pt5qxk";

interface TopicBarChartProps {
  data: TopicSentiment[];
  title?: React.ReactNode;
  className?: string;
}

const COLORS = {
  positive: 'hsl(145, 80%, 45%)',
  negative: 'hsl(0, 85%, 55%)',
  neutral: 'hsl(45, 90%, 55%)',
};

export function TopicBarChart({ data, title = "ความพึงพอใจแยกตามหัวข้อ", className }: TopicBarChartProps) {
  const chartData = data.map(topic => ({
    name: topic.topicNameTh,
    positive: topic.positive,
    negative: topic.negative,
    neutral: topic.neutral,
  }));

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const total = payload.reduce((sum: number, p: any) => sum + p.value, 0);
      return (
        <div className="glass-card px-4 py-3 text-sm">
          <p className="font-medium mb-2">{label}</p>
          {payload.map((entry: any) => (
            <p key={entry.name} className="flex justify-between gap-4" style={{ color: entry.color }}>
              <span>{entry.name === 'positive' ? 'พึงพอใจ' : entry.name === 'negative' ? 'ไม่พอใจ' : 'เฉยๆ'}</span>
              <span>{entry.value} ({Math.round((entry.value / total) * 100)}%)</span>
            </p>
          ))}
        </div>
      );
    }
    return null;
  };

  return (
    <GlassCard className={className} hover={false}>
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-6">{title}</h3>

        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={chartData}
              layout="vertical"
              margin={{ top: 0, right: 30, left: 60, bottom: 0 }}
            >
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <YAxis
                type="category"
                dataKey="name"
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
                width={80}
              />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'hsl(var(--muted) / 0.3)' }} />
              <Bar dataKey="positive" stackId="a" fill={COLORS.positive} radius={[0, 0, 0, 0]} />
              <Bar dataKey="neutral" stackId="a" fill={COLORS.neutral} radius={[0, 0, 0, 0]} />
              <Bar dataKey="negative" stackId="a" fill={COLORS.negative} radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: COLORS.positive }} />
            <span className="text-sm text-muted-foreground">พึงพอใจ</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: COLORS.neutral }} />
            <span className="text-sm text-muted-foreground">เฉยๆ</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded" style={{ backgroundColor: COLORS.negative }} />
            <span className="text-sm text-muted-foreground">ไม่พอใจ</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
