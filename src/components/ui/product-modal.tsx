import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/hooks/use-dialog";
import { useSwipe } from "@/hooks/use-swipe";
import { cn } from "@/utils/cn";
import { webpMediaUrl } from "@/utils/media-url";

type ProductModalProps = {
  slides: readonly string[];
  alts?: readonly string[];
  initialIndex: number;
  title: string;
  onClose: () => void;
};

export function ProductModal({
  slides,
  alts,
  initialIndex,
  title,
  onClose,
}: ProductModalProps) {
  const { t } = useTranslation("common");
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const cover = slides[index];
  const last = slides.length - 1;
  const swipeHandlers = useSwipe({
    enabled: slides.length > 1,
    onSwipeLeft: () => setIndex((current) => Math.min(last, current + 1)),
    onSwipeRight: () => setIndex((current) => Math.max(0, current - 1)),
  });

  useDialog({
    open: true,
    dialogRef,
    initialFocusRef: closeRef,
    onClose,
    onPrev: () => setIndex((current) => Math.max(0, current - 1)),
    onNext: () => setIndex((current) => Math.min(last, current + 1)),
  });

  if (typeof document === "undefined" || !cover) {
    return null;
  }

  return createPortal(
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
    >
      <button
        type="button"
        tabIndex={-1}
        className="absolute inset-0 bg-[#2a3140]/45"
        aria-label={t("productsSection.close")}
        onClick={onClose}
      />
      <div className="relative z-10 flex max-h-[calc(100svh-2rem)] w-full max-w-xl flex-col overflow-hidden rounded-lg border border-border bg-bg shadow-float">
        <div className="flex h-16 shrink-0 items-end justify-between gap-4 border-b border-border bg-bg px-5 pb-1.5 sm:px-8">
          <h2
            id="product-modal-title"
            className="flex h-11 min-w-0 items-center truncate text-lg font-semibold leading-none tracking-tight text-ink sm:text-2xl"
          >
            {title}
          </h2>
          <button
            ref={closeRef}
            type="button"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-secondary hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            aria-label={t("productsSection.close")}
            onClick={onClose}
          >
            <Icon icon={X} className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto overscroll-y-contain px-5 py-5 [scrollbar-color:var(--color-border)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-border sm:px-8 sm:py-8">
          <div
            {...swipeHandlers}
            className="relative overflow-hidden rounded-md border border-border bg-muted"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={webpMediaUrl(cover)}
              alt={
                alts?.[index] || t("productsSection.photo", { n: index + 1 })
              }
              width={800}
              height={600}
              loading="eager"
              decoding="async"
              className="aspect-square w-full object-cover"
            />
            <button
              type="button"
              className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg/90 text-ink shadow-card disabled:opacity-40"
              aria-label={t("productsSection.prev")}
              disabled={index === 0}
              onClick={() => setIndex((current) => Math.max(0, current - 1))}
            >
              <Icon icon={ChevronLeft} />
            </button>
            <button
              type="button"
              className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg/90 text-ink shadow-card disabled:opacity-40"
              aria-label={t("productsSection.next")}
              disabled={index === last}
              onClick={() => setIndex((current) => Math.min(last, current + 1))}
            >
              <Icon icon={ChevronRight} />
            </button>
          </div>
          <nav
            className="mt-4 flex items-center justify-center gap-2"
            aria-label={t("productsSection.pages")}
          >
            {slides.map((slide, item) => (
              <button
                key={slide}
                type="button"
                aria-current={item === index ? "page" : undefined}
                aria-label={t("productsSection.photo", { n: item + 1 })}
                className={cn(
                  "inline-flex h-9 min-w-9 items-center justify-center rounded-sm border px-2 font-mono text-sm",
                  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                  item === index
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-bg text-ink hover:border-border-hover",
                )}
                onClick={() => setIndex(item)}
              >
                {item + 1}
              </button>
            ))}
          </nav>
        </div>
      </div>
    </div>,
    document.body,
  );
}
