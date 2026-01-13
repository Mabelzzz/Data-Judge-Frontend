import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { GlassCard } from "./GlassCard";
import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  trend?: {
    value: number;
    label: string;
  };
  variant?: 'default' | 'positive' | 'negative' | 'neutral';
  className?: string;
}

export function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  variant = 'default',
  className,
}: StatCardProps) {
  const iconColorClass = {
    default: 'text-primary',
    positive: 'text-positive',
    negative: 'text-destructive',
    neutral: 'text-neutral',
  };

  const trendColorClass = trend && trend.value >= 0 ? 'text-positive' : 'text-destructive';

  return (
    <GlassCard className={cn("stat-card", className)}>
      <div className="flex items-start justify-between mb-4">
        <span className="text-sm font-medium text-muted-foreground">{title}</span>
        {Icon && (
          <div className={cn("p-2 rounded-lg bg-card/50", iconColorClass[variant])}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      
      <motion.div
        className="text-3xl font-bold text-foreground mb-1"
        initial={{ opacity: 0, scale: 0.5 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
      >
        {value}
      </motion.div>
      
      {subtitle && (
        <p className="text-sm text-muted-foreground">{subtitle}</p>
      )}
      
      {trend && (
        <div className={cn("flex items-center gap-1 mt-2 text-sm", trendColorClass)}>
          <span>{trend.value >= 0 ? '↑' : '↓'}</span>
          <span>{Math.abs(trend.value)}%</span>
          <span className="text-muted-foreground">{trend.label}</span>
        </div>
      )}
    </GlassCard>
  );
}
