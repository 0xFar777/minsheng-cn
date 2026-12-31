import { Play, Video, X } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal, flushSync } from "react-dom";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/hooks/use-dialog";
import type { ResolvedGuideVideo } from "@/types/guide";
import { videoMediaUrl, webpMediaUrl } from "@/utils/media-url";

function formatOffset(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

function isDesktopViewport(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 768px)").matches
  );
}

function parseDurationSeconds(iso: string): number | undefined {
  const match = iso.match(/^PT(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return undefined;
  const mins = match[1] ? Number.parseInt(match[1], 10) : 0;
  const secs = match[2] ? Number.parseInt(match[2], 10) : 0;
  const total = mins * 60 + secs;
  return total > 0 ? total : undefined;
}

function clampStartSeconds(seconds: number, durationIso: string): number {
  const total = parseDurationSeconds(durationIso);
  const maxStart = total ? Math.max(0, total - 1) : 600;
  return Math.max(0, Math.min(seconds, maxStart));
}

function seekAndPlay(el: HTMLVideoElement, seconds: number) {
  const maxSeek =
    Number.isFinite(el.duration) && el.duration > 1
      ? Math.floor(el.duration - 1)
      : seconds;
  const target = Math.max(0, Math.min(seconds, maxSeek));
  if (Math.abs(el.currentTime - target) > 0.5 || target === 0) {
    try {
      el.currentTime = target;
    } catch {
      // Ignore out-of-range seek on browsers still finalizing metadata.
    }
  }
  void el.play().catch(() => {});
}

export function GuideVideoCard({ video }: { video: ResolvedGuideVideo }) {
  const { t } = useTranslation("common");
  const [modalOpen, setModalOpen] = useState(false);
  const [inlinePlaying, setInlinePlaying] = useState(false);
  const [activeStart, setActiveStart] = useState(0);
  const activeStartRef = useRef(0);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const modalVideoRef = useRef<HTMLVideoElement>(null);
  const inlineStageRef = useRef<HTMLDivElement>(null);
  const inlineVideoRef = useRef<HTMLVideoElement>(null);

  const videoSrc = videoMediaUrl(video.videoPath);
  const modalVideoSrc =
    activeStart > 0 ? `${videoSrc}#t=${activeStart}` : videoSrc;
  const posterSrc = webpMediaUrl(video.posterImage);

  const closeModal = useCallback(() => {
    setModalOpen(false);
  }, []);

  useDialog({
    open: modalOpen,
    dialogRef,
    initialFocusRef: closeBtnRef,
    onClose: closeModal,
  });

  useEffect(() => {
    const rawT = new URLSearchParams(window.location.search).get("t");
    if (!rawT || !/^\d{1,3}$/.test(rawT)) {
      return;
    }
    const sec = Number.parseInt(rawT, 10);
    if (sec < 0 || sec > 600) {
      return;
    }
    const clamped = clampStartSeconds(sec, video.durationIso);
    activeStartRef.current = clamped;
    setActiveStart(clamped);
    if (isDesktopViewport()) {
      setInlinePlaying(false);
      setModalOpen(true);
    } else {
      setModalOpen(false);
      setInlinePlaying(true);
    }
    document
      .getElementById(video.id)
      ?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [video.id, video.durationIso]);

  function startAt(seconds: number) {
    const clamped = clampStartSeconds(seconds, video.durationIso);
    activeStartRef.current = clamped;
    setActiveStart(clamped);
    if (isDesktopViewport()) {
      flushSync(() => {
        setInlinePlaying(false);
        setModalOpen(true);
      });
      if (modalVideoRef.current) {
        seekAndPlay(modalVideoRef.current, clamped);
      }
      return;
    }
    if (
      inlinePlaying &&
      inlineVideoRef.current &&
      inlineVideoRef.current.readyState >= 1
    ) {
      seekAndPlay(inlineVideoRef.current, clamped);
    } else {
      flushSync(() => {
        setModalOpen(false);
        setInlinePlaying(true);
      });
      if (inlineVideoRef.current) {
        seekAndPlay(inlineVideoRef.current, clamped);
      }
    }
    inlineStageRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "nearest",
    });
  }

  return (
    <section
      id={video.id}
      aria-labelledby="guide-video-heading"
      className="scroll-mt-24 rounded-lg border border-border bg-bg p-4 sm:p-7"
    >
      <div className="mx-auto grid max-w-[820px] items-center gap-6 md:grid-cols-[288px_1fr] md:gap-10">
        {/* Left — Video Poster (plays inline on mobile, opens HD Lightbox on md+) */}
        <div
          ref={inlineStageRef}
          className="mx-auto w-full sm:max-w-[420px] md:max-w-[288px]"
        >
          {inlinePlaying ? (
            <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl border border-border bg-black shadow-md ring-1 ring-black/5">
              <video
                ref={inlineVideoRef}
                src={videoSrc}
                poster={posterSrc}
                controls
                playsInline
                preload="auto"
                autoPlay
                onLoadedMetadata={(e) =>
                  seekAndPlay(e.currentTarget, activeStartRef.current)
                }
                className="h-full w-full bg-black object-contain"
              />
            </div>
          ) : (
            <button
              type="button"
              onClick={() => startAt(0)}
              aria-label={t("guides.video.playAria", {
                duration: video.durationLabel,
                title: video.title,
              })}
              className="group relative block aspect-[9/16] w-full overflow-hidden rounded-xl border border-border bg-muted shadow-md ring-1 ring-black/5 transition-all duration-300 hover:shadow-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={posterSrc}
                alt={video.title}
                width={720}
                height={1280}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.02]"
              />
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[#0f1419]/5 transition-colors duration-200 group-hover:bg-[#0f1419]/15"
              />
              <span
                aria-hidden="true"
                className="absolute right-2.5 top-2.5 rounded-sm bg-[#0f1419]/80 px-2 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm"
              >
                {video.durationLabel}
              </span>
              <span
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent/95 text-white shadow-lg ring-4 ring-white/85 transition-transform duration-200 motion-safe:group-hover:scale-105"
              >
                <Icon icon={Play} className="ml-0.5 h-6 w-6 fill-current" />
              </span>
            </button>
          )}
        </div>

        {/* Right — Quiet Supporting Copy & Hairline Chapters */}
        <div className="flex flex-col justify-center">
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent">
            <Icon icon={Video} className="h-3.5 w-3.5 shrink-0" />
            <span>
              {t("guides.video.kicker", { duration: video.durationLabel })}
            </span>
          </p>

          <h2
            id="guide-video-heading"
            className="mt-2 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            {video.title}
          </h2>
          <p className="mt-2.5 text-sm leading-6 text-secondary">
            {video.summary}
          </p>

          {video.chapters.length > 0 ? (
            <div className="mt-5">
              <p className="font-mono text-[11px] font-medium text-secondary">
                {t("guides.video.chaptersLabel")}
              </p>
              <div className="mt-2 divide-y divide-border/70 border-y border-border/70">
                {video.chapters.map((chapter) => (
                  <button
                    key={chapter.startSeconds}
                    type="button"
                    onClick={() => startAt(chapter.startSeconds)}
                    className="group flex w-full items-center gap-3 py-2 text-left text-xs transition-colors hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm"
                  >
                    <span className="w-9 shrink-0 font-mono text-xs font-semibold text-accent">
                      {formatOffset(chapter.startSeconds)}
                    </span>
                    <span className="min-w-0 flex-1 text-secondary transition-colors group-hover:text-ink">
                      {chapter.label}
                    </span>
                    <Icon
                      icon={Play}
                      className="h-3 w-3 shrink-0 text-secondary/50 opacity-70 transition-all group-hover:text-accent group-hover:opacity-100 motion-safe:group-hover:translate-x-0.5"
                    />
                  </button>
                ))}
              </div>
            </div>
          ) : null}

          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => startAt(0)}
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-sm bg-accent px-4 text-xs font-medium text-white transition-colors duration-ui hover:bg-accent-hover sm:text-sm"
            >
              <Icon
                icon={Play}
                className="h-3.5 w-3.5 shrink-0 fill-current"
              />
              <span>
                {t("guides.video.playButton", {
                  duration: video.durationLabel,
                })}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop HD Vertical Lightbox Modal (native 1080p COS MP4, width-driven strict 9:16) */}
      {modalOpen && typeof document !== "undefined"
        ? createPortal(
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-[#090d12]/88 p-3 backdrop-blur-sm sm:p-5"
              onClick={closeModal}
            >
              <div
                ref={dialogRef}
                role="dialog"
                aria-modal="true"
                aria-label={video.title}
                tabIndex={-1}
                onClick={(e) => e.stopPropagation()}
                className="relative flex flex-col items-end gap-2 focus:outline-none sm:flex-row sm:items-start sm:gap-3"
              >
                <div className="relative aspect-[9/16] w-[min(92vw,calc(86vh*9/16),484px)] overflow-hidden rounded-xl bg-black shadow-2xl ring-1 ring-white/15">
                  <video
                    ref={modalVideoRef}
                    src={modalVideoSrc}
                    poster={posterSrc}
                    controls
                    playsInline
                    preload="auto"
                    autoPlay
                    onLoadedMetadata={(e) =>
                      seekAndPlay(e.currentTarget, activeStartRef.current)
                    }
                    className="h-full w-full bg-black object-contain"
                  />
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={closeModal}
                  aria-label={t("guides.video.closeModal")}
                  className="order-first inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:order-none"
                >
                  <Icon icon={X} className="h-5 w-5" />
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
