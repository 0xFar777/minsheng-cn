import {
  ArrowUpRight,
  ChevronDown,
  Factory,
  GitCompareArrows,
  Layers,
  Scissors,
  ShieldAlert,
  SlidersHorizontal,
  Sparkles,
  Wrench,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { getCompanyName } from "@/content/site/company";
import type { OfficialReferenceItem } from "@/content/site/official-references";
import { brandNameByLocale } from "@/content/site/seo";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { LocalizedProduct, ProductDetail } from "@/types/product";
import { cn } from "@/utils/cn";

const HIGHLIGHT_ICONS = [Sparkles, Layers, Scissors] as const;
const PITFALL_ICONS = [GitCompareArrows, SlidersHorizontal, Wrench] as const;

type EngineeringSectionsProps = {
  product: LocalizedProduct;
  detail: ProductDetail;
  highlightsNumber: string;
  pitfallsNumber: string;
  officialReferences?: readonly OfficialReferenceItem[];
  officialRefPrefix?: string;
};

export function EngineeringSections({
  product,
  detail,
  highlightsNumber,
  pitfallsNumber,
  officialReferences = [],
  officialRefPrefix = "",
}: EngineeringSectionsProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const isMobile = useIsMobile();
  const [openPitfallIndex, setOpenPitfallIndex] = useState<number | null>(0);
  const bindingBodyKey =
    product.template === "thin-tape"
      ? "productDetail.factoryBindingBodyThinTape"
      : product.id === "silicone-pad"
        ? "productDetail.factoryBindingBodySilicone"
        : product.template === "substrate"
          ? "productDetail.factoryBindingBodySubstrate"
          : product.brand !== "die-cut"
            ? "productDetail.factoryBindingBodyFinishedOem"
            : "productDetail.factoryBindingBodyFinishedCustom";

  return (
    <>
      <section
        id="detail-highlights"
        className="scroll-mt-[112px] rounded-lg border border-border bg-bg p-3.5 sm:p-7 lg:scroll-mt-20"
        aria-labelledby="highlights-heading"
      >
        <p className="font-mono text-xs font-medium text-accent">
          {highlightsNumber} / {t("productDetail.highlightsSectionLabel")}
        </p>
        <h2
          id="highlights-heading"
          className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
        >
          {detail.highlightsHeading}
        </h2>

        <div className="mt-3.5 grid gap-2.5 sm:mt-5 sm:gap-4 md:grid-cols-3">
          {detail.highlights.map((item, idx) => {
            const CardIcon = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
            return (
              <article
                key={item.title}
                className="flex flex-col rounded-md border border-border bg-elevated p-3 sm:p-5"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-accent/20 bg-accent-soft/80 text-accent">
                    <Icon icon={CardIcon} className="h-4 w-4" />
                  </span>
                  <span className="font-mono text-xs text-secondary">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-2.5 text-[15px] font-semibold leading-snug text-ink sm:mt-4 sm:text-base">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[13px] leading-6 text-secondary sm:mt-2 sm:text-sm">
                  {item.body}
                </p>
              </article>
            );
          })}
        </div>

        {detail.surfaceEnergyNotes && detail.surfaceEnergyNotes.length > 0 ? (
          <div className="mt-3.5 rounded-md border border-border bg-muted/60 p-3 sm:mt-5 sm:p-5">
            <div className="flex items-center gap-2 text-sm font-semibold text-ink">
              <Icon icon={ShieldAlert} className="h-4 w-4 text-accent" />
              {t("productDetail.surfaceEnergyTitle")}
            </div>
            <div className="mt-2.5 grid gap-2 sm:mt-3 sm:gap-3 md:grid-cols-3">
              {detail.surfaceEnergyNotes.map((note) => (
                <div
                  key={note.title}
                  className="rounded-sm border border-border bg-bg p-3 sm:p-3.5"
                >
                  <h4 className="text-xs font-semibold text-ink">
                    {note.title}
                  </h4>
                  <p className="mt-1 text-xs leading-5 text-secondary sm:mt-1.5">
                    {note.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {detail.dieCutForms.length > 0 ? (
          <div className="mt-3.5 flex flex-wrap items-center gap-1.5 border-t border-border pt-3 sm:mt-5 sm:gap-2 sm:pt-4">
            <span className="text-xs font-semibold text-ink">
              {t("productDetail.dieCutFormsLabel")}
            </span>
            {detail.dieCutForms.map((form) => (
              <span
                key={form}
                className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-medium text-ink"
              >
                {form}
              </span>
            ))}
            <Link
              href={localizeHref(locale, "/capabilities")}
              className="inline-flex items-center gap-1 px-1.5 py-1 text-xs font-medium text-accent transition-colors duration-ui hover:underline"
            >
              <span>{t("productDetail.viewCapabilitiesLink")}</span>
              <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
            </Link>
          </div>
        ) : null}

        <div className="mt-3.5 rounded-md border border-border bg-elevated/80 p-3 sm:mt-4 sm:p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-ink">
            <Icon icon={Factory} className="h-3.5 w-3.5 shrink-0 text-accent" />
            <span>
              {t("productDetail.factoryBindingHeading", {
                brand: brandNameByLocale[locale],
                name: product.name,
              })}
            </span>
          </div>
          <p className="mt-1.5 text-xs leading-6 text-secondary">
            {t(bindingBodyKey, {
              company: getCompanyName(locale),
              name: product.name,
            })}
          </p>
          {officialReferences.length > 0 ? (
            <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-border/70 pt-2.5 text-xs">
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
        </div>
      </section>

      {detail.pitfalls.length > 0 ? (
        <section
          id="detail-tips"
          className="scroll-mt-[112px] rounded-lg border border-border bg-bg p-3.5 sm:p-7 lg:scroll-mt-20"
          aria-labelledby="tips-heading"
        >
          <p className="font-mono text-xs font-medium text-accent">
            {pitfallsNumber} / {t("productDetail.pitfallsSectionLabel")}
          </p>
          <h2
            id="tips-heading"
            className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            {detail.pitfallsHeading}
          </h2>

          <div className="mt-3.5 grid gap-2.5 sm:mt-5 sm:gap-4 md:grid-cols-3">
            {detail.pitfalls.map((tip, idx) => {
              const TipIcon = PITFALL_ICONS[idx % PITFALL_ICONS.length];
              const isOpen = !isMobile || openPitfallIndex === idx;

              if (isMobile) {
                return (
                  <article
                    key={tip.question}
                    className="overflow-hidden rounded-md border border-border bg-elevated"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() =>
                        setOpenPitfallIndex((prev) =>
                          prev === idx ? null : idx,
                        )
                      }
                      className="flex w-full flex-col p-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-accent"
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-accent-soft text-accent">
                            <Icon icon={TipIcon} className="h-3.5 w-3.5" />
                          </span>
                          <span className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-[11px] font-medium text-secondary">
                            {tip.tag}
                          </span>
                        </div>
                        <Icon
                          icon={ChevronDown}
                          className={cn(
                            "h-4 w-4 shrink-0 text-secondary transition-transform duration-200",
                            isOpen && "rotate-180 text-accent",
                          )}
                        />
                      </div>
                      <h3 className="mt-2 text-sm font-semibold leading-6 text-ink">
                        {tip.question}
                      </h3>
                      <div className="mt-2 w-full rounded-sm border border-accent/20 bg-accent-soft/60 px-2.5 py-1.5 text-xs font-medium text-ink">
                        {tip.keyPoint}
                      </div>
                    </button>

                    {isOpen ? (
                      <div className="border-t border-border px-3 pb-3 pt-2.5">
                        <p className="text-xs leading-6 text-secondary">
                          {tip.answer}
                        </p>
                        {tip.relatedProductId ? (
                          <Link
                            href={localizeHref(
                              locale,
                              `/products/${tip.relatedProductId}`,
                            )}
                            className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                          >
                            <span>
                              {tip.relatedProductLabel ??
                                t("productDetail.viewAltFallback")}
                            </span>
                            <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                          </Link>
                        ) : null}
                      </div>
                    ) : null}
                  </article>
                );
              }

              return (
                <article
                  key={tip.question}
                  className={cn(
                    "flex-col rounded-md border border-border bg-elevated p-4 sm:p-5",
                    !isMobile && idx > 0 ? "hidden md:flex" : "flex",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-sm bg-accent-soft text-accent">
                      <Icon icon={TipIcon} className="h-3.5 w-3.5" />
                    </span>
                    <span className="rounded-full border border-border bg-bg px-2.5 py-0.5 text-[11px] font-medium text-secondary">
                      {tip.tag}
                    </span>
                  </div>
                  <h3 className="mt-3 text-sm font-semibold leading-6 text-ink">
                    {tip.question}
                  </h3>
                  <p className="mt-2 flex-1 text-xs leading-6 text-secondary">
                    {tip.answer}
                  </p>
                  <div className="mt-3 rounded-sm border border-accent/20 bg-accent-soft/60 px-3 py-2 text-xs font-medium text-ink">
                    {tip.keyPoint}
                  </div>
                  {tip.relatedProductId ? (
                    <Link
                      href={localizeHref(
                        locale,
                        `/products/${tip.relatedProductId}`,
                      )}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline"
                    >
                      <span>
                        {tip.relatedProductLabel ??
                          t("productDetail.viewAltFallback")}
                      </span>
                      <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                    </Link>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      ) : null}
    </>
  );
}
