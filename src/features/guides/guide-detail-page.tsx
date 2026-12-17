import {
  ArrowRight,
  ArrowRightLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Layers,
  MessageCircle,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  PageMeta,
} from "@/components/seo/page-meta";
import { ContactModal } from "@/components/ui/contact-modal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { site } from "@/content/site/company";
import { GuideCoverVisual } from "@/features/guides/guide-cover-visual";
import { DetailCardThumb } from "@/features/products/detail/DetailCardThumb";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { GuidePageData } from "@/types/guide";
import { cn } from "@/utils/cn";
import { buildWhatsappPrefill, whatsappHref } from "@/utils/contact";

type GuideDetailPageProps = {
  pageData: GuidePageData;
};

export function GuideDetailPage({ pageData }: GuideDetailPageProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const { guide, detail, relatedProducts, otherGuides } = pageData;
  const [contactOpen, setContactOpen] = useState(false);

  const pagePath = localizeHref(locale, `/guides/${guide.slug}`);
  const guidesIndexPath = localizeHref(locale, "/guides");
  const waLink = whatsappHref(
    site.contact.whatsapp,
    buildWhatsappPrefill(locale, detail.title),
  );

  return (
    <>
      <PageMeta
        title={detail.seoTitle}
        description={detail.seoDescription}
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
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("nav.guides"), path: guidesIndexPath },
            { name: detail.title, path: pagePath },
          ]),
          detail.faqs.length > 0 ? faqJsonLd(detail.faqs) : undefined,
        ]}
      />

      <article className="border-b border-border bg-muted pb-12 pt-4 sm:py-10">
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
                  <span className="inline-flex items-center rounded-full border border-accent/20 bg-accent-soft/75 px-2.5 py-0.5 font-semibold text-accent">
                    {guide.topicLabel}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Icon icon={Clock} className="h-3.5 w-3.5 text-accent" />
                    {t("guides.readingTime", { minutes: detail.readingMinutes })}
                  </span>
                  <span className="font-mono">
                    {t("guides.updatedLabel", { date: guide.updatedAt })}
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
                        <span>{t("productDetail.viewAltFallback")}</span>
                        <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                      </Link>
                    ) : null}
                  </div>
                ))}
              </div>
            </section>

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
                    <thead>
                      <tr className="border-b border-border bg-muted">
                        {detail.comparisonTable.columns.map((col, colIdx) => (
                          <th
                            key={col}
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
                    className={cn(idx > 0 && "pt-6")}
                  >
                    <h2 className="text-lg font-semibold tracking-tight text-ink sm:text-xl">
                      {section.heading}
                    </h2>
                    <div className="mt-2.5 space-y-3 text-sm leading-7 text-secondary">
                      {section.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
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
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                ))}
              </div>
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

            {/* 05 / Referenced Products */}
            {relatedProducts.length > 0 ? (
              <section
                aria-labelledby="guide-products-heading"
                className="rounded-lg border border-border bg-bg p-4 sm:p-7"
              >
                <p className="font-mono text-xs font-medium text-accent">
                  {t("guides.relatedProductsLabel")}
                </p>
                <h2
                  id="guide-products-heading"
                  className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {t("guides.relatedProductsHeading")}
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {relatedProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={localizeHref(locale, `/products/${product.id}`)}
                      className="group flex flex-col overflow-hidden rounded-md border border-border bg-elevated transition-all duration-ui hover:-translate-y-0.5 hover:border-accent/50 hover:bg-bg hover:shadow-card outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                    >
                      <DetailCardThumb product={product} />
                      <div className="flex flex-1 flex-col p-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold text-ink group-hover:text-accent">
                            {product.name}
                          </span>
                          <Icon
                            icon={ArrowUpRight}
                            className="h-3.5 w-3.5 shrink-0 text-secondary group-hover:text-accent"
                          />
                        </div>
                        <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                          <Icon icon={Layers} className="h-3 w-3 shrink-0" />
                          <span>{product.keySpec}</span>
                        </div>
                        <p className="mt-2 line-clamp-2 text-xs leading-5 text-secondary">
                          {product.shortDesc}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            {/* Sample CTA */}
            <section
              aria-labelledby="guide-cta-heading"
              className="rounded-lg border border-border bg-bg p-4 sm:p-7"
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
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

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                  >
                    <span>{t("guides.ctaButton")}</span>
                    <Icon icon={ArrowRight} className="h-4 w-4" />
                  </button>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm border border-border bg-elevated px-4 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover"
                  >
                    <Icon icon={MessageCircle} className="h-4 w-4 text-accent" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>
            </section>

            {/* More Guides */}
            {otherGuides.length > 0 ? (
              <section
                aria-labelledby="more-guides-heading"
                className="rounded-lg border border-border bg-bg p-4 sm:p-7"
              >
                <h2
                  id="more-guides-heading"
                  className="text-lg font-semibold tracking-tight text-ink"
                >
                  {t("guides.moreGuidesHeading")}
                </h2>
                <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                  {otherGuides.map((other) => (
                    <Link
                      key={other.slug}
                      href={localizeHref(locale, `/guides/${other.slug}`)}
                      className="group flex flex-col justify-between rounded-md border border-border bg-elevated p-4 transition-colors hover:border-accent/50 hover:bg-bg"
                    >
                      <div>
                        <span className="text-[11px] font-semibold text-accent">
                          {other.topicLabel}
                        </span>
                        <h3 className="mt-1 text-sm font-semibold text-ink group-hover:text-accent sm:text-base">
                          {other.title}
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-secondary">
                          {other.lead}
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
          </div>
        </Container>
      </article>

      {contactOpen ? (
        <ContactModal
          subject={detail.title}
          onClose={() => setContactOpen(false)}
        />
      ) : null}
    </>
  );
}
