"use client";

import { cn } from "@/lib/utils";

interface LoadingSkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  lines?: number;
  avatar?: boolean;
  card?: boolean;
}

export function LoadingSkeleton({ 
  className, 
  lines = 3, 
  avatar = false, 
  card = false,
  ...props 
}: LoadingSkeletonProps) {
  if (card) {
    return (
      <div className={cn("mvad-glass p-6 space-y-4", className)} {...props}>
        <div className="h-4 bg-muted rounded animate-pulse" />
        <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
        <div className="h-4 bg-muted rounded w-1/2 animate-pulse" />
      </div>
    );
  }

  return (
    <div className={cn("space-y-3", className)} {...props}>
      {avatar && (
        <div className="flex items-center space-x-4">
          <div className="w-12 h-12 bg-muted rounded-full animate-pulse" />
          <div className="space-y-2 flex-1">
            <div className="h-4 bg-muted rounded animate-pulse" />
            <div className="h-4 bg-muted rounded w-3/4 animate-pulse" />
          </div>
        </div>
      )}
      
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-4 bg-muted rounded animate-pulse",
              i === lines - 1 && "w-3/4"
            )}
          />
        ))}
      </div>
    </div>
  );
}