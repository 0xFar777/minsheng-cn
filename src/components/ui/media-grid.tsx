import type { ReactNode } from "react";
import { cn } from "@/utils/cn";

type MediaGridProps = {
  columnsDesktop: 2 | 4;
  className?: string;
  children: ReactNode;
};

const desktopCols = {
  2: "md:grid-cols-2",
  4: "md:grid-cols-4",
} as const;

export function MediaGrid({
  columnsDesktop,
  className,
  children,
}: MediaGridProps) {
  return (
    <div
      className={cn(
        "grid grid-cols-2 gap-4",
        desktopCols[columnsDesktop],
        className,
      )}
    >
      {children}
    </div>
  );
}

type MediaGridFrameProps = {
  className?: string;
  children: ReactNode;
};

export function MediaGridFrame({ className, children }: MediaGridFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-md border border-border bg-elevated",
        "transition-[border-color,box-shadow,transform] duration-ui",
        "motion-safe:hover:-translate-y-0.5 motion-safe:hover:shadow-card hover:border-border-hover",
        "aspect-square motion-reduce:transform-none",
        className,
      )}
    >
      {children}
    </div>
  );
}
