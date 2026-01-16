import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { TOPICS } from "@/data/reviews/reviews-data";

interface TopicBadgeProps {
  topicId: string;
  showIcon?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-1.5 text-base',
};

const iconSizeClasses = {
  sm: "w-3.5 h-3.5",
  md: "w-4 h-4",
  lg: "w-5 h-5",
};

export function TopicBadge({
  topicId,
  showIcon = true,
  size = 'md',
  className
}: TopicBadgeProps) {
  const topic = TOPICS.find(t => t.id === topicId);

  if (!topic) return null;
  const Icon = topic.icon;
  return (
    <motion.span
      className={cn(
        "topic-badge inline-flex items-center gap-1.5 rounded-full font-medium",
        sizeClasses[size],
        className
      )}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      {showIcon && Icon ? (
        <Icon className={cn(iconSizeClasses[size], "shrink-0")} />
      ) : null}
      <span>{topic.nameTh}</span>
    </motion.span>
  );
}
