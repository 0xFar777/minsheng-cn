import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Factory,
  Flame,
  FlaskConical,
  LayoutGrid,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/ui/contact-modal";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { getProductIds } from "@/content/products/catalog";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import { cn } from "@/utils/cn";
import { webpMediaUrl } from "@/utils/media-url";

const HERO_FACTORY_PHOTO = "/media/manufacturing/photos/reception.jpg";
const TOTAL_PRODUCTS = getProductIds().length;

type HeroHotItem = {
  id: string;
  name: string;
  photo: string;
};

type HeroMetric = { value: string; label: string };

function readMetrics(value: unknown): HeroMetric[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    if (typeof row.value !== "string" || typeof row.label !== "string")
      return [];
    return [{ value: row.value, label: row.label }];
  });
}

function readHighlights(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.filter((item): item is string => typeof item === "string");
}

export function Hero({
  hotItems: rawHotItems,
}: {
  hotItems: readonly HeroHotItem[];
}) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const [contactOpen, setContactOpen] = useState(false);
  const [introExpanded, setIntroExpanded] = useState(false);
  const metrics = readMetrics(t("hero.metrics", { returnObjects: true }));
  const highlights = readHighlights(
    t("hero.mobileHighlights", { returnObjects: true }),
  );
  const hotItems = rawHotItems.map((item) => ({
    id: item.id,
    photo: item.photo,
    label: item.name,
  }));

  return (
    <section
      id="top"
      className="relative isolate scroll-mt-16 overflow-hidden border-b border-border"
    >
      <div className="page-grid pointer-events-none absolute inset-0 -z-20" />
      <div className="hero-glow pointer-events-none absolute left-1/3 top-0 -z-10 h-[34rem] w-[60rem] rounded-full bg-[radial-gradient(ellipse,rgba(94,106,210,0.14),transparent_68%)]" />

      <Container wide className="py-6 sm:py-14 lg:py-16">
        <div className="flex flex-col gap-5 lg:grid lg:grid-cols-[1.08fr_0.92fr] lg:items-stretch lg:gap-12">
          <div className="contents lg:relative lg:block lg:h-0 lg:min-h-full lg:min-w-0">
            <div className="contents lg:absolute lg:inset-0 lg:flex lg:flex-col lg:justify-center">
              <div className="order-1 text-center lg:order-none lg:shrink-0">
                <div className="motion-in inline-flex max-w-full flex-wrap items-center gap-2 rounded-full border border-border bg-bg/85 px-3 py-1 shadow-sm backdrop-blur sm:px-3.5 sm:py-1.5">
                  <span className="pulse-dot h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="text-xs font-semibold tracking-wide text-ink">
                    {t("site.slogan")}
                  </span>
                  <span className="hidden h-3 w-px bg-border sm:inline-block" />
                  <span className="hidden text-xs text-secondary sm:inline">
                    {t("hero.location")}
                  </span>
                </div>

                <h1
                  className="motion-in mt-3.5 whitespace-pre-line text-[clamp(1.75rem,0.85rem+2.15vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.04em] text-ink sm:mt-5"
                  style={{ animationDelay: "70ms" }}
                >
                  {t("site.heroTitle")}
                </h1>

                {highlights.length > 0 ? (
                  <ul
                    className="motion-in mt-3 flex flex-wrap justify-center gap-1.5 lg:hidden"
                    style={{ animationDelay: "100ms" }}
                  >
                    {highlights.map((item) => (
                      <li
                        key={item}
                        className="inline-flex items-center gap-1 rounded-full border border-accent/20 bg-accent-soft/75 px-2.5 py-0.5 text-[11px] font-medium text-ink"
                      >
                        <Icon
                          icon={CheckCircle2}
                          className="h-3 w-3 text-accent"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <div
                className="detail-scroll motion-in order-5 rounded-lg border border-border bg-bg/80 p-3.5 text-[13px] leading-6 text-secondary shadow-sm backdrop-blur-sm sm:p-5 sm:text-[14.5px] sm:leading-7 lg:order-none lg:mt-5 lg:min-h-0 lg:overflow-y-auto lg:overscroll-contain"
                style={{ animationDelay: "130ms" }}
              >
                <div className="space-y-2.5 sm:space-y-3">
                  <p
                    className={cn(
                      "text-ink/90",
                      !introExpanded && "line-clamp-3 lg:line-clamp-none",
                    )}
                  >
                    {t("hero.introLead")}
                  </p>
                  <p className={cn(!introExpanded && "hidden lg:block")}>
                    {t("hero.introDetail")}
                  </p>
                </div>
                <button
                  type="button"
                  aria-expanded={introExpanded}
                  onClick={() => setIntroExpanded((open) => !open)}
                  className="mt-2.5 inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors duration-ui hover:text-accent-hover lg:hidden"
                >
                  {introExpanded
                    ? t("hero.collapseIntro")
                    : t("hero.expandIntro")}
                  <Icon
                    icon={introExpanded ? ChevronUp : ChevronDown}
                    className="h-3.5 w-3.5"
                  />
                </button>
              </div>

              <div
                className="motion-in order-3 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3 lg:order-none lg:mt-6 lg:shrink-0"
                style={{ animationDelay: "200ms" }}
              >
                <Button
                  href={localizeHref(locale, "/#products")}
                  className="w-full gap-1.5 px-3 text-[13px] sm:w-auto sm:gap-2 sm:px-5 sm:text-sm"
                >
                  <Icon icon={LayoutGrid} className="h-4 w-4 shrink-0" />
                  <span className="truncate">{t("hero.explore")}</span>
                </Button>
                <button
                  type="button"
                  onClick={() => setContactOpen(true)}
                  className="inline-flex h-11 w-full items-center justify-center gap-1.5 rounded-sm border border-border bg-bg px-3 text-[13px] font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-muted/70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:w-auto sm:gap-2 sm:px-5 sm:text-sm"
                >
                  <Icon
                    icon={FlaskConical}
                    className="h-4 w-4 shrink-0 text-accent"
                  />
                  <span className="truncate">{t("hero.sampleCta")}</span>
                </button>
                <Link
                  href={localizeHref(locale, "/capabilities")}
                  className="hidden h-11 items-center gap-1.5 px-2 text-sm font-medium text-secondary transition-colors duration-ui hover:text-ink sm:inline-flex"
                >
                  <Icon icon={Factory} className="text-accent" />
                  {t("hero.capability")}
                  <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                </Link>
              </div>

              {metrics.length > 0 ? (
                <dl
                  className="motion-in order-4 grid grid-cols-3 divide-x divide-border rounded-lg border border-border bg-elevated/90 py-3 text-center sm:divide-x-0 sm:gap-4 sm:rounded-none sm:border-0 sm:border-t sm:bg-transparent sm:py-0 sm:pt-5 sm:text-left lg:hidden"
                  style={{ animationDelay: "260ms" }}
                >
                  {metrics.map((item) => (
                    <div key={item.label} className="min-w-0 px-1.5 sm:px-0">
                      <dt className="text-lg font-semibold leading-none tracking-[-0.03em] text-ink sm:text-2xl">
                        {item.value}
                      </dt>
                      <dd className="mt-1.5 text-[11px] leading-snug text-secondary sm:text-[13px]">
                        {item.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              ) : null}
            </div>
          </div>

          <div
            className="motion-in relative order-2 lg:order-none"
            style={{ animationDelay: "150ms" }}
          >
            <div className="rounded-xl border border-border bg-elevated/90 p-2 shadow-card backdrop-blur-sm sm:p-3">
              <div className="grid grid-cols-3 gap-1.5 sm:gap-2.5">
                <Link
                  href={localizeHref(locale, "/#manufacturing")}
                  className="group relative col-span-2 row-span-2 block h-full w-full overflow-hidden rounded-md border border-border bg-muted outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={webpMediaUrl(HERO_FACTORY_PHOTO)}
                    alt={t("hero.factoryAlt")}
                    width={866}
                    height={484}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-cover object-[8%_center] transition-transform duration-500 motion-safe:group-hover:scale-[1.04]"
                  />
                  <span className="pointer-events-none absolute left-2 top-2 inline-flex items-center gap-1.5 rounded-full bg-[#0f1419]/75 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur-sm sm:left-2.5 sm:top-2.5 sm:px-2.5 sm:py-1 sm:text-[11px]">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    {t("hero.factoryBadge")}
                  </span>
                  <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f1419]/85 via-[#0f1419]/35 to-transparent px-2.5 pb-2 pt-7 sm:px-3 sm:pb-2.5 sm:pt-8">
                    <span className="block truncate text-xs font-semibold leading-tight text-white drop-shadow-sm sm:text-sm">
                      {t("hero.factoryTitle")}
                    </span>
                  </span>
                </Link>

                {hotItems.map((item) => (
                  <Link
                    key={item.id}
                    href={localizeHref(locale, `/products/${item.id}`)}
                    className="group relative block aspect-square overflow-hidden rounded-md border border-border bg-muted outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={webpMediaUrl(item.photo)}
                      alt={item.label}
                      width={600}
                      height={600}
                      loading="eager"
                      fetchPriority="low"
                      decoding="async"
                      className="media-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.06]"
                    />
                    <span className="pointer-events-none absolute left-1 top-1 inline-flex items-center gap-0.5 rounded-full bg-[#e5484d]/95 px-1.5 py-0.5 text-[9px] font-semibold leading-tight text-white shadow-sm backdrop-blur-sm sm:left-1.5 sm:top-1.5 sm:px-2 sm:text-[10px]">
                      <Icon icon={Flame} className="h-2.5 w-2.5" />
                      {t("hero.hotBadge")}
                    </span>
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0f1419]/80 via-[#0f1419]/30 to-transparent px-1.5 pb-1 pt-5 sm:px-2 sm:pb-1.5 sm:pt-6">
                      <span className="block truncate text-[10px] font-medium leading-tight text-white drop-shadow-sm sm:text-xs">
                        {item.label}
                      </span>
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 px-1 pt-0.5 text-[11px] sm:mt-2.5 sm:pt-1 sm:text-xs">
                <span className="inline-flex min-w-0 items-center gap-1.5 text-secondary">
                  <Icon
                    icon={Sparkles}
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                  />
                  <span className="truncate">{t("hero.gridNote")}</span>
                </span>
                <Link
                  href={localizeHref(locale, "/products")}
                  className="inline-flex shrink-0 items-center gap-1 font-medium text-accent transition-colors duration-ui hover:text-accent-hover"
                >
                  {t("hero.gridAll", { count: TOTAL_PRODUCTS })}
                  <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Container>

      {contactOpen ? (
        <ContactModal onClose={() => setContactOpen(false)} />
      ) : null}
    </section>
  );
}
