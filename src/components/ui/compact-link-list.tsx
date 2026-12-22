import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/utils/cn";

type CompactLinkItem = {
  key: string;
  href: string;
  eyebrow: ReactNode;
  title: string;
};

type CompactLinkListProps = {
  items: readonly CompactLinkItem[];
  columns?: 2 | 3;
  className?: string;
};

export function CompactLinkList({
  items,
  columns = 2,
  className,
}: CompactLinkListProps) {
  if (items.length === 0) return null;

  return (
    <div
      className={cn(
        "grid gap-2 md:grid-cols-2",
        columns === 3 && "lg:grid-cols-3",
        className,
      )}
    >
      {items.map((item) => (
        <Link
          key={item.key}
          href={item.href}
          className="group flex items-center justify-between gap-3 rounded-md border border-border bg-elevated/40 px-3 py-2.5 transition-colors hover:border-accent/50 hover:bg-bg outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
        >
          <div className="min-w-0 flex-1">
            <span className="inline-flex items-center gap-1 text-[11px] font-medium text-accent">
              {item.eyebrow}
            </span>
            <span className="mt-0.5 block text-xs font-medium leading-5 text-ink group-hover:text-accent sm:text-sm">
              {item.title}
            </span>
          </div>
          <Icon
            icon={ArrowRight}
            className="h-3.5 w-3.5 shrink-0 text-secondary/70 transition-transform group-hover:translate-x-0.5 group-hover:text-accent"
          />
        </Link>
      ))}
    </div>
  );
}
