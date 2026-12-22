import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/hooks/use-dialog";
import { useSwipe } from "@/hooks/use-swipe";
import { webpMediaUrl } from "@/utils/media-url";

export type LightboxSlide = {
  src: string;
  alt: string;
};

export function PhotoLightbox({
  slides,
  initialIndex,
  onClose,
}: {
  slides: LightboxSlide[];
  initialIndex: number;
  onClose: () => void;
}) {
  const { t } = useTranslation("common");
  const [index, setIndex] = useState(initialIndex);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const slide = slides[index];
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

  if (typeof document === "undefined" || !slide) {
    return null;
  }

  return createPortal(
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={slide.alt}
    >
      <button
        type="button"
        tabIndex={-1}
        className="absolute inset-0 bg-[#1c2230]/80"
        aria-label={t("productsSection.close")}
        onClick={onClose}
      />
      <div className="relative z-10 flex max-h-full w-full max-w-[min(100%,72rem)] flex-col items-center">
        <div {...swipeHandlers} className="relative">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={webpMediaUrl(slide.src)}
            alt={slide.alt}
            width={1600}
            height={1600}
            className="max-h-[calc(100svh-6.5rem)] w-auto max-w-full rounded-md object-contain shadow-float"
          />
          <button
            ref={closeRef}
            type="button"
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-bg text-ink shadow-card"
            aria-label={t("productsSection.close")}
            onClick={onClose}
          >
            <Icon icon={X} className="h-5 w-5" />
          </button>
          {slides.length > 1 ? (
            <>
              <button
                type="button"
                className="absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg/95 text-ink shadow-card disabled:opacity-40"
                aria-label={t("productsSection.prev")}
                disabled={index === 0}
                onClick={() => setIndex((current) => Math.max(0, current - 1))}
              >
                <Icon icon={ChevronLeft} />
              </button>
              <button
                type="button"
                className="absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-bg/95 text-ink shadow-card disabled:opacity-40"
                aria-label={t("productsSection.next")}
                disabled={index === last}
                onClick={() =>
                  setIndex((current) => Math.min(last, current + 1))
                }
              >
                <Icon icon={ChevronRight} />
              </button>
            </>
          ) : null}
        </div>
        <p className="mt-3 flex items-center justify-center gap-2.5 text-center text-sm text-white">
          <span>{slide.alt}</span>
          {slides.length > 1 ? (
            <span className="font-mono text-xs text-white/70">
              {index + 1} / {slides.length}
            </span>
          ) : null}
        </p>
      </div>
    </div>,
    document.body,
  );
}
