import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  Layers,
  Phone,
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
import { ProductCard } from "@/features/products/product-card";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { CategoryPageData } from "@/types/product";
import { cn } from "@/utils/cn";
import { telHref } from "@/utils/contact";

type ProductCategoryPageProps = {
  pageData: CategoryPageData;
};

export function ProductCategoryPage({ pageData }: ProductCategoryPageProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const {
    group,
    editorial,
    products,
    compareRows,
    otherGroups,
    relatedGuides,
    relatedApplications,
  } = pageData;
  const [contactOpen, setContactOpen] = useState(false);

  const productsIndexPath = localizeHref(locale, "/products");
  const pagePath = localizeHref(locale, `/products/category/${group.id}`);
  const phoneHref = telHref(site.contact.phones[0]);

  const collectionItems = products.map((product) => ({
    name: product.name,
    path: localizeHref(locale, `/products/${product.id}`),
    image: product.images[0],
  }));

  return (
    <>
      <PageMeta
        title={editorial.seoTitle}
        description={editorial.seoDescription}
        keywords={`${group.name},${group.shortName}模切定制,电子辅料模切,深圳模切厂`}
        path={pagePath}
        jsonLd={[
          collectionPageJsonLd({
            name: editorial.headline,
            description: editorial.seoDescription,
            path: pagePath,
            locale,
            items: collectionItems,
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("productsPage.heading"), path: productsIndexPath },
            { name: group.name, path: pagePath },
          ]),
          editorial.faqs.length > 0 ? faqJsonLd(editorial.faqs) : undefined,
        ]}
      />

      <article className="border-b border-border bg-muted pb-12 pt-4 sm:py-10">
        <Container wide>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={productsIndexPath}
              className="-ml-1 inline-flex items-center gap-1 text-sm font-medium text-secondary transition-colors duration-ui hover:text-ink sm:ml-0"
            >
              <Icon icon={ChevronLeft} className="h-4 w-4" />
              {t("categoryPage.backToProducts")}
            </Link>

            <nav
              aria-label={t("productDetail.breadcrumbAria")}
              className="hidden items-center gap-2 text-xs text-secondary sm:inline-flex"
            >
              <Link href={localizeHref(locale, "/")} className="hover:text-ink">
                {t("nav.home")}
              </Link>
              <span className="opacity-40">/</span>
              <Link href={productsIndexPath} className="hover:text-ink">
                {t("productsPage.heading")}
              </Link>
              <span className="opacity-40">/</span>
              <span className="font-medium text-ink">{group.name}</span>
            </nav>
          </div>

          <div className="mt-4 space-y-6 sm:mt-6 sm:space-y-8">
            {/* Hero */}
            <header className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-sm bg-accent-soft px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide text-accent">
                  <Icon icon={Layers} className="h-3.5 w-3.5" />
                  {editorial.eyebrow}
                </span>
                <span className="rounded-sm border border-border bg-elevated px-2.5 py-1 font-mono text-[11px] font-medium text-secondary">
                  {t("categoryPage.modelCount", { count: products.length })}
                </span>
              </div>

              <h1 className="display-balance mt-3 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl lg:text-4xl">
                {editorial.headline}
              </h1>

              <p className="mt-3 max-w-3xl text-sm leading-6 text-secondary sm:text-base sm:leading-7">
                {editorial.intro}
              </p>

              {editorial.highlights.length > 0 ? (
                <div className="mt-5 rounded-md border border-border bg-elevated p-4 sm:p-5">
                  <h2 className="text-xs font-semibold uppercase tracking-wide text-ink">
                    {t("categoryPage.highlightsHeading")}
                  </h2>
                  <ul className="mt-3 space-y-2">
                    {editorial.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs leading-5 text-secondary sm:text-sm sm:leading-6"
                      >
                        <Icon
                          icon={CheckCircle2}
                          className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                >
                  <span>{t("categoryPage.ctaContact")}</span>
                  <Icon icon={ArrowRight} className="h-4 w-4" />
                </button>
                <a
                  href={phoneHref}
                  className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm border border-border bg-elevated px-4 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover"
                >
                  <Icon icon={Phone} className="h-4 w-4 text-accent" />
                  <span>{t("categoryPage.ctaPhone")}</span>
                </a>
              </div>
            </header>

            {/* Product Grid */}
            <section aria-labelledby="cat-models-heading">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-border pb-3 sm:pb-4">
                <h2
                  id="cat-models-heading"
                  className="text-lg font-semibold tracking-tight text-ink sm:text-xl"
                >
                  {t("categoryPage.modelsHeading")}
                </h2>
                <span className="font-mono text-xs text-secondary">
                  {t("categoryPage.modelCount", { count: products.length })}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-4 lg:grid-cols-4">
                {products.map((product, idx) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    loading={idx < 4 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : undefined}
                  />
                ))}
              </div>
            </section>

            {/* Engineering Comparison Table */}
            {compareRows.length > 1 ? (
              <section
                aria-labelledby="cat-compare-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <h2
                  id="cat-compare-heading"
                  className="text-lg font-semibold tracking-tight text-ink sm:text-xl"
                >
                  {t("categoryPage.compareHeading")}
                </h2>

                <div className="mt-4 overflow-x-auto rounded-md border border-border">
                  <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                    <caption className="sr-only">
                      {t("categoryPage.compareHeading")}
                    </caption>
                    <thead>
                      <tr className="border-b border-border bg-elevated text-secondary">
                        <th scope="col" className="px-3.5 py-2.5 font-semibold">
                          {t("categoryPage.compareModel")}
                        </th>
                        <th scope="col" className="px-3.5 py-2.5 font-semibold">
                          {t("categoryPage.compareBrand")}
                        </th>
                        <th scope="col" className="px-3.5 py-2.5 font-semibold">
                          {t("categoryPage.compareKeySpec")}
                        </th>
                        <th scope="col" className="px-3.5 py-2.5 font-semibold">
                          {t("categoryPage.compareDetails")}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-bg">
                      {compareRows.map((row) => (
                        <tr
                          key={row.id}
                          className="align-top hover:bg-muted/50"
                        >
                          <th
                            scope="row"
                            className="px-3.5 py-3 text-left font-semibold text-ink"
                          >
                            <Link
                              href={localizeHref(locale, `/products/${row.id}`)}
                              className="inline-flex items-center gap-1 text-accent hover:underline"
                            >
                              <span>{row.name}</span>
                              <Icon icon={ArrowRight} className="h-3 w-3" />
                            </Link>
                          </th>
                          <td className="px-3.5 py-3 text-secondary">
                            {row.brandLabel}
                          </td>
                          <td className="px-3.5 py-3 font-mono text-xs text-ink">
                            {row.keySpec}
                          </td>
                          <td className="px-3.5 py-3 text-secondary">
                            <p className="leading-5">{row.shortDesc}</p>
                            {row.specs.length > 0 ? (
                              <div className="mt-1.5 flex flex-wrap gap-1.5">
                                {row.specs.map((spec) => (
                                  <span
                                    key={`${row.id}-${spec.label}`}
                                    className="inline-flex items-center rounded-sm border border-border bg-elevated px-2 py-0.5 text-[11px] text-secondary"
                                  >
                                    <span className="font-medium text-ink">
                                      {spec.label}:
                                    </span>
                                    <span className="ml-1">{spec.value}</span>
                                  </span>
                                ))}
                              </div>
                            ) : null}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            ) : null}

            {/* FAQ */}
            {editorial.faqs.length > 0 ? (
              <section
                aria-labelledby="cat-faq-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <h2
                  id="cat-faq-heading"
                  className="text-lg font-semibold tracking-tight text-ink sm:text-xl"
                >
                  {t("categoryPage.faqHeading")}
                </h2>

                <div className="mt-5 grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {editorial.faqs.map((faq) => (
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

            {/* Related Guides & Applications */}
            {relatedGuides && relatedGuides.length > 0 ? (
              <section
                aria-labelledby="cat-guides-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <h2
                  id="cat-guides-heading"
                  className="text-lg font-semibold tracking-tight text-ink sm:text-xl"
                >
                  {t("categoryPage.relatedGuidesHeading")}
                </h2>
                <div
                  className={cn(
                    "mt-4 grid gap-3 md:grid-cols-2",
                    relatedGuides.length === 3 || relatedGuides.length === 5
                      ? "lg:grid-cols-3"
                      : "lg:grid-cols-4",
                  )}
                >
                  {relatedGuides.map((guide) => (
                    <Link
                      key={guide.slug}
                      href={localizeHref(locale, `/guides/${guide.slug}`)}
                      className="group flex flex-col justify-between rounded-md border border-border bg-elevated p-4 transition-colors hover:border-accent/50 hover:bg-bg"
                    >
                      <div>
                        <span className="text-[11px] font-semibold text-accent">
                          {guide.topicLabel}
                        </span>
                        <h3 className="mt-1 text-sm font-semibold leading-snug text-ink group-hover:text-accent">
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

            {relatedApplications && relatedApplications.length > 0 ? (
              <section
                aria-labelledby="cat-apps-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <h2
                  id="cat-apps-heading"
                  className="text-lg font-semibold tracking-tight text-ink sm:text-xl"
                >
                  {t("categoryPage.relatedAppsHeading")}
                </h2>
                <div
                  className={cn(
                    "mt-4 grid gap-3 md:grid-cols-2",
                    relatedApplications.length === 3 ||
                      relatedApplications.length === 5
                      ? "lg:grid-cols-3"
                      : "lg:grid-cols-4",
                  )}
                >
                  {relatedApplications.map((app) => {
                    const AppIcon = APPLICATION_ICONS[app.iconKey];
                    return (
                      <Link
                        key={app.slug}
                        href={localizeHref(locale, `/applications/${app.slug}`)}
                        className="group flex flex-col justify-between rounded-md border border-border bg-elevated p-4 transition-colors hover:border-accent/50 hover:bg-bg"
                      >
                        <div>
                          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-accent">
                            <Icon icon={AppIcon} className="h-3.5 w-3.5" />
                            <span>{app.shortLabel}</span>
                          </span>
                          <h3 className="mt-1 text-sm font-semibold leading-snug text-ink group-hover:text-accent">
                            {app.title}
                          </h3>
                          <p className="mt-1.5 line-clamp-2 text-xs leading-5 text-secondary">
                            {app.lead}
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

            {/* CTA Banner */}
            <section
              aria-labelledby="cat-cta-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <h2
                    id="cat-cta-heading"
                    className="text-lg font-semibold tracking-tight text-ink sm:text-xl"
                  >
                    {t("categoryPage.ctaTitle")}
                  </h2>
                  <p className="mt-1.5 text-xs leading-6 text-secondary sm:text-sm">
                    {t("categoryPage.ctaSubtitle")}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                  >
                    <span>{t("categoryPage.ctaContact")}</span>
                    <Icon icon={ArrowRight} className="h-4 w-4" />
                  </button>
                  <a
                    href={phoneHref}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm border border-border bg-elevated px-4 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover"
                  >
                    <Icon icon={Phone} className="h-4 w-4 text-accent" />
                    <span>电话咨询</span>
                  </a>
                </div>
              </div>
            </section>

            {/* Other Categories */}
            {otherGroups.length > 0 ? (
              <section
                aria-labelledby="cat-others-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <h2
                  id="cat-others-heading"
                  className="text-base font-semibold tracking-tight text-ink sm:text-lg"
                >
                  {t("categoryPage.otherCategoriesHeading")}
                </h2>
                <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                  {otherGroups.map((other) => (
                    <Link
                      key={other.id}
                      href={localizeHref(
                        locale,
                        `/products/category/${other.id}`,
                      )}
                      className="group flex items-center justify-between gap-2 rounded-md border border-border bg-elevated px-3.5 py-2.5 transition-colors hover:border-accent/50 hover:bg-bg"
                    >
                      <span className="truncate text-xs font-medium text-ink group-hover:text-accent sm:text-sm">
                        {other.name}
                      </span>
                      <span className="shrink-0 font-mono text-[11px] text-secondary">
                        ({other.count})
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
          subject={group.name}
          onClose={() => setContactOpen(false)}
        />
      ) : null}
    </>
  );
}
