import type { LucideIcon } from "lucide-react";
import { cn } from "@/utils/cn";

export function Icon({
  icon: Glyph,
  className,
}: {
  icon: LucideIcon;
  className?: string;
}) {
  return (
    <Glyph
      aria-hidden
      className={cn("h-4 w-4 shrink-0", className)}
      strokeWidth={1.5}
    />
  );
}
