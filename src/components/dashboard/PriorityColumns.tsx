import { motion } from "framer-motion";
import { AlertTriangle, Eye, ThumbsUp, ChevronRight } from "lucide-react";
import { GlassCard } from "@/components/common/GlassCard";
import { TopicSentiment, TOPICS } from "@/data/reviews/reviews-data";
import { cn } from "@/lib/utils";

interface PriorityColumnsProps {
  priority: {
    immediate: TopicSentiment[];
    watchlist: TopicSentiment[];
    strengths: TopicSentiment[];
  };
  onTopicClick?: (topic: TopicSentiment) => void;
  className?: string;
}

const columnConfig = {
  immediate: {
    title: 'ต้องแก้ทันที',
    subtitle: 'ปัญหาที่กระทบลูกค้ามาก',
    icon: AlertTriangle,
    variant: 'priority-immediate' as const,
    badgeClass: 'bg-destructive/20 text-destructive',
    iconColor: 'text-destructive',
  },
  watchlist: {
    title: 'เฝ้าระวัง',
    subtitle: 'ควรติดตามใกล้ชิด',
    icon: Eye,
    variant: 'priority-watchlist' as const,
    badgeClass: 'bg-neutral/20 text-neutral',
    iconColor: 'text-neutral',
  },
  strengths: {
    title: 'จุดแข็ง',
    subtitle: 'สิ่งที่ลูกค้าชื่นชอบ',
    icon: ThumbsUp,
    variant: 'priority-strength' as const,
    badgeClass: 'bg-positive/20 text-positive',
    iconColor: 'text-positive',
  },
};

interface TopicItemProps {
  topic: TopicSentiment;
  bucket: 'immediate' | 'watchlist' | 'strengths';
  onClick?: () => void;
  index: number;
}

const topicIconClass = "w-5 h-5 text-muted-foreground/90";

function TopicItem({ topic, bucket, onClick, index }: TopicItemProps) {
  const config = columnConfig[bucket];
  const topicInfo = TOPICS.find(t => t.id === topic.topicId);
  const negativePercent = Math.round(topic.negativeImpact * 100);
  const positivePercent = Math.round((topic.positive / topic.frequency) * 100);
  const TopicIcon = topicInfo?.icon;

  return (
    <motion.div
      className={cn(
        "p-4 rounded-xl cursor-pointer transition-all",
        "bg-card/30 hover:bg-card/50 border border-border/50",
        "hover:border-primary/30"
      )}
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: index * 0.1 }}
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-2">
          {TopicIcon ? (
            <TopicIcon className={topicIconClass} />
          ) : (
            <span className="w-5 h-5 inline-block" />
          )}
          <span className="font-medium text-foreground">{topic.topicNameTh}</span>
        </div>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </div>

      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">รีวิวทั้งหมด</span>
          <span className="font-medium">{topic.frequency}</span>
        </div>

        {bucket === 'strengths' ? (
          <div className="flex items-center justify-between text-sm">
            <span className="text-positive">พอใจ</span>
            <span className="font-medium text-positive">{positivePercent}%</span>
          </div>
        ) : (
          <div className="flex items-center justify-between text-sm">
            <span className="text-destructive">ไม่พอใจ</span>
            <span className="font-medium text-destructive">{negativePercent}%</span>
          </div>
        )}

        {topic.keywords.length > 0 && (
          <div className="flex flex-wrap gap-1 mt-2">
            {topic.keywords.slice(0, 3).map((keyword, i) => (
              <span
                key={i}
                className="px-2 py-0.5 text-xs rounded-full bg-muted/50 text-muted-foreground"
              >
                {keyword}
              </span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export function PriorityColumns({ priority, onTopicClick, className }: PriorityColumnsProps) {
  const columns = [
    { key: 'immediate' as const, items: priority.immediate },
    { key: 'watchlist' as const, items: priority.watchlist },
    { key: 'strengths' as const, items: priority.strengths },
  ];

  return (
    <div className={cn("grid grid-cols-1 lg:grid-cols-3 gap-6", className)}>
      {columns.map((column, columnIndex) => {
        const config = columnConfig[column.key];
        const Icon = config.icon;

        return (
          <motion.div
            key={column.key}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: columnIndex * 0.15 }}
          >
            <GlassCard
              variant={config.variant}
              hover={false}
              className="h-full"
            >
              <div className="p-6">
                <div className="flex items-center gap-3 mb-2">
                  <div className={cn("p-2 rounded-lg bg-card/50", config.iconColor)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">{config.title}</h3>
                    <p className="text-xs text-muted-foreground">{config.subtitle}</p>
                  </div>
                </div>

                <div className={cn("inline-flex px-2 py-1 rounded-full text-xs font-medium mb-4", config.badgeClass)}>
                  {column.items.length} หัวข้อ
                </div>

                <div className="space-y-3">
                  {column.items.length > 0 ? (
                    column.items.map((topic, index) => (
                      <TopicItem
                        key={topic.topicId}
                        topic={topic}
                        bucket={column.key}
                        onClick={() => onTopicClick?.(topic)}
                        index={index}
                      />
                    ))
                  ) : (
                    <div className="text-center py-8 text-muted-foreground text-sm">
                      ไม่มีหัวข้อในหมวดนี้
                    </div>
                  )}
                </div>
              </div>
            </GlassCard>
          </motion.div>
        );
      })}
    </div>
  );
}
