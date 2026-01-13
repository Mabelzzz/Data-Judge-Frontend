import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  variant?: 'text' | 'card' | 'stat' | 'chart';
  className?: string;
}

export function LoadingSkeleton({ variant = 'text', className }: LoadingSkeletonProps) {
  if (variant === 'stat') {
    return (
      <div className={cn("glass-card p-6 shimmer", className)}>
        <div className="h-4 w-24 bg-muted rounded mb-4" />
        <div className="h-8 w-16 bg-muted rounded mb-2" />
        <div className="h-3 w-20 bg-muted rounded" />
      </div>
    );
  }

  if (variant === 'card') {
    return (
      <div className={cn("glass-card p-6 shimmer", className)}>
        <div className="h-6 w-32 bg-muted rounded mb-4" />
        <div className="space-y-3">
          <div className="h-4 w-full bg-muted rounded" />
          <div className="h-4 w-3/4 bg-muted rounded" />
          <div className="h-4 w-1/2 bg-muted rounded" />
        </div>
      </div>
    );
  }

  if (variant === 'chart') {
    return (
      <div className={cn("glass-card p-6 shimmer", className)}>
        <div className="h-6 w-40 bg-muted rounded mb-6" />
        <div className="h-64 w-full bg-muted rounded" />
      </div>
    );
  }

  return (
    <div className={cn("h-4 bg-muted rounded shimmer", className)} />
  );
}

export function LoadingSkeletonGrid({ count = 4 }: { count?: number }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {Array.from({ length: count }).map((_, i) => (
        <LoadingSkeleton key={i} variant="stat" />
      ))}
    </div>
  );
}
