import { ArrowRight, ChevronLeft, Layers } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
  PageMeta,
} from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { applicationsSeoByLocale } from "@/content/site/seo";
import { sampleFreightShortByLocale } from "@/content/site/trade";
import { APPLICATION_ICONS } from "@/features/applications/application-icons";
import { GuideCoverVisual } from "@/features/guides/guide-cover-visual";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { ApplicationIndexData } from "@/types/application";

type ApplicationsIndexPageProps = {
  indexData: ApplicationIndexData;
};

export function ApplicationsIndexPage({
  indexData,
}: ApplicationsIndexPageProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const seo = applicationsSeoByLocale[locale];
  const pagePath = localizeHref(locale, "/applications");

  const listItems = indexData.applications.map((app) => ({
    name: app.title,
    path: localizeHref(locale, `/applications/${app.slug}`),
    image: app.coverImage,
  }));

  return (
    <>
      <PageMeta
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={pagePath}
        jsonLd={[
          collectionPageJsonLd({
            name: t("applications.heading"),
            description: seo.description,
            path: pagePath,
            locale,
            items: listItems,
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("nav.applications"), path: pagePath },
          ]),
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
            <span className="font-mono text-xs text-secondary">
              {t("applications.summary", {
                count: indexData.applications.length,
              })}
            </span>
          </div>

          {/* Centered Hero */}
          <header className="mt-4 rounded-lg border border-border bg-bg p-5 text-center sm:mt-6 sm:p-7 lg:px-10 lg:py-9">
            <p className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-accent sm:text-sm">
              <Icon icon={Layers} className="h-4 w-4" />
              {t("applications.eyebrow")}
            </p>
            <h1 className="display-balance mx-auto mt-2.5 max-w-3xl text-2xl font-semibold leading-tight tracking-[-0.03em] text-ink sm:text-3xl lg:text-4xl">
              {t("applications.heading")}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-secondary sm:text-base sm:leading-7">
              {t("applications.intro")}
            </p>
          </header>

          {/* 5 Industry Solution Cards */}
          <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {indexData.applications.map((app, idx) => {
              const AppIcon = APPLICATION_ICONS[app.iconKey];
              return (
                <Link
                  key={app.slug}
                  href={localizeHref(locale, `/applications/${app.slug}`)}
                  className="group flex flex-col overflow-hidden rounded-lg border border-border bg-bg transition-all duration-ui hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-card outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <GuideCoverVisual
                    coverQuad={app.coverQuad}
                    fallbackImage={app.coverImage}
                    fallbackAlt={app.title}
                    priority={idx === 0}
                    className="border-b border-border"
                    topLeftBadge={
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-bg/92 px-2.5 py-0.5 text-[11px] font-semibold text-ink shadow-sm backdrop-blur-sm">
                        <Icon icon={AppIcon} className="h-3 w-3 text-accent" />
                        <span>{app.shortLabel}</span>
                      </span>
                    }
                  />

                  <div className="flex flex-1 flex-col p-5">
                    <h2 className="text-base font-semibold leading-snug text-ink group-hover:text-accent sm:text-lg">
                      {app.title}
                    </h2>
                    <p className="mt-2 line-clamp-3 flex-1 text-xs leading-6 text-secondary sm:text-sm">
                      {app.lead}
                    </p>

                    {app.badges.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {app.badges.slice(0, 3).map((badge) => (
                          <span
                            key={badge}
                            className="rounded-sm border border-border bg-elevated px-2 py-0.5 text-[11px] font-medium text-secondary"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    ) : null}

                    <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs">
                      <span className="font-mono text-secondary">
                        {t("applications.productCount", {
                          count: app.productCount,
                        })}
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-accent">
                        <span>{t("applications.exploreIndustry")}</span>
                        <Icon
                          icon={ArrowRight}
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Bottom Cross-Link CTA */}
          <section
            aria-labelledby="apps-index-cta-heading"
            className="mt-6 rounded-lg border border-border bg-bg p-5 sm:mt-8 sm:p-7 lg:p-8"
          >
            <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium text-accent">
                  {t("applications.indexCtaLabel")}
                </p>
                <h2
                  id="apps-index-cta-heading"
                  className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {t("applications.indexCtaHeading")}
                </h2>
                <p className="mt-2 text-sm leading-6 text-secondary">
                  {t("applications.indexCtaSubtitle")}
                </p>
                <p className="mt-1.5 text-xs font-medium text-accent">
                  {sampleFreightShortByLocale[locale]}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center lg:shrink-0">
                <Link
                  href={localizeHref(locale, "/contact")}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                >
                  <span>{t("applications.ctaButton")}</span>
                  <Icon icon={ArrowRight} className="h-4 w-4" />
                </Link>
                <Link
                  href={localizeHref(locale, "/capabilities")}
                  className="inline-flex h-11 items-center justify-center rounded-sm border border-border bg-elevated px-4 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover"
                >
                  {t("applications.ctaCapabilities")}
                </Link>
              </div>
            </div>
          </section>
        </Container>
      </article>
    </>
  );
}
