import {
  ArrowRight,
  Camera,
  Factory,
  ZoomIn,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { MediaGrid, MediaGridFrame } from "@/components/ui/media-grid";
import { Reveal } from "@/components/ui/reveal";
import { manufacturing } from "@/content/site/manufacturing";
import {
  PhotoLightbox,
  type LightboxSlide,
} from "@/features/manufacturing/photo-lightbox";
import {
  readWorkshopStats,
  WORKSHOP_PHOTO_GROUP_ICONS,
  WORKSHOP_STAT_ICONS,
} from "@/features/manufacturing/workshop-meta";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import { cn } from "@/utils/cn";
import { webpMediaUrl } from "@/utils/media-url";
import type { PhotoGroupId } from "@/types/manufacturing";

function PhotoFrame({
  src,
  caption,
  alt,
  onOpen,
}: {
  src: string;
  caption: string;
  alt: string;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      className="group block w-full rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      aria-label={alt}
      onClick={onOpen}
    >
      <MediaGridFrame className="bg-muted shadow-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={webpMediaUrl(src)}
          alt={alt}
          width={1200}
          height={1200}
          loading="lazy"
          decoding="async"
          className="media-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-bg/85 text-ink opacity-0 shadow-sm backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          <Icon icon={ZoomIn} className="h-3.5 w-3.5" />
        </span>
        <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f1419]/80 via-[#0f1419]/35 to-transparent px-2.5 pb-2 pt-7 sm:px-3 sm:pb-2.5 sm:pt-8">
          <span className="block truncate text-[11px] font-medium leading-snug text-white drop-shadow-sm sm:text-xs">
            {caption}
          </span>
        </span>
      </MediaGridFrame>
    </button>
  );
}

function GroupHeader({
  index,
  id,
  label,
  description,
}: {
  index: number;
  id: PhotoGroupId;
  label: string;
  description: string;
}) {
  const num = String(index + 1).padStart(2, "0");
  return (
    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-border pb-2 sm:mb-4 sm:pb-2.5">
      <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
        <span className="font-mono text-xs font-medium text-secondary">
          {num}
        </span>
        <Icon icon={WORKSHOP_PHOTO_GROUP_ICONS[id]} className="text-accent" />
        {label}
      </h3>
      {description ? (
        <p className="text-xs text-secondary">{description}</p>
      ) : null}
    </div>
  );
}

export function WorkshopSection() {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const stats = readWorkshopStats(t("workshop.stats", { returnObjects: true }));
  const [opened, setOpened] = useState<number | null>(null);
  const [activeGroup, setActiveGroup] = useState<PhotoGroupId>(
    manufacturing.photoGroups[0].id,
  );

  const slides: LightboxSlide[] = manufacturing.photoGroups.flatMap((group) => {
    const groupLabel = t(`workshop.groups.${group.id}`);
    return group.photos.map((photo) => {
      const caption = t(`workshop.captions.${photo.captionKey}`);
      return {
        src: photo.src,
        alt: `${groupLabel} · ${caption}`,
      };
    });
  });

  const openAt = (src: string) => {
    const index = slides.findIndex((slide) => slide.src === src);
    if (index >= 0) {
      setOpened(index);
    }
  };

  return (
    <section
      id="manufacturing"
      className="relative scroll-mt-16 overflow-hidden border-b border-border py-12 sm:py-section"
    >
      <div className="fine-dots pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 opacity-30 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <Container wide>
        <Reveal>
          <header className="text-center">
            <p className="font-mono text-xs text-secondary">
              {t("workshop.eyebrow")}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-ink sm:mt-3 sm:text-lg">
              <Icon icon={Factory} className="text-accent" />
              {t("workshop.kicker")}
            </p>
            <h2 className="display-balance mx-auto mt-3 max-w-3xl text-2xl font-medium leading-tight tracking-[-0.03em] text-ink sm:mt-8 sm:text-3xl lg:text-4xl">
              {t("workshop.heading")}
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-6 text-secondary sm:mt-5 sm:text-base sm:leading-7">
              {t("workshop.intro")}
            </p>
          </header>
        </Reveal>

        <Reveal delay={80} className="mt-7 sm:mt-12">
          <ul className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-lg border border-border bg-elevated sm:divide-x-0">
            {stats.map((stat, index) => (
              <li
                key={stat.label}
                className={cn(
                  "flex flex-col items-center gap-2 px-2 py-4 text-center sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-5 sm:text-left",
                  index > 0 && "sm:border-l sm:border-border",
                )}
              >
                {WORKSHOP_STAT_ICONS[index] ? (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent sm:h-11 sm:w-11">
                    <Icon
                      icon={WORKSHOP_STAT_ICONS[index]}
                      className="h-4 w-4 sm:h-5 sm:w-5"
                    />
                  </span>
                ) : null}
                <div className="min-w-0">
                  <p className="text-xl font-semibold leading-none tracking-[-0.04em] text-ink sm:text-3xl">
                    {stat.value}
                    {stat.unit ? (
                      <span className="ml-0.5 text-xs font-medium text-accent sm:ml-1 sm:text-base">
                        {stat.unit}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-1 flex items-baseline justify-center gap-2 text-xs sm:mt-1.5 sm:justify-start sm:text-sm">
                    <span className="text-secondary">{stat.label}</span>
                    {stat.note ? (
                      <span className="hidden text-accent sm:inline">
                        {stat.note}
                      </span>
                    ) : null}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="mt-8 sm:mt-14">
          <p className="mb-4 inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-ink sm:mb-8">
            <Icon icon={Camera} className="text-accent" />
            {t("workshop.photos")}
          </p>

          <div
            role="tablist"
            aria-label={t("workshop.photos")}
            className="mb-5 grid grid-cols-2 gap-2 md:hidden"
          >
            {manufacturing.photoGroups.map((group, index) => {
              const active = group.id === activeGroup;
              const num = String(index + 1).padStart(2, "0");
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveGroup(group.id)}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-left text-xs font-medium transition-colors duration-ui focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                    active
                      ? "border-accent bg-accent text-white shadow-sm"
                      : "border-border bg-bg text-ink hover:border-border-hover",
                  )}
                >
                  <span
                    className={cn(
                      "font-mono text-[10px]",
                      active ? "text-white/80" : "text-secondary",
                    )}
                  >
                    {num}
                  </span>
                  <span className="truncate">
                    {t(`workshop.groups.${group.id}`)}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-10">
            {manufacturing.photoGroups.map((group, groupIndex) => {
              const groupLabel = t(`workshop.groups.${group.id}`);
              const groupDesc = t(`workshop.groupDescs.${group.id}`);
              const hiddenOnMobile = group.id !== activeGroup;
              return (
                <div
                  key={group.id}
                  className={cn(hiddenOnMobile && "hidden md:block")}
                >
                  <GroupHeader
                    index={groupIndex}
                    id={group.id}
                    label={groupLabel}
                    description={groupDesc}
                  />
                  <MediaGrid columnsDesktop={4} className="gap-2.5 sm:gap-4">
                    {group.photos.map((photo) => {
                      const caption = t(
                        `workshop.captions.${photo.captionKey}`,
                      );
                      return (
                        <PhotoFrame
                          key={photo.src}
                          src={photo.src}
                          caption={caption}
                          alt={`${groupLabel} · ${caption}`}
                          onOpen={() => openAt(photo.src)}
                        />
                      );
                    })}
                  </MediaGrid>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center sm:mt-10">
            <Link
              href={localizeHref(locale, "/capabilities")}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border bg-bg px-6 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{t("workshop.viewCapabilities")}</span>
              <Icon icon={ArrowRight} className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
        {opened !== null ? (
          <PhotoLightbox
            slides={slides}
            initialIndex={opened}
            onClose={() => setOpened(null)}
          />
        ) : null}
      </Container>
    </section>
  );
}
