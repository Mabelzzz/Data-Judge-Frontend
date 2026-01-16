import { motion } from "framer-motion";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { TopicSentiment, TOPICS } from "@/data/reviews/reviews-data";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface TopicSentimentTableProps {
  data: TopicSentiment[];
  title?: string;
  className?: string;
}

export function TopicSentimentTable({ data, title = "ตารางความพึงพอใจแยกหัวข้อ", className }: TopicSentimentTableProps) {
  // Calculate max values for bar widths
  const maxTotal = Math.max(...data.map(d => d.frequency));

  const getTrendIcon = (topic: TopicSentiment) => {
    const positiveRatio = topic.positive / topic.frequency;
    if (positiveRatio > 0.6) return <TrendingUp className="w-4 h-4 text-positive" />;
    if (positiveRatio < 0.4) return <TrendingDown className="w-4 h-4 text-destructive" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };


  return (
    <GlassCard className={className} hover={false}>
      <div className="p-6">
        <h3 className="text-lg font-semibold mb-6">{title}</h3>

        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border/50">
                <TableHead className="text-muted-foreground">หัวข้อ</TableHead>
                <TableHead className="text-center text-positive">พึงพอใจ</TableHead>
                <TableHead className="text-center text-neutral">เฉยๆ</TableHead>
                <TableHead className="text-center text-destructive">ไม่พอใจ</TableHead>
                <TableHead className="text-center text-muted-foreground">รวม</TableHead>
                <TableHead className="text-center text-muted-foreground">สัดส่วน</TableHead>
                <TableHead className="text-center text-muted-foreground">แนวโน้ม</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {data.map((topic, index) => {
                const topicInfo = TOPICS.find(t => t.id === topic.topicId);
                const posPercent = (topic.positive / topic.frequency) * 100;
                const neuPercent = (topic.neutral / topic.frequency) * 100;
                const negPercent = (topic.negative / topic.frequency) * 100;
                const TopicIcon = topicInfo?.icon;

                return (
                  <motion.tr
                    key={topic.topicId}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-border/30 hover:bg-card/30"
                  >
                    <TableCell className="font-medium">
                      <div className="flex items-center gap-2">
                        {/* <span>{topicInfo?.icon}</span> */}
                        {TopicIcon ? (
                          <TopicIcon className="w-4 h-4 text-muted-foreground/90" />
                        ) : (
                          <span className="w-4 h-4 inline-block" />
                        )}
                        <span>{topic.topicNameTh}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="px-2 py-1 rounded bg-positive/10 text-positive text-sm">
                        {topic.positive}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="px-2 py-1 rounded bg-neutral/10 text-neutral text-sm">
                        {topic.neutral}
                      </span>
                    </TableCell>
                    <TableCell className="text-center">
                      <span className="px-2 py-1 rounded bg-destructive/10 text-destructive text-sm">
                        {topic.negative}
                      </span>
                    </TableCell>
                    <TableCell className="text-center font-medium">
                      {topic.frequency}
                    </TableCell>
                    <TableCell>
                      <div className="w-full h-3 bg-muted/30 rounded-full overflow-hidden flex">
                        <div
                          className="h-full bg-positive"
                          style={{ width: `${posPercent}%` }}
                        />
                        <div
                          className="h-full bg-neutral"
                          style={{ width: `${neuPercent}%` }}
                        />
                        <div
                          className="h-full bg-destructive"
                          style={{ width: `${negPercent}%` }}
                        />
                      </div>
                    </TableCell>
                    <TableCell className="text-center flex items-center justify-center">
                      {getTrendIcon(topic)}
                    </TableCell>
                  </motion.tr>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </GlassCard>
  );
}
