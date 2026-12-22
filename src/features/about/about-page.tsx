import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  Camera,
  ChevronLeft,
  ClipboardCheck,
  FileCheck2,
  HelpCircle,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  aboutPageJsonLd,
  breadcrumbJsonLd,
  faqJsonLd,
  PageMeta,
} from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { MediaGrid, MediaGridFrame } from "@/components/ui/media-grid";
import {
  factoryMapUrl,
  getCompanyAddress,
  getCompanyName,
  site,
} from "@/content/site/company";
import { manufacturing } from "@/content/site/manufacturing";
import { aboutSeoByLocale } from "@/content/site/seo";
import { sampleFreightShortByLocale } from "@/content/site/trade";
import {
  readWorkshopStats,
  WORKSHOP_STAT_ICONS,
} from "@/features/manufacturing/workshop-meta";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { AboutPageContent } from "@/types/site-pages";
import { cn } from "@/utils/cn";
import { mailtoHref, telHref } from "@/utils/contact";
import { webpMediaUrl } from "@/utils/media-url";
import { splitStepLabel } from "@/utils/step-label";

const ABOUT_HERO_PHOTO = "/media/manufacturing/photos/reception.jpg";

const ABOUT_GALLERY_KEYS = [
  "overview2",
  "line2",
  "pack1",
  "warehouse1",
] as const;

const ALL_MANUFACTURING_PHOTOS = manufacturing.photoGroups.flatMap(
  (group) => group.photos,
);

const ABOUT_GALLERY_PHOTOS = ABOUT_GALLERY_KEYS.flatMap((key) => {
  const match = ALL_MANUFACTURING_PHOTOS.find(
    (photo) => photo.captionKey === key,
  );
  return match ? [match] : [];
});

export function AboutPage({ content }: { content: AboutPageContent }) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const seo = aboutSeoByLocale[locale];
  const pagePath = localizeHref(locale, "/about");
  const stats = readWorkshopStats(t("workshop.stats", { returnObjects: true }));
  const companyName = getCompanyName(locale);
  const address = getCompanyAddress(locale);
  const mapHref = factoryMapUrl();

  return (
    <>
      <PageMeta
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={pagePath}
        image={ABOUT_HERO_PHOTO}
        preloadImage={webpMediaUrl(ABOUT_HERO_PHOTO)}
        jsonLd={[
          aboutPageJsonLd({
            name: content.heading,
            description: seo.description,
            path: pagePath,
            locale,
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("nav.about"), path: pagePath },
          ]),
          faqJsonLd(content.faqs),
        ]}
      />

      <article className="border-b border-border bg-muted pb-12 pt-4 sm:py-10">
        <Container wide>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={localizeHref(locale, "/")}
              className="-ml-1 inline-flex items-center gap-1 text-sm font-medium text-secondary transition-colors duration-ui hover:text-ink sm:ml-0"
            >
              <Icon icon={ChevronLeft} className="h-4 w-4" />
              {t("nav.home")}
            </Link>

            <nav
              aria-label={t("productDetail.breadcrumbAria")}
              className="hidden items-center gap-2 text-xs text-secondary sm:inline-flex"
            >
              <Link href={localizeHref(locale, "/")} className="hover:text-ink">
                {t("nav.home")}
              </Link>
              <span className="opacity-40">/</span>
              <span className="font-medium text-ink">{t("nav.about")}</span>
            </nav>
          </div>

          <div className="mt-4 space-y-6 sm:mt-6 sm:space-y-8">
            {/* Hero */}
            <header className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8">
              <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-8">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent sm:text-sm">
                    <Icon icon={Building2} className="h-4 w-4" />
                    {content.eyebrow}
                  </p>
                  <h1 className="display-balance mt-2.5 text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-3xl lg:text-4xl">
                    {content.heading}
                  </h1>
                  <p className="mt-3 text-sm leading-6 text-secondary sm:text-base sm:leading-7">
                    {content.lead}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {content.badges.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center rounded-sm border border-accent/20 bg-accent-soft px-2.5 py-1 text-xs font-medium text-accent"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center">
                    <Link
                      href={localizeHref(locale, "/contact")}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                    >
                      <span>{content.ctaPrimary}</span>
                      <Icon icon={ArrowRight} className="h-4 w-4" />
                    </Link>
                    <Link
                      href={localizeHref(locale, "/capabilities")}
                      className="inline-flex h-11 items-center justify-center rounded-sm border border-border bg-elevated px-4 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-bg"
                    >
                      {content.ctaSecondary}
                    </Link>
                  </div>
                  <p className="mt-3 text-xs leading-5 text-secondary">
                    {sampleFreightShortByLocale[locale]}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="overflow-hidden rounded-md border border-border bg-muted">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={webpMediaUrl(ABOUT_HERO_PHOTO)}
                      alt={content.heroPhotoAlt}
                      width={866}
                      height={484}
                      loading="eager"
                      {...({ fetchpriority: "high" } as Record<string, string>)}
                      className="aspect-[3/2] h-full w-full object-cover"
                    />
                  </div>
                  <ul className="grid grid-cols-3 gap-2">
                    {stats.map((stat, index) => (
                      <li
                        key={stat.label}
                        className="rounded-md border border-border bg-elevated px-2.5 py-2.5 text-center sm:px-3"
                      >
                        <p className="inline-flex items-baseline justify-center gap-0.5 text-lg font-semibold leading-none tracking-[-0.03em] text-ink tabular-nums sm:text-xl">
                          <span>{stat.value}</span>
                          {stat.unit ? (
                            <span className="text-xs font-medium text-accent">
                              {stat.unit}
                            </span>
                          ) : null}
                        </p>
                        <p className="mt-1 flex items-center justify-center gap-1 text-[11px] leading-4 text-secondary">
                          {WORKSHOP_STAT_ICONS[index] ? (
                            <Icon
                              icon={WORKSHOP_STAT_ICONS[index]}
                              className="hidden h-3 w-3 shrink-0 text-accent sm:inline"
                            />
                          ) : null}
                          <span className="truncate">{stat.label}</span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </header>

            {/* 01 / Verified Entity & Independent Converter */}
            <section
              aria-labelledby="about-entity-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                  <Icon icon={ShieldCheck} className="h-3.5 w-3.5" />
                  {content.entityLabel}
                </p>
                <h2
                  id="about-entity-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.entityHeading}
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-secondary">
                  {content.entityLead}
                </p>
              </div>

              <div className="mt-6 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
                <div className="rounded-md border border-border bg-elevated p-4 sm:p-5">
                  <dl className="divide-y divide-border text-sm">
                    {content.entityFacts.map((fact) => (
                      <div
                        key={fact.label}
                        className="grid gap-1 py-2.5 first:pt-0 last:pb-0 sm:grid-cols-[10.5rem_1fr] sm:gap-4"
                      >
                        <dt className="text-xs font-medium text-secondary">
                          {fact.label}
                        </dt>
                        <dd className="text-sm font-medium text-ink">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                    <div className="grid gap-1 py-2.5 sm:grid-cols-[10.5rem_1fr] sm:gap-4">
                      <dt className="inline-flex items-center gap-1 text-xs font-medium text-secondary">
                        <Icon
                          icon={MapPin}
                          className="h-3.5 w-3.5 text-accent"
                        />
                        {t("contact.address")}
                      </dt>
                      <dd className="space-y-1.5 text-xs leading-5 text-ink sm:text-sm">
                        <p>{address}</p>
                        <a
                          href={mapHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-7 items-center gap-1 font-medium text-accent hover:text-accent-hover"
                        >
                          <span>{t("contact.openMap")}</span>
                          <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                        </a>
                      </dd>
                    </div>
                    <div className="grid gap-1 py-2.5 last:pb-0 sm:grid-cols-[10.5rem_1fr] sm:gap-4">
                      <dt className="inline-flex items-center gap-1 text-xs font-medium text-secondary">
                        <Icon icon={Mail} className="h-3.5 w-3.5 text-accent" />
                        {t("contact.email")} / {t("contact.phone")}
                      </dt>
                      <dd className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-ink sm:text-sm">
                        <a
                          href={mailtoHref(site.contact.email)}
                          className="inline-flex min-h-7 items-center gap-1 hover:text-accent"
                        >
                          {site.contact.email}
                        </a>
                        {site.contact.phones[0] ? (
                          <a
                            href={telHref(site.contact.phones[0])}
                            className="inline-flex min-h-7 items-center gap-1 font-mono hover:text-accent"
                          >
                            <Icon
                              icon={Phone}
                              className="h-3.5 w-3.5 text-accent"
                            />
                            {site.contact.phones[0]}
                          </a>
                        ) : null}
                      </dd>
                    </div>
                  </dl>
                  <p className="mt-4 rounded-sm border border-border bg-bg p-3 text-xs leading-5 text-secondary">
                    {content.entityDisclaimer}
                  </p>
                </div>

                <div className="grid gap-3">
                  {content.pillars.map((pillar, idx) => (
                    <div
                      key={pillar.title}
                      className="rounded-md border border-border bg-elevated p-4 sm:p-5"
                    >
                      <p className="font-mono text-xs font-semibold text-accent">
                        0{idx + 1}
                      </p>
                      <h3 className="mt-1.5 text-sm font-semibold text-ink sm:text-base">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-secondary sm:text-sm">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 02 / 4-Step In-House QC & Traceability */}
            <section
              aria-labelledby="about-qc-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                  <Icon icon={ClipboardCheck} className="h-3.5 w-3.5" />
                  {content.qcLabel}
                </p>
                <h2
                  id="about-qc-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.qcHeading}
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-secondary">
                  {content.qcLead}
                </p>
              </div>

              <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {content.qcSteps.map((item) => {
                  const { code, title } = splitStepLabel(item.step);
                  return (
                    <li
                      key={item.step}
                      className="flex flex-col rounded-md border border-border bg-elevated p-4 sm:p-5"
                    >
                      {code ? (
                        <p className="font-mono text-xs font-semibold text-accent">
                          {code}
                        </p>
                      ) : null}
                      <h3
                        className={cn(
                          "text-sm font-semibold leading-snug text-ink sm:text-base",
                          code && "mt-2",
                        )}
                      >
                        {title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-6 text-secondary sm:text-sm">
                        {item.detail}
                      </p>
                    </li>
                  );
                })}
              </ol>

              <div className="mt-6 border-t border-border pt-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                    <Icon icon={Camera} className="h-4 w-4 text-accent" />
                    {content.galleryHeading}
                  </h3>
                  <Link
                    href={localizeHref(locale, "/capabilities")}
                    className="inline-flex min-h-8 items-center gap-1 text-xs font-semibold text-accent hover:text-accent-hover sm:text-sm"
                  >
                    <span>{content.galleryCta}</span>
                    <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <MediaGrid columnsDesktop={4} className="gap-2.5 sm:gap-4">
                  {ABOUT_GALLERY_PHOTOS.map((photo) => {
                    const caption = t(`workshop.captions.${photo.captionKey}`);
                    return (
                      <MediaGridFrame
                        key={photo.src}
                        className="bg-muted shadow-none"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={webpMediaUrl(photo.src)}
                          alt={`${companyName} · ${caption}`}
                          width={1200}
                          height={1200}
                          loading="lazy"
                          decoding="async"
                          className="media-cover"
                        />
                        <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f1419]/80 via-[#0f1419]/35 to-transparent px-2.5 pb-2 pt-7 sm:px-3 sm:pb-2.5 sm:pt-8">
                          <span className="block truncate text-[11px] font-medium leading-snug text-white drop-shadow-sm sm:text-xs">
                            {caption}
                          </span>
                        </span>
                      </MediaGridFrame>
                    );
                  })}
                </MediaGrid>
              </div>
            </section>

            {/* 03 / Upstream Raw-Material Compliance Matrix */}
            <section
              aria-labelledby="about-compliance-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                  <Icon icon={FileCheck2} className="h-3.5 w-3.5" />
                  {content.complianceLabel}
                </p>
                <h2
                  id="about-compliance-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.complianceHeading}
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-secondary">
                  {content.complianceLead}
                </p>
              </div>

              <div className="mt-6 overflow-x-auto rounded-md border border-border">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
                  <caption className="sr-only">
                    {content.complianceHeading}
                  </caption>
                  <thead>
                    <tr className="border-b border-border bg-elevated text-xs font-semibold text-ink">
                      <th scope="col" className="px-4 py-3">
                        {content.complianceColumns[0]}
                      </th>
                      <th scope="col" className="px-4 py-3">
                        {content.complianceColumns[1]}
                      </th>
                      <th scope="col" className="px-4 py-3">
                        {content.complianceColumns[2]}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border bg-bg">
                    {content.complianceRows.map((row) => (
                      <tr key={row.material} className="align-top">
                        <th
                          scope="row"
                          className="px-4 py-3 font-medium text-ink"
                        >
                          {row.material}
                        </th>
                        <td className="px-4 py-3 leading-6 text-secondary">
                          {row.docs}
                        </td>
                        <td className="px-4 py-3 text-secondary">
                          {row.notes}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 flex flex-col gap-3 rounded-md border border-border bg-elevated p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-5 text-secondary sm:max-w-3xl">
                  {content.complianceNote}
                </p>
                <Link
                  href={localizeHref(locale, "/contact")}
                  className="inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-sm bg-accent px-4 text-xs font-medium text-white transition-colors duration-ui hover:bg-accent-hover sm:text-sm"
                >
                  <span>{content.complianceCta}</span>
                  <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                </Link>
              </div>
            </section>

            {/* 04 / FAQ */}
            <section
              aria-labelledby="about-faq-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                  <Icon icon={HelpCircle} className="h-3.5 w-3.5" />
                  {content.faqsLabel}
                </p>
                <h2
                  id="about-faq-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.faqsHeading}
                </h2>
              </div>

              <dl className="mt-6 space-y-3">
                {content.faqs.map((faq) => (
                  <div
                    key={faq.question}
                    className="rounded-md border border-border bg-elevated p-4 sm:p-5"
                  >
                    <dt className="text-sm font-semibold text-ink sm:text-base">
                      {faq.question}
                    </dt>
                    <dd className="mt-1.5 text-xs leading-6 text-secondary sm:text-sm">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* 05 / Bottom CTA */}
            <section className="rounded-lg border border-accent/25 bg-accent-soft/60 p-6 text-center sm:p-8">
              <p className="font-mono text-xs font-semibold text-accent">
                {content.ctaLabel}
              </p>
              <h2 className="display-balance mx-auto mt-2 max-w-2xl text-xl font-semibold tracking-tight text-ink sm:text-2xl">
                {content.ctaHeading}
              </h2>
              <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-secondary">
                {content.ctaSubtitle}
              </p>
              <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row sm:items-center">
                <Link
                  href={localizeHref(locale, "/contact")}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                >
                  <span>{content.ctaPrimary}</span>
                  <Icon icon={ArrowRight} className="h-4 w-4" />
                </Link>
                <Link
                  href={localizeHref(locale, "/products")}
                  className="inline-flex h-11 items-center justify-center rounded-sm border border-border bg-bg px-5 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover"
                >
                  {content.ctaCatalog}
                </Link>
              </div>
            </section>
          </div>
        </Container>
      </article>
    </>
  );
}
