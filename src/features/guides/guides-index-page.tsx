import { ArrowRight, BookOpen, ChevronLeft, Clock } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  breadcrumbJsonLd,
  collectionPageJsonLd,
  PageMeta,
} from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { guidesSeoByLocale } from "@/content/site/seo";
import { GuideCoverVisual } from "@/features/guides/guide-cover-visual";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { GuideIndexData } from "@/types/guide";

type GuidesIndexPageProps = {
  indexData: GuideIndexData;
};

export function GuidesIndexPage({ indexData }: GuidesIndexPageProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const seo = guidesSeoByLocale[locale];
  const pagePath = localizeHref(locale, "/guides");

  const listItems = indexData.guides.map((guide) => ({
    name: guide.title,
    path: localizeHref(locale, `/guides/${guide.slug}`),
    image: guide.coverImage,
  }));

  return (
    <>
      <PageMeta
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={pagePath}
        jsonLd={[
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("nav.guides"), path: pagePath },
          ]),
          collectionPageJsonLd({
            name: t("guides.heading"),
            description: seo.description,
            path: pagePath,
            locale,
            items: listItems,
          }),
        ]}
      />
      <section className="border-b border-border bg-muted pb-12 pt-5 sm:py-12">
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
              {t("guides.summary", { count: indexData.guides.length })}
            </span>
          </div>

          <header className="mt-4 border-b border-border pb-6 sm:mt-6 sm:pb-8">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-accent sm:text-base">
              <Icon icon={BookOpen} className="h-4 w-4" />
              {t("guides.eyebrow")}
            </p>
            <h1 className="display-balance mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl lg:text-4xl">
              {t("guides.heading")}
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm leading-6 text-secondary sm:text-base sm:leading-7">
              {t("guides.intro")}
            </p>
          </header>

          <div className="mt-8 grid gap-5 sm:mt-10 md:grid-cols-2 lg:grid-cols-3">
            {indexData.guides.map((guide, idx) => (
              <Link
                key={guide.slug}
                href={localizeHref(locale, `/guides/${guide.slug}`)}
                className="group flex flex-col overflow-hidden rounded-lg border border-border bg-bg transition-all duration-ui hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-card outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                <GuideCoverVisual
                  coverPair={guide.coverPair}
                  coverQuad={guide.coverQuad}
                  fallbackImage={guide.coverImage}
                  fallbackAlt={guide.title}
                  priority={idx === 0}
                  className="border-b border-border"
                  topLeftBadge={
                    <span className="inline-flex rounded-full border border-border bg-bg/90 px-2.5 py-0.5 text-[11px] font-semibold text-ink shadow-sm backdrop-blur-sm">
                      {guide.topicLabel}
                    </span>
                  }
                />

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <div className="flex items-center gap-3 text-xs text-secondary">
                    <span className="inline-flex items-center gap-1">
                      <Icon icon={Clock} className="h-3.5 w-3.5 text-accent" />
                      {t("guides.readingTime", {
                        minutes: guide.readingMinutes,
                      })}
                    </span>
                    <span className="opacity-40">·</span>
                    <span className="font-mono">{guide.updatedAt}</span>
                  </div>

                  <h2 className="mt-2.5 text-base font-semibold leading-snug text-ink group-hover:text-accent sm:text-lg">
                    {guide.title}
                  </h2>

                  <p className="mt-2 line-clamp-3 flex-1 text-xs leading-6 text-secondary sm:text-sm">
                    {guide.lead}
                  </p>

                  {guide.badges.length > 0 ? (
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {guide.badges.slice(0, 3).map((badge) => (
                        <span
                          key={badge}
                          className="rounded-sm border border-border bg-elevated px-2 py-0.5 text-[11px] font-medium text-secondary"
                        >
                          {badge}
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div className="mt-4 flex items-center justify-between border-t border-border pt-3 text-xs font-semibold text-accent">
                    <span>{t("guides.readGuide")}</span>
                    <Icon
                      icon={ArrowRight}
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
                    />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
