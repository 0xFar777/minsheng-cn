import { ChevronLeft, ChevronRight } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { cn } from "@/utils/cn";

type PageItem = number | "ellipsis";

function buildPageItems(current: number, total: number): PageItem[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, idx) => idx + 1);
  }
  if (current <= 3) {
    return [1, 2, 3, 4, "ellipsis", total];
  }
  if (current >= total - 2) {
    return [1, "ellipsis", total - 3, total - 2, total - 1, total];
  }
  return [1, "ellipsis", current - 1, current, current + 1, "ellipsis", total];
}

type DetailPaginationBarProps = {
  page: number;
  totalPages: number;
  summary: string;
  ariaLabel: string;
  onChange: (page: number) => void;
  className?: string;
};

export function DetailPaginationBar({
  page,
  totalPages,
  summary,
  ariaLabel,
  onChange,
  className,
}: DetailPaginationBarProps) {
  const { t } = useTranslation("common");
  const pageItems = useMemo(
    () => buildPageItems(page, totalPages),
    [page, totalPages],
  );

  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        "flex flex-col items-center justify-center gap-1.5 rounded-md border border-border bg-muted/45 px-2.5 py-2 text-center sm:gap-2 sm:px-4 sm:py-2.5",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
        <button
          type="button"
          disabled={page <= 1}
          aria-label={t("productDetail.prevPage")}
          onClick={() => onChange(Math.max(1, page - 1))}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-bg text-secondary transition-colors hover:border-accent/50 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 sm:h-8 sm:w-8"
        >
          <Icon icon={ChevronLeft} className="h-4 w-4" />
        </button>
        {pageItems.map((item, idx) => {
          if (item === "ellipsis") {
            return (
              <span
                key={`ellipsis-${idx}`}
                aria-hidden="true"
                className="select-none px-0.5 font-mono text-xs text-secondary"
              >
                …
              </span>
            );
          }
          const active = item === page;
          return (
            <button
              key={item}
              type="button"
              aria-label={t("productDetail.paginationPage", { page: item })}
              aria-current={active ? "page" : undefined}
              onClick={() => onChange(item)}
              className={cn(
                "inline-flex h-7 min-w-[1.75rem] items-center justify-center rounded-full border px-1.5 font-mono text-xs font-semibold tabular-nums transition-colors sm:h-8 sm:min-w-[2rem] sm:px-2.5",
                active
                  ? "border-accent bg-accent text-white shadow-sm"
                  : "border-border bg-bg text-secondary hover:border-accent/50 hover:text-ink",
              )}
            >
              {item}
            </button>
          );
        })}
        <button
          type="button"
          disabled={page >= totalPages}
          aria-label={t("productDetail.nextPage")}
          onClick={() => onChange(Math.min(totalPages, page + 1))}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-bg text-secondary transition-colors hover:border-accent/50 hover:text-ink disabled:cursor-not-allowed disabled:opacity-40 sm:h-8 sm:w-8"
        >
          <Icon icon={ChevronRight} className="h-4 w-4" />
        </button>
      </div>
      <span className="font-mono text-xs text-secondary">{summary}</span>
    </nav>
  );
}
