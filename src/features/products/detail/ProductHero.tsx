import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ImageOff,
  Layers,
  MessageCircle,
  ZoomIn,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { MediaGridFrame } from "@/components/ui/media-grid";
import { site, trustItemsByLocale } from "@/content/site/company";
import { useSwipe } from "@/hooks/use-swipe";
import { useLocale } from "@/i18n";
import type {
  LocalizedProduct,
  LocalizedProductGroup,
  ProductDetail,
  ProductPageData,
} from "@/types/product";
import { cn } from "@/utils/cn";
import { buildWhatsappPrefill, whatsappHref } from "@/utils/contact";
import { webpMediaUrl } from "@/utils/media-url";

type ProductHeroProps = {
  product: LocalizedProduct;
  group: LocalizedProductGroup;
  detail: ProductDetail;
  thinTapeMatrix?: ProductPageData["thinTapeMatrix"];
  substrateTapes?: ProductPageData["substrateTapes"];
  onOpenPhoto: (index: number) => void;
  onOpenContact: () => void;
};

function EmptyPhotoPlaceholder({
  product,
  groupName,
}: {
  product: LocalizedProduct;
  groupName: string;
}) {
  const { t } = useTranslation("common");
  return (
    <div className="fine-dots flex aspect-[4/3] w-full flex-col items-center justify-center rounded-md border border-dashed border-border-hover bg-muted/80 p-6 text-center lg:aspect-auto lg:h-full lg:min-h-[420px]">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-border bg-bg text-secondary shadow-sm">
        <Icon icon={ImageOff} className="h-5 w-5" />
      </div>
      <p className="mt-4 font-mono text-[11px] font-medium uppercase tracking-wider text-secondary">
        {groupName} · #{String(product.catalogNo).padStart(2, "0")}
      </p>
      <p className="mt-1.5 text-lg font-semibold tracking-tight text-ink">
        {product.name}
      </p>
      <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent-soft/75 px-3 py-1 text-xs font-medium text-accent">
        <Icon icon={Layers} className="h-3.5 w-3.5" />
        {product.keySpec}
      </span>
      <p className="mt-4 text-xs text-secondary">
        {t("productDetail.photoPending")}
      </p>
    </div>
  );
}

function ProductPhotoGallery({
  product,
  groupName,
  photoAlts,
  onOpenPhoto,
}: {
  product: LocalizedProduct;
  groupName: string;
  photoAlts?: readonly string[];
  onOpenPhoto: (index: number) => void;
}) {
  const { t } = useTranslation("common");
  const [activeIndex, setActiveIndex] = useState(0);
  const total = product.images.length;
  const swipeHandlers = useSwipe({
    enabled: total > 1,
    onSwipeLeft: () => setActiveIndex((c) => (c + 1) % total),
    onSwipeRight: () => setActiveIndex((c) => (c - 1 + total) % total),
  });

  if (total === 0) return null;

  return (
    <div>
      <div {...swipeHandlers} className="relative">
        <div className="lg:grid lg:grid-cols-2 lg:gap-4">
          {product.images.map((cover, idx) => {
            const isActive = idx === activeIndex;
            const customAlt = photoAlts?.[idx]?.trim();
            const photoAlt =
              customAlt ||
              (idx === 0
                ? t("productDetail.photoAltLead", {
                    name: product.name,
                    keySpec: product.keySpec,
                    group: groupName,
                  })
                : t("productDetail.photoAlt", {
                    name: product.name,
                    keySpec: product.keySpec,
                    group: groupName,
                    n: idx + 1,
                  }));
            return (
              <button
                key={`${product.id}-photo-${idx}`}
                type="button"
                aria-label={photoAlt}
                onClick={() => onOpenPhoto(idx)}
                className={cn(
                  "group w-full min-w-0 rounded-md text-left outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                  isActive ? "block" : "hidden lg:block",
                )}
              >
                <MediaGridFrame className="border-transparent bg-muted shadow-none lg:group-hover:border-border-hover">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={webpMediaUrl(cover)}
                    alt={photoAlt}
                    width={800}
                    height={800}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : undefined}
                    decoding="async"
                    className="media-cover transition-transform duration-500 motion-safe:lg:group-hover:scale-[1.025]"
                  />
                  <span className="pointer-events-none absolute left-3 top-3 hidden rounded-full border border-border bg-bg/85 px-2 py-0.5 font-mono text-[10px] text-ink backdrop-blur lg:inline-flex">
                    {idx + 1}
                  </span>
                </MediaGridFrame>
              </button>
            );
          })}
        </div>

        <span className="pointer-events-none absolute left-2.5 top-2.5 rounded-full bg-black/65 px-2.5 py-0.5 font-mono text-[11px] font-medium text-white backdrop-blur-sm lg:hidden">
          {activeIndex + 1} / {total}
        </span>
        <span className="pointer-events-none absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white/90 text-ink shadow-sm backdrop-blur-sm lg:hidden">
          <Icon icon={ZoomIn} className="h-4 w-4" />
        </span>

        {total > 1 ? (
          <>
            <button
              type="button"
              aria-label={t("productDetail.prevPhoto")}
              onClick={() => setActiveIndex((c) => (c - 1 + total) % total)}
              className="absolute left-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 text-ink shadow-sm backdrop-blur-sm lg:hidden"
            >
              <Icon icon={ChevronLeft} className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label={t("productDetail.nextPhoto")}
              onClick={() => setActiveIndex((c) => (c + 1) % total)}
              className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-white/90 text-ink shadow-sm backdrop-blur-sm lg:hidden"
            >
              <Icon icon={ChevronRight} className="h-4 w-4" />
            </button>
          </>
        ) : null}
      </div>

      {total > 1 ? (
        <div className="mt-2.5 flex items-center gap-1.5 lg:hidden">
          {product.images.map((_, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={`${product.id}-switch-${idx}`}
                type="button"
                aria-label={t("productDetail.switchPhoto", { n: idx + 1 })}
                aria-current={isActive ? "true" : undefined}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "inline-flex h-9 flex-1 items-center justify-center rounded-md border font-mono text-xs font-medium transition-colors duration-ui outline-none focus-visible:ring-2 focus-visible:ring-accent",
                  isActive
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-elevated text-secondary hover:border-border-hover hover:text-ink",
                )}
              >
                {String(idx + 1).padStart(2, "0")}
              </button>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}

export function ProductHero({
  product,
  group,
  detail,
  thinTapeMatrix,
  substrateTapes,
  onOpenPhoto,
  onOpenContact,
}: ProductHeroProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const hasPhotos = product.images.length > 0;
  const trustItems = trustItemsByLocale[locale] ?? trustItemsByLocale.zh;
  const waLink = whatsappHref(
    site.contact.whatsapp,
    buildWhatsappPrefill(locale, product.name),
  );

  return (
    <section
      aria-label={detail.title}
      className="grid overflow-hidden rounded-lg border border-border bg-bg lg:grid-cols-[1fr_1.05fr]"
    >
      {/* Left Media Column */}
      <div className="min-w-0 border-b border-border p-3 sm:p-5 lg:border-b-0 lg:border-r lg:p-6">
        {hasPhotos ? (
          <ProductPhotoGallery
            product={product}
            groupName={group.name}
            photoAlts={detail.photoAlts}
            onOpenPhoto={onOpenPhoto}
          />
        ) : (
          <EmptyPhotoPlaceholder product={product} groupName={group.name} />
        )}
      </div>

      {/* Right Scrollable Spec & CTA Column */}
      <div className="relative flex min-w-0 flex-col lg:h-full">
        <div className="flex flex-col p-3.5 sm:p-6 lg:absolute lg:inset-0 lg:p-7">
          <div className="detail-scroll min-h-0 flex-1 space-y-3 sm:space-y-4 lg:overflow-y-auto lg:pr-2">
            {/* Group + Catalog Tag */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent-soft/75 px-2.5 py-0.5 text-xs font-medium text-accent">
                {group.name}
              </span>
              {product.brand !== "die-cut" ? (
                <span className="inline-flex items-center rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-[11px] font-medium text-secondary">
                  {product.brandLabel}
                </span>
              ) : null}
              <span className="font-mono text-[11px] text-secondary">
                No.{String(product.catalogNo).padStart(2, "0")}
              </span>
            </div>

            {/* Title & Lead */}
            <div>
              <h1 className="display-balance text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-[1.75rem]">
                {detail.title}
              </h1>
              {detail.officialName ? (
                <p className="mt-1 font-mono text-xs text-secondary">
                  {detail.officialName}
                </p>
              ) : null}
              <p className="mt-2 text-sm leading-6 text-secondary sm:mt-2.5">
                {detail.lead}
              </p>
            </div>

            {/* Supply modes (Template B) */}
            {detail.supplyModes && detail.supplyModes.length > 0 ? (
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-xs font-medium text-secondary">
                  {t("productDetail.supplyModesLabel")}
                </span>
                {detail.supplyModes.map((mode) => (
                  <span
                    key={mode}
                    className="inline-flex items-center gap-1 rounded-sm border border-emerald-600/20 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                    {mode}
                  </span>
                ))}
              </div>
            ) : null}

            {/* Feature Badges */}
            {detail.badges.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {detail.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center rounded-sm border border-border bg-elevated px-2.5 py-1 text-xs font-medium text-ink"
                  >
                    {badge}
                  </span>
                ))}
              </div>
            ) : null}

            {/* Quick Specs Card */}
            <div className="overflow-hidden rounded-md border border-border bg-elevated">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border bg-muted/70 px-3.5 py-2 text-xs">
                <span className="font-semibold text-ink">
                  {t("productDetail.quickSpecsTitle")}
                </span>
              </div>
              <dl className="grid grid-cols-2">
                {detail.quickSpecs.map((spec, idx) => (
                  <div
                    key={`${spec.label}-${idx}`}
                    className={cn(
                      "border-b border-border px-2.5 py-2 sm:px-3.5 sm:py-2.5",
                      spec.full ? "col-span-2" : "odd:border-r",
                    )}
                  >
                    <dt className="text-[11px] font-medium text-secondary">
                      {spec.label}
                    </dt>
                    <dd className="mt-0.5 text-xs font-semibold leading-5 text-ink">
                      {spec.value}
                      {spec.sub ? (
                        <div className="mt-0.5 text-[11px] font-normal text-secondary">
                          {spec.sub}
                        </div>
                      ) : null}
                    </dd>
                  </div>
                ))}

                {/* Template A: Compatible / Incompatible quick jump chips */}
                {thinTapeMatrix ? (
                  <>
                    <div className="col-span-2 border-b border-border px-2.5 py-2 sm:px-3.5 sm:py-2.5">
                      <dt className="text-[11px] font-medium text-secondary">
                        {t("productDetail.compatibleSubstratesLabel", {
                          count: thinTapeMatrix.compatible.length,
                        })}
                      </dt>
                      <dd className="mt-1.5 flex flex-wrap gap-1.5">
                        {thinTapeMatrix.compatible.map(({ substrate }) => (
                          <a
                            key={substrate.id}
                            href={`#sub-${substrate.id}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/25 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-800 transition-colors hover:bg-emerald-100"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                            {substrate.name}
                          </a>
                        ))}
                      </dd>
                    </div>
                    {thinTapeMatrix.incompatible.length > 0 ? (
                      <div className="col-span-2 px-2.5 py-2 sm:px-3.5 sm:py-2.5">
                        <dt className="text-[11px] font-medium text-secondary">
                          {t("productDetail.incompatibleSubstratesLabel", {
                            count: thinTapeMatrix.incompatible.length,
                          })}
                        </dt>
                        <dd className="mt-1.5 flex flex-wrap gap-1.5">
                          {thinTapeMatrix.incompatible.map(({ substrate }) => (
                            <a
                              key={substrate.id}
                              href="#sub-incompatible"
                              className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 text-[11px] font-medium text-secondary transition-colors hover:border-border-hover hover:text-ink"
                            >
                              <span className="h-1.5 w-1.5 rounded-full bg-secondary/50" />
                              {substrate.name}
                            </a>
                          ))}
                        </dd>
                      </div>
                    ) : null}
                  </>
                ) : null}

                {/* Template B: Applicable thin tapes quick jump chips */}
                {substrateTapes ? (
                  <div className="col-span-2 px-2.5 py-2 sm:px-3.5 sm:py-2.5">
                    <dt className="text-[11px] font-medium text-secondary">
                      {substrateTapes.isPrimerOnly
                        ? t("productDetail.primerSubstratesLabel", {
                            count: substrateTapes.tapes.length,
                          })
                        : t("productDetail.applicableTapesLabel", {
                            count: substrateTapes.tapes.length,
                          })}
                    </dt>
                    <dd className="mt-1.5 flex flex-wrap gap-1.5">
                      {substrateTapes.tapes.slice(0, 8).map(({ tape }) => (
                        <a
                          key={tape.id}
                          href="#detail-adhesives"
                          className={cn(
                            "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors",
                            substrateTapes.isPrimerOnly
                              ? "border-amber-600/25 bg-amber-50 text-amber-900 hover:bg-amber-100"
                              : "border-emerald-600/25 bg-emerald-50 text-emerald-800 hover:bg-emerald-100",
                          )}
                        >
                          <span
                            className={cn(
                              "h-1.5 w-1.5 rounded-full",
                              substrateTapes.isPrimerOnly
                                ? "bg-amber-600"
                                : "bg-emerald-600",
                            )}
                          />
                          {tape.name}
                        </a>
                      ))}
                      {substrateTapes.tapes.length > 8 ? (
                        <a
                          href="#detail-adhesives"
                          className="inline-flex items-center rounded-full border border-border bg-bg px-2.5 py-0.5 text-[11px] font-medium text-accent hover:border-accent"
                        >
                          {t("productDetail.allCountLink", {
                            count: substrateTapes.tapes.length,
                          })}
                        </a>
                      ) : null}
                    </dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>

          {/* Sticky Bottom CTA Block */}
          <div className="mt-3 shrink-0 border-t border-border pt-3 sm:mt-4 sm:pt-4">
            <div className="hidden flex-wrap gap-2.5 lg:flex">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-sm bg-accent px-4 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover sm:flex-none sm:px-5"
              >
                {t("productDetail.heroCtaButton")}
                <Icon icon={ArrowRight} className="h-4 w-4" />
              </button>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-sm border border-border bg-bg px-3.5 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-elevated sm:flex-none"
              >
                <Icon icon={MessageCircle} className="h-4 w-4 text-accent" />
                <span>WhatsApp</span>
                <Icon
                  icon={ArrowUpRight}
                  className="h-3.5 w-3.5 text-secondary"
                />
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-3.5 gap-y-1.5 text-xs text-secondary lg:mt-3 lg:gap-x-4">
              {trustItems.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5">
                  <Icon
                    icon={CheckCircle2}
                    className="h-3.5 w-3.5 text-accent"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
