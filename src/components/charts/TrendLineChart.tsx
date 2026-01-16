import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { GlassCard } from "@/components/common/GlassCard";
import { trendData } from "@/data/reviews/reviews-data";
import { R } from "node_modules/framer-motion/dist/types.d-a9pt5qxk";

interface TrendLineChartProps {
  title?: React.ReactNode;
  className?: string;
}

const COLORS = {
  positive: 'hsl(145, 80%, 45%)',
  negative: 'hsl(0, 85%, 55%)',
  neutral: 'hsl(45, 90%, 55%)',
};

export function TrendLineChart({ title = "แนวโน้มความคิดเห็น 7 วัน", className }: TrendLineChartProps) {
  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    return `${date.getDate()}/${date.getMonth() + 1}`;
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="glass-card px-4 py-3 text-sm">
          <p className="font-medium mb-2">{formatDate(label)}</p>
          {payload.map((entry: any) => (
            <p key={entry.name} className="flex justify-between gap-4" style={{ color: entry.color }}>
              <span>{entry.name === 'positive' ? 'พึงพอใจ' : entry.name === 'negative' ? 'ไม่พอใจ' : 'เฉยๆ'}</span>
              <span>{entry.value}</span>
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

        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={trendData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
              <XAxis
                dataKey="date"
                tickFormatter={formatDate}
                stroke="hsl(var(--muted-foreground))"
                fontSize={12}
              />
              <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="positive"
                stroke={COLORS.positive}
                strokeWidth={2}
                dot={{ fill: COLORS.positive, strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, strokeWidth: 2, stroke: 'white' }}
              />
              <Line
                type="monotone"
                dataKey="negative"
                stroke={COLORS.negative}
                strokeWidth={2}
                dot={{ fill: COLORS.negative, strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, strokeWidth: 2, stroke: 'white' }}
              />
              <Line
                type="monotone"
                dataKey="neutral"
                stroke={COLORS.neutral}
                strokeWidth={2}
                dot={{ fill: COLORS.neutral, strokeWidth: 0, r: 4 }}
                activeDot={{ r: 6, strokeWidth: 2, stroke: 'white' }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="flex justify-center gap-6 mt-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.positive }} />
            <span className="text-sm text-muted-foreground">พึงพอใจ</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.neutral }} />
            <span className="text-sm text-muted-foreground">เฉยๆ</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS.negative }} />
            <span className="text-sm text-muted-foreground">ไม่พอใจ</span>
          </div>
        </div>
      </div>
    </GlassCard>
  );
}
