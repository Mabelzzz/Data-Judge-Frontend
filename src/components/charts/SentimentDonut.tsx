import { motion } from "framer-motion";
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from "recharts";
import { GlassCard } from "@/components/common/GlassCard";
import { R } from "node_modules/framer-motion/dist/types.d-a9pt5qxk";

interface SentimentDonutProps {
  data: {
    positive: number;
    negative: number;
    neutral: number;
  };
  title?: React.ReactNode;
  showLegend?: boolean;
  className?: string;
}

const COLORS = {
  positive: 'hsl(145, 80%, 45%)',
  negative: 'hsl(0, 85%, 55%)',
  neutral: 'hsl(45, 90%, 55%)',
};

const LABELS = {
  positive: 'พึงพอใจ',
  negative: 'ไม่พอใจ',
  neutral: 'เฉยๆ',
};

export function SentimentDonut({ data, title = "ภาพรวมความพึงพอใจ", showLegend = true, className }: SentimentDonutProps) {
  const chartData = [
    { name: 'positive', label: LABELS.positive, value: data.positive, color: COLORS.positive },
    { name: 'negative', label: LABELS.negative, value: data.negative, color: COLORS.negative },
    { name: 'neutral', label: LABELS.neutral, value: data.neutral, color: COLORS.neutral },
  ].filter(d => d.value > 0);

  const total = data.positive + data.negative + data.neutral;
  const positivePercent = Math.round((data.positive / total) * 100);

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const item = payload[0].payload;
      return (
        <div className="glass-card px-3 py-2 text-sm">
          <p className="font-medium">{item.label}</p>
          <p className="text-muted-foreground">
            {item.value} รีวิว ({Math.round((item.value / total) * 100)}%)
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <GlassCard className={className} hover={false}>
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>

        <div className="h-64 relative">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={3}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={entry.color}
                    className="transition-all duration-300 hover:opacity-80"
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>

          {/* Center label */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <div className="text-3xl font-bold text-foreground">{positivePercent}%</div>
              <div className="text-xs text-muted-foreground">พึงพอใจ</div>
            </motion.div>
          </div>
        </div>

        {showLegend && (
          <div className="flex justify-center gap-6 mt-4">
            {chartData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-muted-foreground">
                  {item.label} ({item.value})
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </GlassCard>
  );
}
