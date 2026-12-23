import { ZoomIn } from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { MediaGrid, MediaGridFrame } from "@/components/ui/media-grid";
import { manufacturing } from "@/content/site/manufacturing";
import {
  PhotoLightbox,
  type LightboxSlide,
} from "@/features/manufacturing/photo-lightbox";
import { WORKSHOP_PHOTO_GROUP_ICONS } from "@/features/manufacturing/workshop-meta";
import type { PhotoGroupId } from "@/types/manufacturing";
import { cn } from "@/utils/cn";
import { webpMediaUrl } from "@/utils/media-url";

type WorkshopGalleryVariant = "home" | "capabilities";

const VARIANT_STYLES: Record<
  WorkshopGalleryVariant,
  {
    tabList: string;
    tabButton: string;
    inactiveTab: string;
    groups: string;
    groupHeader: string;
  }
> = {
  home: {
    tabList: "mb-5",
    tabButton: "text-left",
    inactiveTab: "border-border bg-bg text-ink hover:border-border-hover",
    groups: "space-y-10",
    groupHeader: "mb-3 items-baseline pb-2 sm:mb-4 sm:pb-2.5",
  },
  capabilities: {
    tabList: "mt-5",
    tabButton: "justify-center text-center",
    inactiveTab: "border-border bg-elevated text-ink hover:border-border-hover",
    groups: "mt-6 space-y-8",
    groupHeader: "mb-3 items-center pb-2.5",
  },
};

export function WorkshopPhotoGallery({
  variant = "home",
}: {
  variant?: WorkshopGalleryVariant;
}) {
  const { t } = useTranslation("common");
  const styles = VARIANT_STYLES[variant];
  const [opened, setOpened] = useState<number | null>(null);
  const [activeGroup, setActiveGroup] = useState<PhotoGroupId>(
    manufacturing.photoGroups[0].id,
  );

  const slides: LightboxSlide[] = useMemo(
    () =>
      manufacturing.photoGroups.flatMap((group) => {
        const groupLabel = t(`workshop.groups.${group.id}`);
        return group.photos.map((photo) => {
          const caption = t(`workshop.captions.${photo.captionKey}`);
          return {
            src: photo.src,
            alt: `${groupLabel} · ${caption}`,
          };
        });
      }),
    [t],
  );

  const openAt = (src: string) => {
    const index = slides.findIndex((slide) => slide.src === src);
    if (index >= 0) {
      setOpened(index);
    }
  };

  return (
    <>
      <div
        role="group"
        aria-label={t("workshop.photos")}
        className={cn("grid grid-cols-2 gap-2 md:hidden", styles.tabList)}
      >
        {manufacturing.photoGroups.map((group, index) => {
          const active = group.id === activeGroup;
          const num = String(index + 1).padStart(2, "0");
          return (
            <button
              key={group.id}
              type="button"
              aria-pressed={active}
              onClick={() => setActiveGroup(group.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition-colors duration-ui focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                styles.tabButton,
                active
                  ? "border-accent bg-accent text-white shadow-sm"
                  : styles.inactiveTab,
              )}
            >
              <span
                className={cn(
                  "font-mono text-[10px]",
                  active ? "text-white/85" : "text-secondary",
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

      <div className={styles.groups}>
        {manufacturing.photoGroups.map((group, groupIndex) => {
          const groupLabel = t(`workshop.groups.${group.id}`);
          const groupDesc = t(`workshop.groupDescs.${group.id}`);
          const hiddenOnMobile = group.id !== activeGroup;
          const num = String(groupIndex + 1).padStart(2, "0");
          return (
            <div
              key={group.id}
              className={cn(hiddenOnMobile && "hidden md:block")}
            >
              <div
                className={cn(
                  "flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-border",
                  styles.groupHeader,
                )}
              >
                <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                  <span className="font-mono text-xs font-medium text-secondary">
                    {num}
                  </span>
                  <Icon
                    icon={WORKSHOP_PHOTO_GROUP_ICONS[group.id]}
                    className="h-4 w-4 shrink-0 text-accent"
                  />
                  {groupLabel}
                </h3>
                {groupDesc ? (
                  <p className="text-xs text-secondary">{groupDesc}</p>
                ) : null}
              </div>
              <MediaGrid columnsDesktop={4} className="gap-2.5 sm:gap-4">
                {group.photos.map((photo) => {
                  const caption = t(`workshop.captions.${photo.captionKey}`);
                  const alt = `${groupLabel} · ${caption}`;
                  return (
                    <button
                      key={photo.src}
                      type="button"
                      className="group block w-full rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                      aria-label={alt}
                      onClick={() => openAt(photo.src)}
                    >
                      <MediaGridFrame className="bg-muted shadow-none">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={webpMediaUrl(photo.src)}
                          alt={alt}
                          width={photo.width ?? 1200}
                          height={photo.height ?? 1200}
                          loading="lazy"
                          decoding="async"
                          style={
                            photo.objectPosition
                              ? { objectPosition: photo.objectPosition }
                              : undefined
                          }
                          className="media-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                        />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-bg/90 text-ink opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:backdrop-blur-sm"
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
                })}
              </MediaGrid>
            </div>
          );
        })}
      </div>

      {opened !== null ? (
        <PhotoLightbox
          slides={slides}
          initialIndex={opened}
          onClose={() => setOpened(null)}
        />
      ) : null}
    </>
  );
}
