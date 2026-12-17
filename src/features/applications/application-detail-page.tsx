import {
  ArrowRight,
  ArrowRightLeft,
  ArrowUpRight,
  BookOpen,
  ChevronLeft,
  Layers,
  MessageCircle,
  ShieldAlert,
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
import { ContactModal } from "@/components/ui/contact-modal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { site } from "@/content/site/company";
import { APPLICATION_ICONS } from "@/features/applications/application-icons";
import { GuideCoverVisual } from "@/features/guides/guide-cover-visual";
import { DetailCardThumb } from "@/features/products/detail/DetailCardThumb";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { ApplicationPageData } from "@/types/application";
import { cn } from "@/utils/cn";
import { buildWhatsappPrefill, whatsappHref } from "@/utils/contact";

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
  const [contactOpen, setContactOpen] = useState(false);

  const AppIcon = APPLICATION_ICONS[application.iconKey];
  const pagePath = localizeHref(locale, `/applications/${application.slug}`);
  const indexPath = localizeHref(locale, "/applications");
  const waLink = whatsappHref(
    site.contact.whatsapp,
    buildWhatsappPrefill(locale, detail.title),
  );

  const collectionItems = relatedProducts.map((product) => ({
    name: product.name,
    path: localizeHref(locale, `/products/${product.id}`),
    image: product.images[0],
  }));

  return (
    <>
      <PageMeta
        title={detail.seoTitle}
        description={detail.seoDescription}
        path={pagePath}
        image={application.coverImage}
        jsonLd={[
          collectionPageJsonLd({
            name: detail.title,
            description: detail.seoDescription,
            path: pagePath,
            locale,
            items: collectionItems,
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("nav.applications"), path: indexPath },
            { name: application.shortLabel, path: pagePath },
          ]),
          detail.faqs.length > 0 ? faqJsonLd(detail.faqs) : undefined,
        ]}
      />

      <article className="border-b border-border bg-muted pb-12 pt-4 sm:py-10">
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
                    onClick={() => setContactOpen(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                  >
                    <span>{t("applications.ctaButton")}</span>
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

            {/* 04 / Recommended Products */}
            {relatedProducts.length > 0 ? (
              <section
                aria-labelledby="app-products-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <div className="mx-auto max-w-3xl text-center">
                  <p className="font-mono text-xs font-medium text-accent">
                    {t("applications.relatedProductsLabel")}
                  </p>
                  <h2
                    id="app-products-heading"
                    className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                  >
                    {t("applications.relatedProductsHeading")}
                  </h2>
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-4">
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

            {/* 05 / Related Engineering Guides */}
            {relatedGuides.length > 0 ? (
              <section
                aria-labelledby="app-guides-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <div className="mx-auto max-w-3xl text-center">
                  <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                    <Icon icon={BookOpen} className="h-3.5 w-3.5" />
                    <span>{t("applications.relatedGuidesLabel")}</span>
                  </p>
                  <h2
                    id="app-guides-heading"
                    className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                  >
                    {t("applications.relatedGuidesHeading")}
                  </h2>
                </div>

                <div className="mt-6 grid gap-3 md:grid-cols-3">
                  {relatedGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={localizeHref(locale, `/guides/${guide.slug}`)}
                      className="group flex flex-col justify-between rounded-md border border-border bg-elevated p-4 transition-colors hover:border-accent/50 hover:bg-bg sm:p-5"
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
                        <span>{t("guides.readGuide")}</span>
                        <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  ))}
                </div>
              </section>
            ) : null}

            {/* 06 / FAQ */}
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

            {/* Sample CTA */}
            <section
              aria-labelledby="app-cta-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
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

                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                  >
                    <span>{t("applications.ctaButton")}</span>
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

            {/* Other Industry Applications */}
            {otherApplications.length > 0 ? (
              <section
                aria-labelledby="other-apps-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <div className="mx-auto max-w-3xl text-center">
                  <h2
                    id="other-apps-heading"
                    className="display-balance text-lg font-semibold tracking-tight text-ink sm:text-xl"
                  >
                    {t("applications.otherApplicationsHeading")}
                  </h2>
                </div>
                <div className="mt-5 grid gap-3 md:grid-cols-3">
                  {otherApplications.map((other) => {
                    const OtherIcon = APPLICATION_ICONS[other.iconKey];
                    return (
                      <Link
                        key={other.slug}
                        href={localizeHref(
                          locale,
                          `/applications/${other.slug}`,
                        )}
                        className="group flex flex-col justify-between rounded-md border border-border bg-elevated p-4 transition-colors hover:border-accent/50 hover:bg-bg sm:p-5"
                      >
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent">
                            <Icon icon={OtherIcon} className="h-3.5 w-3.5" />
                            <span>{other.shortLabel}</span>
                          </span>
                          <h3 className="mt-1.5 text-sm font-semibold leading-snug text-ink group-hover:text-accent sm:text-base">
                            {other.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-secondary">
                            {other.lead}
                          </p>
                        </div>
                        <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                          <span>{t("applications.exploreIndustry")}</span>
                          <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                        </span>
                      </Link>
                    );
                  })}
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
