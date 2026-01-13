import { cn } from "@/lib/utils";
import { motion } from "framer-motion";

interface SentimentBadgeProps {
  sentiment: 'positive' | 'negative' | 'neutral';
  confidence?: number;
  showLabel?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const sentimentConfig = {
  positive: {
    label: 'พึงพอใจ',
    labelEn: 'Positive',
    className: 'sentiment-positive',
    emoji: '😊',
  },
  negative: {
    label: 'ไม่พอใจ',
    labelEn: 'Negative', 
    className: 'sentiment-negative',
    emoji: '😞',
  },
  neutral: {
    label: 'เฉยๆ',
    labelEn: 'Neutral',
    className: 'sentiment-neutral',
    emoji: '😐',
  },
};

const sizeClasses = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
  lg: 'px-4 py-2 text-base',
};

export function SentimentBadge({ 
  sentiment, 
  confidence, 
  showLabel = true,
  size = 'md' 
}: SentimentBadgeProps) {
  const config = sentimentConfig[sentiment];
  
  return (
    <motion.span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium",
        config.className,
        sizeClasses[size]
      )}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
    >
      <span>{config.emoji}</span>
      {showLabel && <span>{config.label}</span>}
      {confidence !== undefined && (
        <span className="opacity-70">({Math.round(confidence * 100)}%)</span>
      )}
    </motion.span>
  );
}
