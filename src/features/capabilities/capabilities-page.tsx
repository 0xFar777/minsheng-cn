import {
  ArrowRight,
  Camera,
  ChevronLeft,
  Cpu,
  Factory,
  MessageCircle,
  Video,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  PageMeta,
  serviceJsonLd,
  videoObjectJsonLd,
} from "@/components/seo/page-meta";
import { ContactModal } from "@/components/ui/contact-modal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import type { DeliveryMatrixContent } from "@/content/site/delivery-matrix";
import { capabilitiesSeoByLocale } from "@/content/site/seo";
import { drawingReviewNoteByLocale } from "@/content/site/trade";
import { APPLICATION_ICONS } from "@/features/applications/application-icons";
import { DeliveryMatrixCard } from "@/features/capabilities/delivery-matrix-card";
import { WorkshopPhotoGallery } from "@/features/manufacturing/workshop-gallery";
import {
  readWorkshopStats,
  WORKSHOP_STAT_ICONS,
} from "@/features/manufacturing/workshop-meta";
import { useLocale } from "@/i18n";
import { localeHtmlLang, localizeHref } from "@/i18n/config";
import type { CapabilitiesCasePreview } from "@/types/application";
import type { CapabilitiesPageContent } from "@/types/site-pages";
import { cn } from "@/utils/cn";
import { mediaUrl, webpMediaUrl } from "@/utils/media-url";
import { splitStepLabel } from "@/utils/step-label";

export function CapabilitiesPage({
  content,
  deliveryMatrix,
  casePreviews,
}: {
  content: CapabilitiesPageContent;
  deliveryMatrix: DeliveryMatrixContent;
  casePreviews: readonly CapabilitiesCasePreview[];
}) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const seo = capabilitiesSeoByLocale[locale];
  const pagePath = localizeHref(locale, "/capabilities");
  const stats = readWorkshopStats(t("workshop.stats", { returnObjects: true }));
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <>
      <PageMeta
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={pagePath}
        jsonLd={[
          serviceJsonLd({
            name: content.heading,
            description: seo.description,
            path: pagePath,
            locale,
            serviceTypes: deliveryMatrix.rows.map((row) => row.format),
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("nav.manufacturing"), path: pagePath },
          ]),
          faqJsonLd(content.faqs),
          ...content.processes.map((proc) =>
            proc.video && proc.poster
              ? videoObjectJsonLd({
                  id: proc.id,
                  name: `${content.processesHeading} · ${proc.title}`,
                  description: proc.description ?? content.processesLead,
                  contentUrl: proc.video,
                  thumbnailUrl: proc.poster,
                  uploadDate: proc.uploadDate ?? "2026-12-16T09:00:00+08:00",
                  duration: proc.duration,
                  inLanguage: localeHtmlLang(locale),
                  pagePath,
                })
              : undefined,
          ),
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
              <span className="font-medium text-ink">
                {t("nav.manufacturing")}
              </span>
            </nav>
          </div>

          <div className="mt-4 space-y-6 sm:mt-6 sm:space-y-8">
            {/* Hero */}
            <header className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8">
              <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center lg:gap-8">
                <div>
                  <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent sm:text-sm">
                    <Icon icon={Factory} className="h-4 w-4" />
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
                        className="inline-flex items-center rounded-sm border border-border bg-elevated px-2.5 py-1 text-xs font-medium text-ink"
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
                      href={localizeHref(locale, "/products")}
                      className="inline-flex h-11 items-center justify-center rounded-sm border border-border bg-elevated px-4 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-bg"
                    >
                      {content.ctaSecondary}
                    </Link>
                  </div>
                </div>

                {/* Factory Metrics */}
                <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                  {stats.map((stat, index) => (
                    <li
                      key={stat.label}
                      className="flex items-center gap-3.5 rounded-md border border-border bg-elevated px-4 py-3.5 sm:flex-col sm:items-center sm:justify-center sm:gap-2.5 sm:px-3 sm:py-4 sm:text-center lg:flex-row lg:items-center lg:justify-start lg:gap-4 lg:px-5 lg:py-4 lg:text-left"
                    >
                      {WORKSHOP_STAT_ICONS[index] ? (
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent">
                          <Icon
                            icon={WORKSHOP_STAT_ICONS[index]}
                            className="h-5 w-5"
                          />
                        </span>
                      ) : null}
                      <div className="min-w-0">
                        <p className="inline-flex items-baseline gap-1 text-2xl font-semibold leading-none tracking-[-0.03em] text-ink tabular-nums">
                          <span>{stat.value}</span>
                          {stat.unit ? (
                            <span className="text-sm font-medium text-accent">
                              {stat.unit}
                            </span>
                          ) : null}
                        </p>
                        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5 text-xs text-secondary sm:justify-center sm:text-sm lg:justify-start">
                          <span>{stat.label}</span>
                          {stat.note ? (
                            <span className="font-medium text-accent">
                              · {stat.note}
                            </span>
                          ) : null}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </header>

            {/* 01 / Live Production Lines */}
            <section
              aria-labelledby="cap-processes-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-medium text-accent">
                  {content.processesLabel}
                </p>
                <h2
                  id="cap-processes-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.processesHeading}
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-secondary">
                  {content.processesLead}
                </p>
              </div>

              <div className="mt-6 -mx-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-5 pb-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
                {content.processes.map((proc, idx) => (
                  <article
                    key={proc.id}
                    id={proc.id}
                    className="flex w-[72vw] max-w-[268px] shrink-0 snap-center flex-col overflow-hidden rounded-md border border-border bg-elevated sm:w-auto sm:max-w-none"
                  >
                    {proc.video ? (
                      <div className="relative aspect-[9/16] w-full overflow-hidden border-b border-border bg-[#0f1419]">
                        <video
                          src={mediaUrl(proc.video)}
                          poster={
                            proc.poster ? webpMediaUrl(proc.poster) : undefined
                          }
                          controls
                          playsInline
                          preload="metadata"
                          width={450}
                          height={800}
                          aria-label={proc.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="fine-dots flex aspect-[9/16] w-full flex-col items-center justify-center border-b border-border bg-muted/75 p-5 text-center">
                        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-elevated text-accent shadow-sm">
                          <Icon icon={Video} className="h-5 w-5" />
                        </span>
                        <span className="mt-3 text-xs font-medium text-secondary sm:text-sm">
                          {content.videoPendingLabel}
                        </span>
                        <span className="mt-1 font-mono text-[11px] tracking-[0.06em] text-secondary/75">
                          {String(idx + 1).padStart(2, "0")} /{" "}
                          {String(content.processes.length).padStart(2, "0")} ·
                          9:16
                        </span>
                      </div>
                    )}
                    <div className="flex flex-1 flex-col px-3.5 py-3 sm:px-4 sm:py-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-semibold leading-snug text-ink">
                          {proc.title}
                        </h3>
                        <span className="font-mono text-xs font-medium text-accent">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 02 / Delivery Formats Matrix */}
            <section
              aria-labelledby="cap-delivery-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-medium text-accent">
                  {content.deliveryLabel}
                </p>
                <h2
                  id="cap-delivery-heading"
                  className="display-balance mt-1.5 scroll-mt-20 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.deliveryHeading}
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-secondary">
                  {content.deliveryLead}
                </p>
              </div>

              <DeliveryMatrixCard content={deliveryMatrix} />
            </section>

            {/* 03 / Closed-Loop Workflow */}
            <section
              aria-labelledby="cap-workflow-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-medium text-accent">
                  {content.workflowLabel}
                </p>
                <h2
                  id="cap-workflow-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.workflowHeading}
                </h2>
              </div>

              <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {content.workflowSteps.map((item) => {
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
            </section>

            {/* 04 / 16 Real Workshop Photos */}
            <section
              aria-labelledby="cap-gallery-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                  <Icon icon={Camera} className="h-3.5 w-3.5" />
                  {content.galleryLabel}
                </p>
                <h2
                  id="cap-gallery-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.galleryHeading}
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-sm text-secondary">
                  {content.galleryLead}
                </p>
              </div>

              <WorkshopPhotoGallery variant="capabilities" />
            </section>

            {/* 05 / Industry Case Previews */}
            {casePreviews.length > 0 ? (
              <section
                aria-labelledby="cap-cases-heading"
                className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
              >
                <div className="mx-auto max-w-3xl text-center">
                  <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                    <Icon icon={Cpu} className="h-3.5 w-3.5" />
                    {t("applications.capabilitiesCasesLabel")}
                  </p>
                  <h2
                    id="cap-cases-heading"
                    className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                  >
                    {t("applications.capabilitiesCasesHeading")}
                  </h2>
                  <p className="mx-auto mt-2 max-w-2xl text-sm leading-6 text-secondary">
                    {t("applications.capabilitiesCasesLead")}
                  </p>
                </div>

                <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {casePreviews.map((item) => {
                    const AppIcon = APPLICATION_ICONS[item.iconKey];
                    return (
                      <Link
                        key={item.slug}
                        href={`${localizeHref(locale, `/applications/${item.slug}`)}#case-study`}
                        className="group flex flex-col justify-between rounded-md border border-border bg-elevated p-4 transition-colors duration-ui hover:border-accent/50 hover:bg-bg sm:p-5"
                      >
                        <div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                              <Icon icon={AppIcon} className="h-3.5 w-3.5" />
                              <span>{item.shortLabel}</span>
                            </span>
                            <span className="rounded-sm border border-border bg-bg px-2 py-0.5 text-[11px] font-medium text-secondary">
                              {item.marketTag}
                            </span>
                          </div>
                          <h3 className="mt-2.5 text-sm font-semibold leading-snug text-ink group-hover:text-accent sm:text-base">
                            {item.title}
                          </h3>
                          <p className="mt-2 line-clamp-3 text-xs leading-6 text-secondary sm:text-sm">
                            {item.summary}
                          </p>
                        </div>
                        <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                          <span>{t("applications.capabilitiesCaseLink")}</span>
                          <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                        </span>
                      </Link>
                    );
                  })}
                </div>
              </section>
            ) : null}

            {/* 06 / FAQ */}
            <section
              aria-labelledby="cap-faq-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-medium text-accent">
                  {content.faqsLabel}
                </p>
                <h2
                  id="cap-faq-heading"
                  className="display-balance mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.faqsHeading}
                </h2>
              </div>
              <div className="mt-5 grid gap-3 sm:mt-6 sm:gap-4 md:grid-cols-2">
                {content.faqs.map((faq) => (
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

            {/* Bottom CTA */}
            <section
              aria-labelledby="cap-cta-heading"
              className="rounded-lg border border-border bg-bg p-5 sm:p-7 lg:p-8"
            >
              <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
                <div className="max-w-2xl">
                  <p className="font-mono text-xs font-medium text-accent">
                    {content.ctaLabel}
                  </p>
                  <h2
                    id="cap-cta-heading"
                    className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                  >
                    {content.ctaHeading}
                  </h2>
                  <p className="mt-2 text-sm leading-6 text-secondary">
                    {content.ctaSubtitle}
                  </p>
                  <p className="mt-2 text-xs leading-5 text-secondary">
                    {drawingReviewNoteByLocale[locale]}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                  >
                    <Icon icon={MessageCircle} className="h-4 w-4" />
                    <span>{t("productDetail.ctaOpenContact")}</span>
                  </button>
                  <Link
                    href={localizeHref(locale, "/contact")}
                    className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm border border-border bg-elevated px-4 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover"
                  >
                    <span>{content.ctaPrimary}</span>
                    <Icon icon={ArrowRight} className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </Container>
      </article>

      {contactOpen ? (
        <ContactModal
          subject={content.heading}
          onClose={() => setContactOpen(false)}
        />
      ) : null}
    </>
  );
}
