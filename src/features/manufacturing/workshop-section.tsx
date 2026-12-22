import { ArrowRight, Camera, Factory } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { WorkshopPhotoGallery } from "@/features/manufacturing/workshop-gallery";
import {
  readWorkshopStats,
  WORKSHOP_STAT_ICONS,
} from "@/features/manufacturing/workshop-meta";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import { cn } from "@/utils/cn";

export function WorkshopSection() {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const stats = readWorkshopStats(t("workshop.stats", { returnObjects: true }));

  return (
    <section
      id="manufacturing"
      className="relative scroll-mt-16 overflow-hidden border-b border-border py-12 sm:py-section"
    >
      <div className="fine-dots pointer-events-none absolute inset-y-0 right-0 -z-10 w-1/2 opacity-30 [mask-image:linear-gradient(to_left,black,transparent)]" />
      <Container wide>
        <Reveal>
          <header className="text-center">
            <p className="font-mono text-xs text-secondary">
              {t("workshop.eyebrow")}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-ink sm:mt-3 sm:text-lg">
              <Icon icon={Factory} className="text-accent" />
              {t("workshop.kicker")}
            </p>
            <h2 className="display-balance mx-auto mt-3 max-w-3xl text-2xl font-medium leading-tight tracking-[-0.03em] text-ink sm:mt-8 sm:text-3xl lg:text-4xl">
              {t("workshop.heading")}
            </h2>
            <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-6 text-secondary sm:mt-5 sm:text-base sm:leading-7">
              {t("workshop.intro")}
            </p>
          </header>
        </Reveal>

        <Reveal delay={80} className="mt-7 sm:mt-12">
          <ul className="grid grid-cols-3 divide-x divide-border overflow-hidden rounded-lg border border-border bg-elevated sm:divide-x-0">
            {stats.map((stat, index) => (
              <li
                key={stat.label}
                className={cn(
                  "flex flex-col items-center gap-2 px-2 py-4 text-center sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-5 sm:text-left",
                  index > 0 && "sm:border-l sm:border-border",
                )}
              >
                {WORKSHOP_STAT_ICONS[index] ? (
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent sm:h-11 sm:w-11">
                    <Icon
                      icon={WORKSHOP_STAT_ICONS[index]}
                      className="h-4 w-4 sm:h-5 sm:w-5"
                    />
                  </span>
                ) : null}
                <div className="min-w-0">
                  <p className="text-xl font-semibold leading-none tracking-[-0.04em] text-ink sm:text-3xl">
                    {stat.value}
                    {stat.unit ? (
                      <span className="ml-0.5 text-xs font-medium text-accent sm:ml-1 sm:text-base">
                        {stat.unit}
                      </span>
                    ) : null}
                  </p>
                  <p className="mt-1 flex items-baseline justify-center gap-2 text-xs sm:mt-1.5 sm:justify-start sm:text-sm">
                    <span className="text-secondary">{stat.label}</span>
                    {stat.note ? (
                      <span className="hidden text-accent sm:inline">
                        {stat.note}
                      </span>
                    ) : null}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={120} className="mt-8 sm:mt-14">
          <p className="mb-4 inline-flex w-full items-center justify-center gap-2 text-sm font-semibold text-ink sm:mb-8">
            <Icon icon={Camera} className="text-accent" />
            {t("workshop.photos")}
          </p>

          <WorkshopPhotoGallery variant="home" />

          <div className="mt-8 flex justify-center sm:mt-10">
            <Link
              href={localizeHref(locale, "/capabilities")}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border bg-bg px-6 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <span>{t("workshop.viewCapabilities")}</span>
              <Icon icon={ArrowRight} className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
