import {
  AlertTriangle,
  ArrowRight,
  ArrowRightLeft,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  ClipboardCheck,
  Layers,
  PackageCheck,
  Phone,
  ShieldAlert,
  UploadCloud,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
  faqJsonLd,
  PageMeta,
} from "@/components/seo/page-meta";
import { CompactLinkList } from "@/components/ui/compact-link-list";
import { CompactProductLinks } from "@/components/ui/compact-product-links";
import { ContactModal } from "@/components/ui/contact-modal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { site } from "@/content/site/company";
import { getSwatchKitForApplication } from "@/content/site/swatch-kits";
import {
  drawingReviewNoteByLocale,
} from "@/content/site/trade";
import { APPLICATION_ICONS } from "@/features/applications/application-icons";
import { GuideCoverVisual } from "@/features/guides/guide-cover-visual";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { ApplicationPageData } from "@/types/application";
import { cn } from "@/utils/cn";
import { telHref } from "@/utils/contact";
import { webpMediaUrl } from "@/utils/media-url";

type ApplicationDetailPageProps = {
  pageData: ApplicationPageData;
};

export function ApplicationDetailPage({
  pageData,
}: ApplicationDetailPageProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const {
    application,
    detail,
    coverQuad,
    relatedProducts,
    relatedGuides,
    otherApplications,
  } = pageData;
  const [contactModalMode, setContactModalMode] = useState<
    "contact" | "swatch" | null
  >(null);
  const swatchKit = getSwatchKitForApplication(application.slug);

  const AppIcon = APPLICATION_ICONS[application.iconKey];
  const pagePath = localizeHref(locale, `/applications/${application.slug}`);
  const indexPath = localizeHref(locale, "/applications");
  const phoneHref = telHref(site.contact.phones[0]);

  const collectionItems = relatedProducts.map((product) => ({
    name: product.name,
    path: localizeHref(locale, `/products/${product.id}`),
    image: product.coverImage,
  }));
  const hasReferenceIndex =
    relatedProducts.length > 0 ||
    relatedGuides.length > 0 ||
    otherApplications.length > 0;

  return (
    <>
      <PageMeta
        title={detail.seoTitle}
        description={detail.seoDescription}
        keywords={`${application.shortLabel}模切方案,${detail.badges.slice(0, 3).join(",")},深圳模切厂`}
        path={pagePath}
        image={application.coverImage}
        jsonLd={[
          collectionPageJsonLd({
            name: detail.title,
            description: detail.seoDescription,
            path: pagePath,
            locale,
            items: collectionItems,
            datePublished: application.publishedAt,
            dateModified: application.updatedAt,
            aboutService: {
              name: detail.title,
              description: detail.seoDescription,
              serviceType: application.shortLabel,
            },
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("nav.applications"), path: indexPath },
            { name: application.shortLabel, path: pagePath },
          ]),
          detail.faqs.length > 0 ? faqJsonLd(detail.faqs) : undefined,
        ]}
      />

      <article
        className={cn(
          "bg-muted pt-4 sm:pt-10",
          hasReferenceIndex
            ? "pb-6 sm:pb-8"
            : "border-b border-border pb-12 sm:pb-10",
        )}
      >
        <Container wide>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={indexPath}
              className="-ml-1 inline-flex items-center gap-1 text-sm font-medium text-secondary transition-colors duration-ui hover:text-ink sm:ml-0"
            >
              <Icon icon={ChevronLeft} className="h-4 w-4" />
              {t("applications.backToApplications")}
            </Link>

            <nav
              aria-label={t("productDetail.breadcrumbAria")}
              className="hidden items-center gap-2 text-xs text-secondary sm:inline-flex"
            >
              <Link href={localizeHref(locale, "/")} className="hover:text-ink">
                {t("nav.home")}
              </Link>
              <span className="opacity-40">/</span>
              <Link href={indexPath} className="hover:text-ink">
                {t("nav.applications")}
              </Link>
              <span className="opacity-40">/</span>
              <span className="font-medium text-ink">
                {application.shortLabel}
              </span>
            </nav>
          </div>

          <div className="mt-4 space-y-6 sm:mt-6 sm:space-y-8">
            {/* Hero */}
            <header className="grid overflow-hidden rounded-lg border border-border bg-bg lg:grid-cols-[1.2fr_0.8fr]">
              <div className="flex flex-col justify-center p-5 sm:p-7 lg:p-8">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent-soft/75 px-2.5 py-0.5 text-xs font-semibold text-accent">
                    <Icon icon={AppIcon} className="h-3.5 w-3.5" />
                    <span>{application.shortLabel}</span>
                  </span>
                </div>

                <h1 className="display-balance mt-3 text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-3xl">
                  {detail.title}
                </h1>
                <p className="mt-3 text-sm leading-6 text-secondary sm:text-base sm:leading-7">
                  {detail.lead}
                </p>

                {detail.badges.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-1.5">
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

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                  <button
                    type="button"
                    onClick={() => setContactModalMode("swatch")}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                  >
                    <span>{t("dualCta.swatchTitle")}</span>
                    <Icon icon={ArrowRight} className="h-4 w-4" />
                  </button>
                  <Link
                    href={localizeHref(locale, "/capabilities")}
                    className="inline-flex h-11 items-center justify-center rounded-sm border border-border bg-elevated px-4 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-bg"
                  >
                    {t("applications.ctaCapabilities")}
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-center border-t border-border bg-muted/40 p-4 sm:p-6 lg:border-l lg:border-t-0">
                <GuideCoverVisual
                  coverQuad={coverQuad}
                  fallbackImage={application.coverImage}
                  fallbackAlt={detail.title}
                  priority
                  className="rounded-md border border-border shadow-sm"
                />
              </div>
            </header>

            {/* 01 / Operating Boundaries */}
            <section
              aria-labelledby="app-boundaries-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-medium text-accent">
                  {t("applications.boundariesLabel")}
                </p>
                <h2
                  id="app-boundaries-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {detail.boundariesHeading}
                </h2>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {detail.boundaries.map((item) => (
                  <article
                    key={item.label}
                    className="flex flex-col rounded-md border border-border bg-elevated p-4 sm:p-5"
                  >
                    <p className="text-xs font-medium text-secondary">
                      {item.label}
                    </p>
                    <p className="mt-2 text-lg font-semibold tracking-tight text-accent tabular-nums sm:text-xl">
                      {item.value}
                    </p>
                    <p className="mt-2 flex-1 text-xs leading-6 text-secondary sm:text-sm">
                      {item.note}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* 02 / Position-to-Material Matrix Table */}
            <section
              aria-labelledby="app-matrix-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-medium text-accent">
                  {t("applications.matrixLabel")}
                </p>
                <h2
                  id="app-matrix-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {detail.matrixHeading}
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-secondary">
                  {detail.matrixLead}
                </p>
              </div>

              <p className="mt-4 mb-2 flex items-center justify-end gap-1.5 text-[11px] text-secondary md:hidden">
                <Icon icon={ArrowRightLeft} className="h-3 w-3 text-accent" />
                <span>{t("productDetail.tableScrollHint")}</span>
              </p>

              <div className="mt-2 overflow-x-auto rounded-md border border-border md:mt-6">
                <table className="w-full min-w-[700px] border-collapse text-left text-xs sm:text-sm">
                  <caption className="sr-only">{detail.matrixHeading}</caption>
                  <colgroup>
                    <col className="w-[22%]" />
                    <col className="w-[28%]" />
                    <col className="w-[22%]" />
                    <col className="w-[28%]" />
                  </colgroup>
                  <thead>
                    <tr className="border-b border-border bg-muted">
                      {detail.matrixColumns.map((col, idx) => (
                        <th
                          key={col}
                          scope="col"
                          className={cn(
                            "px-3 py-2.5 font-semibold text-ink sm:px-4 sm:py-3",
                            idx === 0 &&
                              "sticky left-0 z-10 border-r border-border bg-muted",
                          )}
                        >
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {detail.matrixRows.map((row) => (
                      <tr
                        key={row.position}
                        className="group transition-colors duration-ui hover:bg-elevated/80"
                      >
                        <th
                          scope="row"
                          className="sticky left-0 z-10 border-r border-border bg-bg px-3 py-3 align-top font-semibold leading-5 text-ink transition-colors duration-ui group-hover:bg-elevated sm:px-4 sm:py-3.5 sm:leading-6"
                        >
                          {row.position}
                        </th>
                        <td className="px-3 py-3 align-top leading-5 text-secondary sm:px-4 sm:py-3.5 sm:leading-6">
                          {row.requirement}
                        </td>
                        <td className="px-3 py-3 align-top font-semibold leading-5 sm:px-4 sm:py-3.5 sm:leading-6">
                          {row.productId ? (
                            <Link
                              href={localizeHref(
                                locale,
                                `/products/${row.productId}`,
                              )}
                              className="inline-flex items-center gap-1 text-accent hover:underline"
                            >
                              <span>{row.recommendedModel}</span>
                              <Icon
                                icon={ArrowUpRight}
                                className="h-3.5 w-3.5 shrink-0"
                              />
                            </Link>
                          ) : (
                            <span className="text-ink">
                              {row.recommendedModel}
                            </span>
                          )}
                        </td>
                        <td className="px-3 py-3 align-top leading-5 text-ink sm:px-4 sm:py-3.5 sm:leading-6">
                          {row.backingOrForm}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 03 / Engineering Pitfalls */}
            <section
              aria-labelledby="app-pitfalls-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-medium text-accent">
                  {t("applications.pitfallsLabel")}
                </p>
                <h2
                  id="app-pitfalls-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {detail.pitfallsHeading}
                </h2>
              </div>

              <div className="mt-6 grid gap-3 md:grid-cols-3">
                {detail.pitfalls.map((pitfall, idx) => (
                  <article
                    key={pitfall.title}
                    className="flex flex-col rounded-md border border-border bg-elevated p-4 sm:p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-accent">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <Icon
                        icon={ShieldAlert}
                        className="h-4 w-4 shrink-0 text-accent"
                      />
                    </div>
                    <h3 className="mt-2.5 text-sm font-semibold leading-snug text-ink sm:text-base">
                      {pitfall.title}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-6 text-secondary sm:text-sm">
                      {pitfall.detail}
                    </p>
                  </article>
                ))}
              </div>
            </section>

            {/* 04 / Reference Converting Case Study */}
            {detail.caseStudy ? (
              <section
                id="case-study"
                aria-labelledby="app-case-heading"
                className="scroll-mt-20 rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <div className="mx-auto max-w-3xl text-center">
                  <p className="font-mono text-xs font-medium text-accent">
                    {t("applications.caseStudyLabel")}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-2">
                    <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent-soft px-2.5 py-0.5 text-xs font-semibold text-accent">
                      {detail.caseStudy.statusBadge}
                    </span>
                    <span className="inline-flex items-center rounded-full border border-border bg-elevated px-2.5 py-0.5 text-xs font-medium text-secondary">
                      {detail.caseStudy.marketTag}
                    </span>
                  </div>
                  <h2
                    id="app-case-heading"
                    className="display-balance mt-3 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                  >
                    {detail.caseStudy.title}
                  </h2>
                  <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-secondary">
                    {detail.caseStudy.summary}
                  </p>
                </div>

                {detail.caseStudy.photo ? (
                  <div className="mt-5 overflow-hidden rounded-md border border-border bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={webpMediaUrl(detail.caseStudy.photo)}
                      alt={detail.caseStudy.photoAlt ?? detail.caseStudy.title}
                      width={1200}
                      height={675}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/9] max-h-[360px] w-full object-cover"
                    />
                  </div>
                ) : null}

                <div className="mt-6 grid gap-3 md:grid-cols-2">
                  <article className="rounded-md border border-border bg-elevated p-4 sm:p-5">
                    <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      <Icon
                        icon={AlertTriangle}
                        className="h-4 w-4 shrink-0 text-accent"
                      />
                      <span>{t("applications.caseChallengeLabel")}</span>
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-secondary sm:text-sm">
                      {detail.caseStudy.challenge}
                    </p>
                  </article>

                  <article className="rounded-md border border-border bg-elevated p-4 sm:p-5">
                    <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      <Icon
                        icon={Wrench}
                        className="h-4 w-4 shrink-0 text-accent"
                      />
                      <span>{t("applications.caseSolutionLabel")}</span>
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-secondary sm:text-sm">
                      {detail.caseStudy.stackSolution}
                    </p>
                  </article>

                  <article className="rounded-md border border-border bg-elevated p-4 sm:p-5">
                    <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      <Icon
                        icon={PackageCheck}
                        className="h-4 w-4 shrink-0 text-accent"
                      />
                      <span>{t("applications.caseDeliveryLabel")}</span>
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-secondary sm:text-sm">
                      {detail.caseStudy.convertingDelivery}
                    </p>
                  </article>

                  <article className="rounded-md border border-border bg-elevated p-4 sm:p-5">
                    <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                      <Icon
                        icon={ClipboardCheck}
                        className="h-4 w-4 shrink-0 text-accent"
                      />
                      <span>{t("applications.caseBoundaryLabel")}</span>
                    </h3>
                    <p className="mt-2 text-xs leading-6 text-secondary sm:text-sm">
                      {detail.caseStudy.qcAndBoundary}
                    </p>
                  </article>
                </div>

                <div className="mt-5 flex justify-center sm:justify-end">
                  <button
                    type="button"
                    onClick={() => setContactModalMode("contact")}
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-sm border border-accent/30 bg-accent-soft px-4 text-xs font-semibold text-accent transition-colors duration-ui hover:border-accent hover:bg-accent hover:text-white sm:text-sm"
                  >
                    <span>{t("applications.caseRfqCta")}</span>
                    <Icon icon={ArrowRight} className="h-4 w-4" />
                  </button>
                </div>
              </section>
            ) : null}

            {/* 05 / FAQ */}
            {detail.faqs.length > 0 ? (
              <section
                aria-labelledby="app-faq-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <div className="mx-auto max-w-3xl text-center">
                  <p className="font-mono text-xs font-medium text-accent">
                    {t("applications.faqLabel")}
                  </p>
                  <h2
                    id="app-faq-heading"
                    className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                  >
                    {detail.faqsHeading}
                  </h2>
                </div>

                <div className="mt-6 grid gap-3 sm:gap-4 md:grid-cols-2">
                  {detail.faqs.map((faq) => (
                    <article
                      key={faq.question}
                      className="flex flex-col rounded-md border border-border bg-elevated p-4 sm:p-5"
                    >
                      <h3 className="text-sm font-semibold leading-6 text-ink">
                        {faq.question}
                      </h3>
                      <p className="mt-2 text-xs leading-6 text-secondary sm:text-sm">
                        {faq.answer}
                      </p>
                    </article>
                  ))}
                </div>
              </section>
            ) : null}

            {/* 2-Tier CTA: Light Evaluation Swatch Kit vs Heavy CAD Quote */}
            <section
              aria-labelledby="app-cta-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium text-accent">
                  {t("applications.ctaLabel")}
                </p>
                <h2
                  id="app-cta-heading"
                  className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {detail.ctaHeading}
                </h2>
                <p className="mt-2 text-sm leading-6 text-secondary">
                  {detail.ctaSubtitle}
                </p>
              </div>

              <div className="mt-5 grid gap-3.5 md:grid-cols-2">
                <div className="flex flex-col rounded-md border border-accent/25 bg-accent-soft/45 p-4 sm:p-5">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-accent-text">
                    <Icon icon={Layers} className="h-3.5 w-3.5 shrink-0" />
                    <span>{t("dualCta.swatchEyebrow")}</span>
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight text-ink">
                    {t("dualCta.swatchTitle")}
                  </h3>
                  <p className="mt-2 rounded-sm border border-accent/15 bg-bg/85 px-3 py-2 text-xs leading-5 text-ink">
                    <span className="font-medium text-secondary">
                      {t("dualCta.swatchIncludesPrefix")}
                    </span>
                    {swatchKit.itemsSummary}
                  </p>
                  <p className="mt-2.5 flex-1 text-xs leading-5 text-secondary">
                    {t("dualCta.swatchPolicyShort")}
                  </p>
                  <div className="mt-4">
                    <button
                      type="button"
                      onClick={() => setContactModalMode("swatch")}
                      className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm border border-accent/40 bg-bg px-4 text-sm font-medium text-accent-text transition-colors duration-ui hover:border-accent hover:bg-accent hover:text-white sm:w-auto sm:px-5"
                    >
                      <Icon icon={Layers} className="h-4 w-4 shrink-0" />
                      <span>{t("dualCta.swatchButton")}</span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col rounded-md border border-border bg-elevated p-4 sm:p-5">
                  <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold text-accent">
                    <Icon icon={UploadCloud} className="h-3.5 w-3.5 shrink-0" />
                    <span>{t("dualCta.cadEyebrow")}</span>
                  </p>
                  <h3 className="mt-1.5 text-base font-semibold tracking-tight text-ink">
                    {t("dualCta.cadTitle")}
                  </h3>
                  <p className="mt-2 text-xs leading-6 text-secondary sm:text-sm">
                    {t("dualCta.cadNote")}
                  </p>
                  <p className="mt-2 flex-1 text-xs leading-5 text-secondary">
                    {drawingReviewNoteByLocale[locale]}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setContactModalMode("contact")}
                      className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-sm bg-accent px-4 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover sm:flex-none sm:px-5"
                    >
                      <span>{t("dualCta.cadButton")}</span>
                      <Icon icon={ArrowRight} className="h-4 w-4 shrink-0" />
                    </button>
                    <a
                      href={phoneHref}
                      className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm border border-border bg-bg px-4 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover"
                    >
                      <Icon icon={Phone} className="h-4 w-4 text-accent" />
                      <span>电话咨询</span>
                    </a>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </Container>
      </article>

      {/* Compact Reference Index */}
      {hasReferenceIndex ? (
        <aside
          aria-label={t("applications.otherApplicationsHeading")}
          className="border-b border-border bg-muted pb-12 pt-0 sm:pb-10"
        >
          <Container wide>
            <div className="rounded-lg border border-border bg-bg p-4 sm:p-6">
              {relatedProducts.length > 0 ? (
                  <section aria-labelledby="app-products-heading">
                    <div className="flex items-center justify-between gap-2">
                      <h2
                        id="app-products-heading"
                        className="text-sm font-semibold tracking-tight text-ink sm:text-base"
                      >
                        {t("applications.relatedProductsHeading")}
                      </h2>
                      <span className="font-mono text-xs text-secondary">
                        {t("applications.productCount", {
                          count: relatedProducts.length,
                        })}
                      </span>
                    </div>
                    <CompactProductLinks
                      products={relatedProducts}
                      className="mt-3"
                    />
                  </section>
                ) : null}

                {relatedGuides.length > 0 ? (
                  <section
                    aria-labelledby="app-guides-heading"
                    className={cn(
                      relatedProducts.length > 0 &&
                        "mt-5 border-t border-border pt-5",
                    )}
                  >
                    <h2
                      id="app-guides-heading"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-tight text-ink sm:text-base"
                    >
                      <Icon icon={BookOpen} className="h-4 w-4 text-accent" />
                      <span>{t("applications.relatedGuidesHeading")}</span>
                    </h2>
                    <CompactLinkList
                      items={relatedGuides.map((guide) => ({
                        key: guide.slug,
                        href: localizeHref(locale, `/guides/${guide.slug}`),
                        eyebrow: guide.topicLabel,
                        title: guide.title,
                      }))}
                      columns={relatedGuides.length === 3 ? 3 : 2}
                      className="mt-2.5"
                    />
                  </section>
                ) : null}

                {otherApplications.length > 0 ? (
                  <section
                    aria-labelledby="other-apps-heading"
                    className={cn(
                      (relatedProducts.length > 0 ||
                        relatedGuides.length > 0) &&
                        "mt-5 border-t border-border pt-5",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h2
                        id="other-apps-heading"
                        className="text-sm font-semibold tracking-tight text-ink sm:text-base"
                      >
                        {t("applications.otherApplicationsHeading")}
                      </h2>
                      <Link
                        href={indexPath}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                      >
                        <span>{t("footer.allApplications")}</span>
                        <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                    <CompactLinkList
                      items={otherApplications.map((other) => {
                        const OtherIcon = APPLICATION_ICONS[other.iconKey];
                        return {
                          key: other.slug,
                          href: localizeHref(
                            locale,
                            `/applications/${other.slug}`,
                          ),
                          eyebrow: (
                            <>
                              <Icon
                                icon={OtherIcon}
                                className="h-3 w-3 shrink-0"
                              />
                              <span>{other.shortLabel}</span>
                            </>
                          ),
                          title: other.title,
                        };
                      })}
                      columns={2}
                      className="mt-2.5"
                    />
                  </section>
                ) : null}
              </div>
            </Container>
          </aside>
        ) : null}

      {contactModalMode ? (
        <ContactModal
          subject={
            contactModalMode === "swatch"
              ? `申领测试样卡 · ${swatchKit.title}`
              : detail.title
          }
          subtitle={
            contactModalMode === "swatch"
              ? `推荐小样：${swatchKit.itemsSummary}。直接加微信、致电或发邮件告知需试贴型号（可按需增减）、贴合材质与收样地址即可安排寄样。`
              : undefined
          }
          onClose={() => setContactModalMode(null)}
        />
      ) : null}
    </>
  );
}
