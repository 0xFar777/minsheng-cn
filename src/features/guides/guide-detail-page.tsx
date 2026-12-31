import {
  ArrowRight,
  ArrowRightLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Layers,
  Phone,
  Play,
  ShieldCheck,
  UploadCloud,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  PageMeta,
  videoObjectJsonLd,
} from "@/components/seo/page-meta";
import { CompactLinkList } from "@/components/ui/compact-link-list";
import { CompactProductLinks } from "@/components/ui/compact-product-links";
import { ContactModal } from "@/components/ui/contact-modal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { site } from "@/content/site/company";
import { getSwatchKitForGuide } from "@/content/site/swatch-kits";
import { GuideCoverVisual } from "@/features/guides/guide-cover-visual";
import { createGuideInlineLinker } from "@/features/guides/guide-linked-text";
import { GuideVideoCard } from "@/features/guides/guide-video-card";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { GuidePageData } from "@/types/guide";
import { cn } from "@/utils/cn";
import { telHref } from "@/utils/contact";
import { videoMediaUrl } from "@/utils/media-url";

type GuideDetailPageProps = {
  pageData: GuidePageData;
};

export function GuideDetailPage({ pageData }: GuideDetailPageProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const {
    guide,
    detail,
    relatedProducts,
    furtherReading = [],
    relatedApplications = [],
    otherGuides,
    video,
    officialReferences = [],
    officialRefPrefix = "",
  } = pageData;
  const [contactModalMode, setContactModalMode] = useState<
    "contact" | "swatch" | null
  >(null);
  const swatchKit = getSwatchKitForGuide(guide.slug);
  const linkInline = createGuideInlineLinker(relatedProducts, locale);
  const productNameById = new Map(relatedProducts.map((p) => [p.id, p.name]));
  const hasReferenceIndex =
    relatedProducts.length > 0 || otherGuides.length > 0;

  const pagePath = localizeHref(locale, `/guides/${guide.slug}`);
  const guidesIndexPath = localizeHref(locale, "/guides");
  const phoneHref = telHref(site.contact.phones[0]);
  const primaryCount = Math.min(2, relatedProducts.length);
  const toRef = (item: GuidePageData["relatedProducts"][number]) => ({
    id: item.id,
    name: item.name,
    description: item.keySpec,
  });
  const aboutProducts = relatedProducts.slice(0, primaryCount).map(toRef);
  const mentionedProducts = relatedProducts.slice(primaryCount).map(toRef);

  return (
    <>
      <PageMeta
        title={detail.seoTitle}
        description={detail.seoDescription}
        keywords={`${guide.topicLabel},${detail.badges.slice(0, 3).join(",")},电子辅料选型,深圳模切厂`}
        path={pagePath}
        image={guide.coverImage}
        ogType="article"
        jsonLd={[
          articleJsonLd({
            headline: detail.title,
            description: detail.seoDescription,
            path: pagePath,
            image: guide.coverImage,
            datePublished: guide.publishedAt,
            dateModified: guide.updatedAt,
            locale,
            citations: officialReferences.map((ref) => ref.url),
            aboutProducts,
            mentionedProducts,
            videoId: video?.id,
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("nav.guides"), path: guidesIndexPath },
            { name: detail.title, path: pagePath },
          ]),
          detail.faqs.length > 0 ? faqJsonLd(detail.faqs) : undefined,
          video
            ? videoObjectJsonLd({
                id: video.id,
                name: video.title,
                description: video.summary,
                contentUrl: videoMediaUrl(video.videoPath),
                thumbnailUrl: video.posterImage,
                uploadDate: video.uploadDate,
                duration: video.durationIso,
                inLanguage: video.inLanguage,
                pagePath,
                partOf: "article",
                clips: video.chapters.map((ch) => ({
                  name: ch.label,
                  startOffset: ch.startSeconds,
                  ...(typeof ch.endSeconds === "number"
                    ? { endOffset: ch.endSeconds }
                    : {}),
                })),
              })
            : undefined,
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
        <Container wide className="px-3 sm:px-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={guidesIndexPath}
              className="-ml-1 inline-flex items-center gap-1 text-sm font-medium text-secondary transition-colors duration-ui hover:text-ink sm:ml-0"
            >
              <Icon icon={ChevronLeft} className="h-4 w-4" />
              {t("guides.backToGuides")}
            </Link>

            <nav
              aria-label={t("productDetail.breadcrumbAria")}
              className="hidden items-center gap-2 text-xs text-secondary sm:inline-flex"
            >
              <Link href={guidesIndexPath} className="hover:text-ink">
                {t("nav.guides")}
              </Link>
              <span className="opacity-40">/</span>
              <span className="font-medium text-ink">{guide.topicLabel}</span>
            </nav>
          </div>

          <div className="mt-4 space-y-6 sm:mt-6 sm:space-y-8">
            {/* Hero */}
            <header className="grid overflow-hidden rounded-lg border border-border bg-bg lg:grid-cols-[1.2fr_0.8fr]">
              <div className="flex flex-col justify-center p-4 sm:p-7 lg:p-8">
                <div className="flex flex-wrap items-center gap-2.5 text-xs text-secondary">
                  <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent-soft/75 px-2.5 py-0.5 font-semibold text-accent-text">
                    {guide.topicLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Icon icon={Clock} className="h-3.5 w-3.5 text-accent" />
                    {t("guides.readingTime", {
                      minutes: detail.readingMinutes,
                    })}
                  </span>
                  <span className="font-mono">
                    {t("guides.updatedLabel", { date: guide.updatedAt })}
                  </span>
                  {video ? (
                    <a
                      href={`#${video.id}`}
                      className="inline-flex items-center gap-1 rounded-full border border-accent/25 bg-accent-soft/75 px-2.5 py-0.5 font-medium text-accent-text transition-colors hover:border-accent hover:bg-accent hover:text-white"
                    >
                      <Icon icon={Play} className="h-3 w-3 fill-current" />
                      <span>
                        {t("guides.video.heroJump", {
                          duration: video.durationLabel,
                        })}
                      </span>
                    </a>
                  ) : null}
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

                <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border pt-3 text-xs text-secondary">
                  <Icon
                    icon={ShieldCheck}
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                  />
                  <span>{t("guides.authorBylinePrefix")}</span>
                  <Link
                    href={localizeHref(locale, "/about")}
                    className="font-medium text-ink underline decoration-border underline-offset-2 transition-colors hover:text-accent hover:decoration-accent"
                  >
                    {t("guides.authorTeamName")}
                  </Link>
                </div>
              </div>

              <div className="flex items-center justify-center border-t border-border bg-muted/40 p-4 sm:p-6 lg:border-l lg:border-t-0">
                <GuideCoverVisual
                  coverPair={pageData.coverPair}
                  coverQuad={pageData.coverQuad}
                  fallbackImage={guide.coverImage}
                  fallbackAlt={detail.title}
                  priority
                  className="rounded-md border border-border shadow-sm"
                />
              </div>
            </header>

            {/* 01 / Quick Verdict */}
            <section
              aria-labelledby="guide-verdict-heading"
              className="rounded-lg border border-border bg-bg p-4 sm:p-7"
            >
              <p className="font-mono text-xs font-medium text-accent">
                {t("guides.verdictLabel")}
              </p>
              <h2
                id="guide-verdict-heading"
                className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
              >
                {detail.verdictHeading}
              </h2>

              <div className="mt-4 grid gap-3 sm:mt-5 sm:gap-4 md:grid-cols-2">
                {detail.verdictItems.map((item) => (
                  <div
                    key={item.scenario}
                    className="flex flex-col rounded-md border border-border bg-elevated p-4"
                  >
                    <p className="text-xs font-medium text-secondary">
                      {item.scenario}
                    </p>
                    <p className="mt-1.5 flex items-start gap-2 text-sm font-semibold text-ink sm:text-base">
                      <Icon
                        icon={CheckCircle2}
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      />
                      <span>{item.recommendation}</span>
                    </p>
                    <p className="mt-2 flex-1 text-xs leading-6 text-secondary sm:text-sm">
                      {item.reason}
                    </p>
                    {item.productId ? (
                      <Link
                        href={localizeHref(
                          locale,
                          `/products/${item.productId}`,
                        )}
                        className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                      >
                        <span>
                          {productNameById.get(item.productId)
                            ? t("guides.verdictProductCta", {
                                product: productNameById.get(item.productId),
                              })
                            : t("productDetail.viewAltFallback")}
                        </span>
                        <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                      </Link>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

            {/* 视频速览（全部 14 篇已接入 COS 托管 1080p MP4） */}
            {video ? <GuideVideoCard video={video} /> : null}

            {/* 02 / Comparison Table */}
            {detail.comparisonTable ? (
              <section
                aria-labelledby="guide-compare-heading"
                className="rounded-lg border border-border bg-bg p-4 sm:p-7"
              >
                <p className="font-mono text-xs font-medium text-accent">
                  {t("guides.compareLabel")}
                </p>
                <h2
                  id="guide-compare-heading"
                  className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {detail.comparisonTable.caption}
                </h2>

                <p className="mt-3 mb-2 flex items-center justify-end gap-1.5 text-[11px] text-secondary md:hidden">
                  <Icon icon={ArrowRightLeft} className="h-3 w-3 text-accent" />
                  <span>{t("productDetail.tableScrollHint")}</span>
                </p>

                <div className="mt-4 overflow-x-auto rounded-md border border-border">
                  <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                    <caption className="sr-only">
                      {detail.comparisonTable.caption}
                    </caption>
                    <thead>
                      <tr className="border-b border-border bg-muted">
                        {detail.comparisonTable.columns.map((col, colIdx) => (
                          <th
                            key={col}
                            scope="col"
                            className={cn(
                              "px-3 py-2.5 font-semibold text-ink sm:px-4 sm:py-3",
                              colIdx === 0 &&
                                "sticky left-0 z-10 border-r border-border bg-muted",
                            )}
                          >
                            {col}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {detail.comparisonTable.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-elevated/80">
                          {row.cells.map((cell, cIdx) => {
                            if (cIdx === 0 && row.productId) {
                              return (
                                <th
                                  key={cIdx}
                                  scope="row"
                                  className="sticky left-0 z-10 border-r border-border bg-bg px-3 py-2.5 font-semibold sm:px-4 sm:py-3"
                                >
                                  <Link
                                    href={localizeHref(
                                      locale,
                                      `/products/${row.productId}`,
                                    )}
                                    className="inline-flex items-center gap-1 text-accent hover:underline"
                                  >
                                    <span>{cell}</span>
                                    <Icon
                                      icon={ArrowUpRight}
                                      className="h-3.5 w-3.5 shrink-0"
                                    />
                                  </Link>
                                </th>
                              );
                            }
                            if (cIdx === 0) {
                              return (
                                <th
                                  key={cIdx}
                                  scope="row"
                                  className="sticky left-0 z-10 border-r border-border bg-bg px-3 py-2.5 font-semibold text-ink sm:px-4 sm:py-3"
                                >
                                  {cell}
                                </th>
                              );
                            }
                            return (
                              <td
                                key={cIdx}
                                className="px-3 py-2.5 text-ink sm:px-4 sm:py-3"
                              >
                                {cell}
                              </td>
                            );
                          })}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {detail.comparisonTable.source ? (
                    <p className="border-t border-border bg-muted/40 px-4 py-2 text-[11px] text-secondary">
                      {detail.comparisonTable.source}
                    </p>
                  ) : null}
                </div>
                {officialReferences.length > 0 ? (
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-md border border-border bg-muted/40 px-4 py-2.5 text-xs">
                    <span className="text-secondary">{officialRefPrefix}</span>
                    {officialReferences.map((ref) => (
                      <a
                        key={ref.url}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-7 items-center gap-1 font-medium text-accent-text hover:underline"
                      >
                        <span>{ref.label}</span>
                        <Icon
                          icon={ArrowUpRight}
                          className="h-3 w-3 shrink-0"
                        />
                      </a>
                    ))}
                  </div>
                ) : null}
              </section>
            ) : null}

            {/* 03 / Engineering Breakdown */}
            <section
              aria-label={t("guides.analysisLabel")}
              className="rounded-lg border border-border bg-bg p-4 sm:p-7"
            >
              <p className="font-mono text-xs font-medium text-accent">
                {t("guides.analysisLabel")}
              </p>
              <div className="mt-4 space-y-6 divide-y divide-border sm:mt-5">
                {detail.sections.map((section, idx) => (
                  <div
                    key={section.id}
                    id={section.id}
                    className={cn("scroll-mt-20", idx > 0 && "pt-6")}
                  >
                    <h2 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {section.heading}
                    </h2>
                    <div className="mt-2.5 space-y-3 text-sm leading-7 text-secondary">
                      {section.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{linkInline(p)}</p>
                      ))}
                    </div>
                    {section.bullets && section.bullets.length > 0 ? (
                      <ul className="mt-3 space-y-1.5 rounded-md border border-border bg-elevated p-3.5 text-xs leading-6 text-ink sm:p-4 sm:text-sm">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <Icon
                              icon={CheckCircle2}
                              className="mt-1 h-3.5 w-3.5 shrink-0 text-accent"
                            />
                            <span>{linkInline(bullet)}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
              {!detail.comparisonTable && officialReferences.length > 0 ? (
                <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-md border border-border bg-muted/40 px-4 py-2.5 text-xs">
                  <span className="text-secondary">{officialRefPrefix}</span>
                  {officialReferences.map((ref) => (
                    <a
                      key={ref.url}
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-7 items-center gap-1 font-medium text-accent-text hover:underline"
                    >
                      <span>{ref.label}</span>
                      <Icon icon={ArrowUpRight} className="h-3 w-3 shrink-0" />
                    </a>
                  ))}
                </div>
              ) : null}

              {furtherReading.length > 0 ? (
                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-border pt-4 text-xs">
                  <span className="font-medium text-secondary">
                    {t("guides.furtherReadingLabel")}
                  </span>
                  {furtherReading.map((item) => (
                    <Link
                      key={item.slug}
                      href={localizeHref(locale, `/guides/${item.slug}`)}
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-elevated px-3 py-1 font-medium text-ink transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <span>{item.title}</span>
                      <Icon
                        icon={ArrowRight}
                        className="h-3 w-3 shrink-0 text-accent"
                      />
                    </Link>
                  ))}
                </div>
              ) : null}

              {relatedApplications.length > 0 ? (
                <div
                  className={cn(
                    "flex flex-wrap items-center gap-2 text-xs",
                    furtherReading.length > 0
                      ? "mt-3"
                      : "mt-6 border-t border-border pt-4",
                  )}
                >
                  <span className="font-medium text-secondary">
                    {t("guides.relatedApplicationsLabel")}
                  </span>
                  {relatedApplications.map((item) => (
                    <Link
                      key={item.slug}
                      href={localizeHref(locale, `/applications/${item.slug}`)}
                      className="inline-flex items-center gap-1 rounded-full border border-border bg-elevated px-3 py-1 font-medium text-ink transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <span>{item.title}</span>
                      <Icon
                        icon={ArrowRight}
                        className="h-3 w-3 shrink-0 text-accent"
                      />
                    </Link>
                  ))}
                </div>
              ) : null}

              <aside
                aria-label={t("guides.methodologyLabel")}
                className="mt-5 rounded-md border border-border bg-elevated/80 p-3.5 text-xs leading-6 text-secondary sm:p-4"
              >
                <p className="inline-flex items-center gap-1.5 font-semibold text-ink">
                  <Icon
                    icon={ShieldCheck}
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                  />
                  <span>{t("guides.methodologyLabel")}</span>
                </p>
                <p className="mt-1.5">{t("guides.methodologyBody")}</p>
                <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1">
                  <Link
                    href={localizeHref(locale, "/about")}
                    className="inline-flex items-center gap-1 font-medium text-accent-text hover:underline"
                  >
                    <span>{t("guides.methodologyAboutLink")}</span>
                    <Icon icon={ArrowRight} className="h-3 w-3 shrink-0" />
                  </Link>
                  <Link
                    href={localizeHref(locale, "/capabilities")}
                    className="inline-flex items-center gap-1 font-medium text-accent-text hover:underline"
                  >
                    <span>{t("guides.methodologyCapabilitiesLink")}</span>
                    <Icon icon={ArrowRight} className="h-3 w-3 shrink-0" />
                  </Link>
                </div>
              </aside>
            </section>

            {/* 04 / Selection FAQ */}
            {detail.faqs.length > 0 ? (
              <section
                aria-labelledby="guide-faq-heading"
                className="rounded-lg border border-border bg-bg p-4 sm:p-7"
              >
                <p className="font-mono text-xs font-medium text-accent">
                  {t("guides.faqLabel")}
                </p>
                <h2
                  id="guide-faq-heading"
                  className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {t("guides.faqLabel").replace(/^04\s*\/\s*/, "")}
                </h2>
                <div className="mt-4 grid gap-3 sm:mt-5 sm:gap-4 md:grid-cols-2">
                  {detail.faqs.map((faq) => (
                    <article
                      key={faq.question}
                      className="rounded-md border border-border bg-elevated p-4"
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
              aria-labelledby="guide-cta-heading"
              className="rounded-lg border border-border bg-bg p-4 sm:p-7"
            >
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-medium text-accent">
                  {t("guides.ctaLabel")}
                </p>
                <h2
                  id="guide-cta-heading"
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
                  <p className="mt-2 flex-1 text-xs leading-6 text-secondary sm:text-sm">
                    {t("dualCta.cadNote")}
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
          aria-label={t("guides.moreGuidesHeading")}
          className="border-b border-border bg-muted pb-12 pt-0 sm:pb-10"
        >
          <Container wide className="px-3 sm:px-4">
            <div className="rounded-lg border border-border bg-bg p-4 sm:p-6">
              {relatedProducts.length > 0 ? (
                <section aria-labelledby="guide-products-heading">
                  <div className="flex items-center justify-between gap-2">
                    <h2
                      id="guide-products-heading"
                      className="text-sm font-semibold tracking-tight text-ink sm:text-base"
                    >
                      {t("guides.relatedProductsHeading")}
                    </h2>
                    <span className="font-mono text-xs text-secondary">
                      {t("guides.productCount", {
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

              {otherGuides.length > 0 ? (
                <section
                  aria-labelledby="more-guides-heading"
                  className={cn(
                    relatedProducts.length > 0 &&
                      "mt-5 border-t border-border pt-5",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2
                      id="more-guides-heading"
                      className="text-sm font-semibold tracking-tight text-ink sm:text-base"
                    >
                      {t("guides.moreGuidesHeading")}
                    </h2>
                    <Link
                      href={guidesIndexPath}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                    >
                      <span>{t("footer.allGuides")}</span>
                      <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <CompactLinkList
                    items={otherGuides.map((other) => ({
                      key: other.slug,
                      href: localizeHref(locale, `/guides/${other.slug}`),
                      eyebrow: other.topicLabel,
                      title: other.title,
                    }))}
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
