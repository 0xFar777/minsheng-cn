import { Layers } from "lucide-react";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/icon";
import type {
  GuideCoverSide,
  ResolvedGuideCoverPair,
  ResolvedGuideCoverQuad,
} from "@/types/guide";
import { cn } from "@/utils/cn";
import { webpMediaUrl } from "@/utils/media-url";

type GuideCoverVisualProps = {
  coverPair?: ResolvedGuideCoverPair;
  coverQuad?: ResolvedGuideCoverQuad;
  fallbackImage: string;
  fallbackAlt: string;
  priority?: boolean;
  className?: string;
  topLeftBadge?: ReactNode;
};

function CoverHalf({
  side,
  priority = false,
  isLeft,
  compact = false,
}: {
  side: GuideCoverSide;
  priority?: boolean;
  isLeft: boolean;
  compact?: boolean;
}) {
  if (side.image) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={webpMediaUrl(side.image)}
          alt={side.name}
          width={640}
          height={compact ? 360 : 720}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority && isLeft ? "high" : undefined}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <span
          className={cn(
            "pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f1419]/85 via-[#0f1419]/40 to-transparent",
            compact ? "px-2 pb-1.5 pt-5" : "px-2.5 pb-2 pt-7",
          )}
        >
          <span
            className={cn(
              "block truncate font-semibold leading-tight text-white drop-shadow-sm",
              compact ? "text-[10px] sm:text-[11px]" : "text-[11px] sm:text-xs",
            )}
          >
            {side.name}
          </span>
        </span>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "fine-dots relative flex h-full w-full flex-col items-center justify-center bg-elevated text-center",
        compact ? "px-2" : "px-3",
      )}
    >
      {side.brandLabel ? (
        <span className="rounded border border-border bg-bg/90 px-1.5 py-0.5 font-mono text-[9px] font-semibold text-secondary sm:text-[10px]">
          {side.brandLabel}
        </span>
      ) : null}
      <span
        className={cn(
          "font-semibold text-ink",
          compact
            ? "mt-1 line-clamp-1 text-xs sm:text-sm"
            : "mt-2 text-sm sm:text-base",
        )}
      >
        {side.name}
      </span>
      <span
        className={cn(
          "inline-flex max-w-full items-center gap-1 rounded-full border border-accent/20 bg-accent-soft/80 font-medium text-accent",
          compact
            ? "mt-1 px-2 py-0.5 text-[9px] sm:text-[10px]"
            : "mt-1.5 px-2.5 py-0.5 text-[10px] sm:text-[11px]",
        )}
      >
        <Icon icon={Layers} className="h-3 w-3 shrink-0" />
        <span className="truncate">{side.keySpec}</span>
      </span>
    </div>
  );
}

export function GuideCoverVisual({
  coverPair,
  coverQuad,
  fallbackImage,
  fallbackAlt,
  priority = false,
  className,
  topLeftBadge,
}: GuideCoverVisualProps) {
  const badgeValue = coverQuad?.badge ?? coverPair?.badge;

  return (
    <div
      className={cn(
        "relative aspect-[16/9] w-full overflow-hidden bg-muted",
        className,
      )}
    >
      {coverQuad ? (
        <>
          <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-px bg-border">
            {coverQuad.items.map((item, idx) => (
              <CoverHalf
                key={`${item.name}-${idx}`}
                side={item}
                priority={priority}
                isLeft={idx === 0}
                compact
              />
            ))}
          </div>
          {badgeValue ? (
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-8 w-8 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-[11px] font-bold tracking-wider text-white shadow-md ring-[3px] ring-bg sm:h-9 sm:w-9 sm:text-xs",
                badgeValue === "VS" ? "bg-ink" : "bg-accent text-sm",
              )}
            >
              {badgeValue}
            </span>
          ) : null}
        </>
      ) : coverPair ? (
        <>
          <div className="grid h-full w-full grid-cols-2 divide-x divide-border">
            <CoverHalf side={coverPair.left} priority={priority} isLeft />
            <CoverHalf
              side={coverPair.right}
              priority={priority}
              isLeft={false}
            />
          </div>
          <span
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full font-mono text-xs font-bold tracking-wider text-white shadow-md ring-[3px] ring-bg sm:h-10 sm:w-10",
              coverPair.badge === "VS" ? "bg-ink" : "bg-accent text-sm",
            )}
          >
            {coverPair.badge}
          </span>
        </>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={webpMediaUrl(fallbackImage)}
          alt={fallbackAlt}
          width={960}
          height={540}
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
      )}

      {topLeftBadge ? (
        <div className="pointer-events-none absolute left-3 top-3 z-10">
          {topLeftBadge}
        </div>
      ) : null}
    </div>
  );
}
