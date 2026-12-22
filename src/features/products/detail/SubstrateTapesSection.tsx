import { AlertTriangle, ArrowUpRight, Layers } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { TOTAL_THIN_TAPES } from "@/content/site/counts";
import { DetailCardThumb } from "@/features/products/detail/DetailCardThumb";
import { DetailPaginationBar } from "@/features/products/detail/DetailPaginationBar";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { useSwipe } from "@/hooks/use-swipe";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type {
  LocalizedProduct,
  ProductBrand,
  ResolvedTapeCompat,
} from "@/types/product";
import { cn } from "@/utils/cn";

const DESKTOP_PAGE_SIZE = 6;
const MOBILE_PAGE_SIZE = 1;
const THIN_TAPE_COUNT = TOTAL_THIN_TAPES;

type SubstrateTapesSectionProps = {
  product: LocalizedProduct;
  tapes: readonly ResolvedTapeCompat[];
  isPrimerOnly: boolean;
  sectionNumber: string;
};

export function SubstrateTapesSection({
  product,
  tapes,
  isPrimerOnly,
  sectionNumber,
}: SubstrateTapesSectionProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const [selectedBrand, setSelectedBrand] = useState<"ALL" | ProductBrand>(
    "ALL",
  );
  const [currentPage, setCurrentPage] = useState(1);
  const isMobile = useIsMobile(() => setCurrentPage(1));

  useEffect(() => {
    setSelectedBrand("ALL");
    setCurrentPage(1);
  }, [product.id]);

  const brands = useMemo(() => {
    const map = new Map<
      ProductBrand,
      { brand: ProductBrand; label: string; count: number }
    >();
    for (const item of tapes) {
      const existing = map.get(item.tape.brand);
      if (existing) {
        existing.count += 1;
      } else {
        map.set(item.tape.brand, {
          brand: item.tape.brand,
          label: item.tape.brandLabel,
          count: 1,
        });
      }
    }
    return Array.from(map.values());
  }, [tapes]);

  const filtered = useMemo(() => {
    if (selectedBrand === "ALL") return tapes;
    return tapes.filter((item) => item.tape.brand === selectedBrand);
  }, [tapes, selectedBrand]);

  const pageSize = isMobile ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE;
  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const firstVisibleTapeId = filtered[(safePage - 1) * pageSize]?.tape.id;

  const visibleTapeIds = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return new Set(
      filtered.slice(start, start + pageSize).map((item) => item.tape.id),
    );
  }, [filtered, safePage, pageSize]);

  const handleSelectBrand = (brand: "ALL" | ProductBrand) => {
    setSelectedBrand(brand);
    setCurrentPage(1);
  };

  const swipeHandlers = useSwipe({
    enabled: isMobile && totalPages > 1,
    onSwipeLeft: () => setCurrentPage((p) => Math.min(totalPages, p + 1)),
    onSwipeRight: () => setCurrentPage((p) => Math.max(1, p - 1)),
  });

  if (tapes.length === 0) return null;

  return (
    <section
      id="detail-adhesives"
      className="scroll-mt-[112px] rounded-lg border border-border bg-bg p-3.5 sm:p-7 lg:scroll-mt-20"
      aria-labelledby="adhesives-heading"
    >
      <div className="flex flex-wrap items-end justify-between gap-2.5 sm:gap-3">
        <div>
          <p className="font-mono text-xs font-medium text-accent">
            {sectionNumber} / {t("productDetail.adhesivesSectionLabel")}
          </p>
          <h2
            id="adhesives-heading"
            className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            {isPrimerOnly
              ? t("productDetail.adhesivesTitlePrimer", {
                  name: product.name,
                  count: tapes.length,
                })
              : t("productDetail.adhesivesTitleDirect", {
                  name: product.name,
                  count: tapes.length,
                })}
          </h2>
          <p className="mt-1.5 text-sm text-secondary">
            {isPrimerOnly
              ? t("productDetail.adhesivesLeadPrimer", { count: tapes.length })
              : t("productDetail.adhesivesLeadDirect")}
          </p>
        </div>

        {brands.length > 1 ? (
          <div
            className="flex w-full flex-nowrap items-center gap-1.5 overflow-x-auto pb-1 sm:w-auto sm:flex-wrap sm:overflow-visible sm:pb-0"
            role="group"
            aria-label={t("productDetail.brandFilterAria")}
          >
            <button
              type="button"
              aria-pressed={selectedBrand === "ALL"}
              onClick={() => handleSelectBrand("ALL")}
              className={cn(
                "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                selectedBrand === "ALL"
                  ? "border-accent bg-accent text-white"
                  : "border-border bg-elevated text-secondary hover:border-border-hover hover:text-ink",
              )}
            >
              {t("productDetail.brandAll", { count: tapes.length })}
            </button>
            {brands.map(({ brand, label, count }) => {
              const active = selectedBrand === brand;
              return (
                <button
                  key={brand}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSelectBrand(brand)}
                  className={cn(
                    "shrink-0 rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                    active
                      ? "border-accent bg-accent text-white"
                      : "border-border bg-elevated text-secondary hover:border-border-hover hover:text-ink",
                  )}
                >
                  {label} ({count})
                </button>
              );
            })}
          </div>
        ) : null}
      </div>

      {isPrimerOnly ? (
        <div className="mt-4 flex items-start gap-3 rounded-md border border-amber-500/35 bg-amber-50/80 p-3.5 text-xs leading-6 text-amber-950 sm:text-sm">
          <Icon
            icon={AlertTriangle}
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-600"
          />
          <div>
            <p className="font-semibold">
              {t("productDetail.siliconeWarningTitle", {
                count: THIN_TAPE_COUNT,
              })}
            </p>
            <p className="mt-0.5 text-amber-900/90">
              {t("productDetail.siliconeWarningBodyPrefix")}
              <strong className="font-semibold">
                {t("productDetail.siliconeWarningBodyBold")}
              </strong>
              {t("productDetail.siliconeWarningBodySuffix")}
            </p>
          </div>
        </div>
      ) : null}

      <DetailPaginationBar
        page={safePage}
        totalPages={totalPages}
        summary={t("productDetail.paginationSummary", {
          page: safePage,
          totalPages,
          total: filtered.length,
        })}
        ariaLabel={t("productDetail.paginationAria")}
        onChange={setCurrentPage}
        className="mt-3 sm:mt-5 sm:py-3"
      />

      <div
        {...swipeHandlers}
        className={cn(
          totalPages > 1 ? "mt-2.5 sm:mt-4" : "mt-3.5 sm:mt-5",
          "grid grid-cols-1 gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3",
        )}
      >
        {tapes.map(({ tape, cell }) => {
          const isVisible = visibleTapeIds.has(tape.id);
          return (
            <Link
              key={tape.id}
              href={localizeHref(locale, `/products/${tape.id}`)}
              className={cn(
                "group flex-col overflow-hidden rounded-md border border-border bg-elevated transition-all duration-ui hover:-translate-y-0.5 hover:border-accent/50 hover:bg-bg hover:shadow-card outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                !isVisible
                  ? "hidden"
                  : !isMobile && tape.id !== firstVisibleTapeId
                    ? "hidden md:flex"
                    : "flex",
              )}
            >
              <DetailCardThumb
                product={tape}
                imageClassName="transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                badge={
                  <span className="absolute left-2.5 top-2.5 rounded bg-bg/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink ring-1 ring-border/70 backdrop-blur-sm">
                    {tape.brandLabel}
                  </span>
                }
              />

              <div className="flex flex-1 flex-col p-3.5 sm:p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-sm font-semibold text-ink group-hover:text-accent">
                    {tape.name}
                  </h3>
                  {isPrimerOnly ? (
                    <span className="rounded-full border border-amber-600/25 bg-amber-50 px-2 py-0.5 text-[10px] font-semibold text-amber-900">
                      {t("productDetail.badgeNeedsSiliconePrimer")}
                    </span>
                  ) : cell.tag ? (
                    <span className="rounded-full border border-emerald-600/20 bg-emerald-50 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                      {cell.tag}
                    </span>
                  ) : null}
                </div>

                <div className="mt-1.5 flex flex-wrap items-center gap-1.5 text-[11px] text-secondary sm:mt-2">
                  <Icon icon={Layers} className="h-3 w-3 text-accent" />
                  <span>{tape.keySpec}</span>
                  {tape.groupShortName ? (
                    <>
                      <span className="opacity-40">·</span>
                      <span>{tape.groupShortName}</span>
                    </>
                  ) : null}
                </div>

                <p className="mt-2 flex-1 text-xs leading-5 text-secondary sm:mt-2.5">
                  {cell.detail}
                </p>

                <div className="mt-2.5 flex items-center justify-between border-t border-border pt-2 text-xs font-medium text-accent sm:mt-3 sm:pt-2.5">
                  <span>
                    {t("productDetail.viewTapeTds", { name: tape.name })}
                  </span>
                  <Icon
                    icon={ArrowUpRight}
                    className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
