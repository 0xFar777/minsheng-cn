import { ArrowRight, BookOpen, Cpu, Phone } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ContactModal } from "@/components/ui/contact-modal";
import { Icon } from "@/components/ui/icon";
import { ProductModal } from "@/components/ui/product-modal";
import { site } from "@/content/site/company";
import { APPLICATION_ICONS } from "@/features/applications/application-icons";
import { DetailCtaSection } from "@/features/products/detail/DetailCtaSection";
import { EngineeringSections } from "@/features/products/detail/EngineeringSections";
import { FinishedCompareSection } from "@/features/products/detail/FinishedCompareSection";
import { ProductHero } from "@/features/products/detail/ProductHero";
import { SubstrateTapesSection } from "@/features/products/detail/SubstrateTapesSection";
import { ThinTapeMatrixSection } from "@/features/products/detail/ThinTapeMatrixSection";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { ProductPageData } from "@/types/product";
import { cn } from "@/utils/cn";
import { telHref } from "@/utils/contact";

type ProductDetailViewProps = {
  pageData: ProductPageData;
};

export function ProductDetailView({ pageData }: ProductDetailViewProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const {
    product,
    group,
    detail,
    thinTapeMatrix,
    substrateTapes,
    siblingProducts,
    relatedGuides,
    relatedApplications,
    officialReferences = [],
    officialRefPrefix = "",
  } = pageData;
  const [photoIndex, setPhotoIndex] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  let counter = 1;
  const nextNum = () => String(counter++).padStart(2, "0");

  const highlightsNumber = nextNum();
  const pitfallsNumber = detail.pitfalls.length > 0 ? nextNum() : "02";
  const hasFinishedCompare =
    product.template === "finished" &&
    (Boolean(detail.comparisonTable) || (siblingProducts?.length ?? 0) > 0);
  const hasBottomSection =
    (product.template === "thin-tape" &&
      Boolean(
        thinTapeMatrix &&
          (thinTapeMatrix.compatible.length > 0 ||
            thinTapeMatrix.incompatible.length > 0),
      )) ||
    (product.template === "substrate" &&
      Boolean(substrateTapes && substrateTapes.tapes.length > 0)) ||
    hasFinishedCompare;
  const bottomMatrixNumber = hasBottomSection ? nextNum() : "03";
  const ctaNumber = nextNum();

  const quickLinks = useMemo(
    () => [
      { href: "#detail-highlights", label: t("productDetail.navHighlights") },
      ...(detail.pitfalls.length > 0
        ? [{ href: "#detail-tips", label: t("productDetail.navPitfalls") }]
        : []),
      ...(product.template === "thin-tape" && hasBottomSection
        ? [
            {
              href: "#detail-substrates",
              label: t("productDetail.navSubstrates"),
            },
          ]
        : product.template === "substrate" && hasBottomSection
          ? [
              {
                href: "#detail-adhesives",
                label: t("productDetail.navAdhesives"),
              },
            ]
          : hasFinishedCompare
            ? [
                {
                  href: "#detail-compare",
                  label: t("productDetail.navCompare"),
                },
              ]
            : []),
      { href: "#detail-cta", label: t("productDetail.navCta") },
    ],
    [
      t,
      detail.pitfalls.length,
      product.template,
      hasBottomSection,
      hasFinishedCompare,
    ],
  );

  const [activeHref, setActiveHref] = useState(
    () => quickLinks[0]?.href ?? "#detail-highlights",
  );
  const quickNavScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const syncFromScroll = () => {
      const marker = 136;
      let current = quickLinks[0]?.href ?? "#detail-highlights";
      for (const item of quickLinks) {
        const el = document.getElementById(item.href.slice(1));
        if (!el) continue;
        if (el.getBoundingClientRect().top - marker <= 0) {
          current = item.href;
        }
      }
      setActiveHref(current);
    };

    syncFromScroll();
    window.addEventListener("scroll", syncFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", syncFromScroll);
  }, [quickLinks]);

  useEffect(() => {
    const container = quickNavScrollRef.current;
    if (!container) return;
    const activeEl = container.querySelector<HTMLAnchorElement>(
      `a[href="${activeHref}"]`,
    );
    if (!activeEl) return;
    const targetLeft =
      activeEl.offsetLeft -
      container.clientWidth / 2 +
      activeEl.clientWidth / 2;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  }, [activeHref]);

  const phoneHref = telHref(site.contact.phones[0]);

  return (
    <div className="space-y-5 sm:space-y-7">
      <ProductHero
        product={product}
        group={group}
        detail={detail}
        thinTapeMatrix={thinTapeMatrix}
        substrateTapes={substrateTapes}
        onOpenPhoto={(idx) => setPhotoIndex(idx)}
        onOpenContact={() => setContactOpen(true)}
      />

      <nav
        aria-label={t("productDetail.quickNavAria")}
        className="sticky top-[57px] z-30 -mx-3 !mt-3 border-y border-border bg-bg/95 px-3 py-2 backdrop-blur sm:-mx-4 sm:px-4 md:top-[65px] lg:hidden"
      >
        <div
          ref={quickNavScrollRef}
          className="flex items-center gap-1.5 overflow-x-auto"
        >
          {quickLinks.map((item) => {
            const active = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={active ? "location" : undefined}
                onClick={() => setActiveHref(item.href)}
                className={cn(
                  "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                  active
                    ? "border-accent bg-accent text-white"
                    : "border-border bg-elevated text-ink hover:border-accent hover:text-accent",
                )}
              >
                {item.label}
              </a>
            );
          })}
        </div>
      </nav>

      <EngineeringSections
        product={product}
        detail={detail}
        highlightsNumber={highlightsNumber}
        pitfallsNumber={pitfallsNumber}
        officialReferences={officialReferences}
        officialRefPrefix={officialRefPrefix}
      />

      {product.template === "thin-tape" && thinTapeMatrix ? (
        <ThinTapeMatrixSection
          product={product}
          matrix={thinTapeMatrix}
          sectionNumber={bottomMatrixNumber}
        />
      ) : null}

      {product.template === "substrate" && substrateTapes ? (
        <SubstrateTapesSection
          product={product}
          tapes={substrateTapes.tapes}
          isPrimerOnly={substrateTapes.isPrimerOnly}
          sectionNumber={bottomMatrixNumber}
        />
      ) : null}

      {hasFinishedCompare ? (
        <FinishedCompareSection
          group={group}
          detail={detail}
          siblings={siblingProducts ?? []}
          sectionNumber={bottomMatrixNumber}
        />
      ) : null}

      {relatedApplications && relatedApplications.length > 0 ? (
        <section
          aria-labelledby="product-related-applications-heading"
          className="rounded-lg border border-border bg-bg p-3.5 sm:p-7"
        >
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent">
            <Icon icon={Cpu} className="h-3.5 w-3.5" />
            {t("applications.productDetailSectionLabel")}
          </p>
          <h2
            id="product-related-applications-heading"
            className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            {t("applications.productDetailHeading", { name: product.name })}
          </h2>
          <div className="mt-3.5 grid gap-3 sm:mt-5 md:grid-cols-2">
            {relatedApplications.map((app) => {
              const AppIcon = APPLICATION_ICONS[app.iconKey];
              return (
                <Link
                  key={app.slug}
                  href={localizeHref(locale, `/applications/${app.slug}`)}
                  className="group flex flex-col justify-between rounded-md border border-border bg-elevated p-3.5 transition-colors hover:border-accent/50 hover:bg-bg sm:p-4"
                >
                  <div>
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-accent">
                      <Icon icon={AppIcon} className="h-3.5 w-3.5" />
                      <span>{app.shortLabel}</span>
                    </span>
                    <h3 className="mt-1 text-sm font-semibold leading-snug text-ink group-hover:text-accent sm:text-base">
                      {app.title}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-secondary">
                      {app.lead}
                    </p>
                  </div>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                    {t("applications.exploreIndustry")}
                    <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </section>
      ) : null}

      {relatedGuides && relatedGuides.length > 0 ? (
        <section
          aria-labelledby="product-related-guides-heading"
          className="rounded-lg border border-border bg-bg p-3.5 sm:p-7"
        >
          <p className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent">
            <Icon icon={BookOpen} className="h-3.5 w-3.5" />
            {t("guides.productDetailSectionLabel")}
          </p>
          <h2
            id="product-related-guides-heading"
            className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            {t("guides.productDetailHeading", { name: product.name })}
          </h2>
          <div className="mt-3.5 grid gap-3 sm:mt-5 md:grid-cols-2">
            {relatedGuides.map((guide) => (
              <Link
                key={guide.slug}
                href={localizeHref(locale, `/guides/${guide.slug}`)}
                className="group flex flex-col justify-between rounded-md border border-border bg-elevated p-3.5 transition-colors hover:border-accent/50 hover:bg-bg sm:p-4"
              >
                <div>
                  <span className="text-[11px] font-semibold text-accent">
                    {guide.topicLabel}
                  </span>
                  <h3 className="mt-1 text-sm font-semibold leading-snug text-ink group-hover:text-accent sm:text-base">
                    {guide.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-secondary">
                    {guide.lead}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  {t("guides.readGuide")}
                  <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>
        </section>
      ) : null}

      <DetailCtaSection
        product={product}
        detail={detail}
        sectionNumber={ctaNumber}
        onOpenContact={() => setContactOpen(true)}
      />

      {/* Mobile Sticky Bottom CTA */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-bg/95 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(15,23,42,0.06)] backdrop-blur lg:hidden">
        <div className="mx-auto flex max-w-matrix items-center gap-2.5">
          <a
            href={phoneHref}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-sm border border-border bg-bg px-3.5 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-elevated"
          >
            <Icon icon={Phone} className="h-4 w-4 text-accent" />
            <span>拨打电话</span>
          </a>
          <button
            type="button"
            onClick={() => setContactOpen(true)}
            className="inline-flex h-11 flex-1 items-center justify-center gap-1.5 rounded-sm bg-accent px-4 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
          >
            <span>{t("productDetail.heroCtaButton")}</span>
            <Icon icon={ArrowRight} className="h-4 w-4" />
          </button>
        </div>
      </div>

      {photoIndex !== null && product.images.length > 0 ? (
        <ProductModal
          slides={product.images}
          alts={product.images.map((_, idx) => {
            const customAlt = detail.photoAlts?.[idx]?.trim();
            if (customAlt) return customAlt;
            return idx === 0
              ? t("productDetail.photoAltLead", {
                  name: product.name,
                  keySpec: product.keySpec,
                  group: group.name,
                })
              : t("productDetail.photoAlt", {
                  name: product.name,
                  keySpec: product.keySpec,
                  group: group.name,
                  n: idx + 1,
                });
          })}
          initialIndex={photoIndex}
          title={detail.title}
          onClose={() => setPhotoIndex(null)}
        />
      ) : null}

      {contactOpen ? (
        <ContactModal
          subject={product.name}
          onClose={() => setContactOpen(false)}
        />
      ) : null}
    </div>
  );
}
