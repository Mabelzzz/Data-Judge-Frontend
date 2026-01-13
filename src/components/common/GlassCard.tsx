import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  variant?: 'default' | 'glow-pink' | 'glow-cyan' | 'priority-immediate' | 'priority-watchlist' | 'priority-strength';
  hover?: boolean;
  className?: string;
}

export function GlassCard({ 
  children, 
  variant = 'default', 
  hover = true,
  className,
  ...props 
}: GlassCardProps) {
  const variantClasses = {
    'default': 'glass-card',
    'glow-pink': 'glass-card neon-pink',
    'glow-cyan': 'glass-card neon-cyan',
    'priority-immediate': 'glass-card priority-immediate',
    'priority-watchlist': 'glass-card priority-watchlist',
    'priority-strength': 'glass-card priority-strength',
  };

  return (
    <motion.div
      className={cn(
        variantClasses[variant],
        hover && "transition-all duration-300 hover:translate-y-[-4px] hover:shadow-lg",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={hover ? { scale: 1.02 } : undefined}
      {...props}
    >
      {children}
    </motion.div>
  );
}
