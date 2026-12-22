import { ArrowUpRight, CheckCircle2, XCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { DetailCardThumb } from "@/features/products/detail/DetailCardThumb";
import { DetailPaginationBar } from "@/features/products/detail/DetailPaginationBar";
import { useIsMobile } from "@/hooks/use-is-mobile";
import { useSwipe } from "@/hooks/use-swipe";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type {
  LocalizedProduct,
  ResolvedSubstrateCompat,
} from "@/types/product";
import { cn } from "@/utils/cn";

type ThinTapeMatrixSectionProps = {
  product: LocalizedProduct;
  matrix: {
    compatible: readonly ResolvedSubstrateCompat[];
    incompatible: readonly ResolvedSubstrateCompat[];
  };
  sectionNumber: string;
};

function CompatBadge({ isCompatible }: { isCompatible: boolean }) {
  const { t } = useTranslation("common");
  return (
    <span
      className={cn(
        "absolute left-2.5 top-2.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold backdrop-blur-sm",
        isCompatible ? "bg-emerald-600/90 text-white" : "bg-ink/80 text-white",
      )}
    >
      <Icon icon={isCompatible ? CheckCircle2 : XCircle} className="h-3 w-3" />
      {isCompatible
        ? t("productDetail.badgeCompatible")
        : t("productDetail.badgeIncompatible")}
    </span>
  );
}

export function ThinTapeMatrixSection({
  product,
  matrix,
  sectionNumber,
}: ThinTapeMatrixSectionProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const { compatible, incompatible } = matrix;
  const [compatPage, setCompatPage] = useState(1);
  const [incompatPage, setIncompatPage] = useState(1);
  const [pendingScrollId, setPendingScrollId] = useState<string | null>(null);
  const isMobile = useIsMobile(() => {
    setCompatPage(1);
    setIncompatPage(1);
  });

  useEffect(() => {
    setCompatPage(1);
    setIncompatPage(1);
  }, [product.id]);

  useEffect(() => {
    if (!isMobile) return;
    const jumpToSubstrateId = (targetId: string) => {
      const idx = compatible.findIndex(
        ({ substrate }) => substrate.id === targetId,
      );
      if (idx >= 0) {
        setCompatPage(idx + 1);
        setPendingScrollId(`sub-${targetId}`);
      }
    };
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (!hash.startsWith("#sub-")) return;
      jumpToSubstrateId(hash.slice("#sub-".length));
    };
    const onSubClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#sub-"]');
      const href = anchor?.getAttribute("href");
      if (href && href.startsWith("#sub-")) {
        jumpToSubstrateId(href.slice("#sub-".length));
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    document.addEventListener("click", onSubClick);
    return () => {
      window.removeEventListener("hashchange", syncFromHash);
      document.removeEventListener("click", onSubClick);
    };
  }, [isMobile, compatible]);

  const safeCompatPage = Math.min(compatPage, Math.max(1, compatible.length));
  const safeIncompatPage = Math.min(
    incompatPage,
    Math.max(1, incompatible.length),
  );

  useEffect(() => {
    if (!pendingScrollId) return;
    const raf = window.requestAnimationFrame(() => {
      const el = document.getElementById(pendingScrollId);
      if (el) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        el.scrollIntoView({
          behavior: reduced ? "auto" : "smooth",
          block: "start",
        });
      }
      setPendingScrollId(null);
    });
    return () => window.cancelAnimationFrame(raf);
  }, [pendingScrollId, safeCompatPage]);
  const compatSwipeHandlers = useSwipe({
    enabled: isMobile && compatible.length > 1,
    onSwipeLeft: () => setCompatPage((p) => Math.min(compatible.length, p + 1)),
    onSwipeRight: () => setCompatPage((p) => Math.max(1, p - 1)),
  });
  const incompatSwipeHandlers = useSwipe({
    enabled: isMobile && incompatible.length > 1,
    onSwipeLeft: () =>
      setIncompatPage((p) => Math.min(incompatible.length, p + 1)),
    onSwipeRight: () => setIncompatPage((p) => Math.max(1, p - 1)),
  });

  if (compatible.length === 0 && incompatible.length === 0) {
    return null;
  }

  const visibleCompatible = isMobile
    ? compatible.slice(safeCompatPage - 1, safeCompatPage)
    : compatible;
  const visibleIncompatible = isMobile
    ? incompatible.slice(safeIncompatPage - 1, safeIncompatPage)
    : incompatible;

  return (
    <section
      id="detail-substrates"
      className="scroll-mt-[112px] space-y-3.5 rounded-lg border border-border bg-bg p-3.5 sm:space-y-5 sm:p-7 lg:scroll-mt-20"
      aria-labelledby="substrates-heading"
    >
      <div>
        <p className="font-mono text-xs font-medium text-accent">
          {sectionNumber} / {t("productDetail.matrixSectionLabel")}
        </p>
        <h2
          id="substrates-heading"
          className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
        >
          {t("productDetail.matrixHeading", { name: product.name })}
        </h2>
        <p className="mt-1.5 text-sm text-secondary">
          {t("productDetail.matrixLead")}
        </p>
      </div>

      {/* Compatible Row */}
      <div className="rounded-md border border-emerald-600/20 bg-emerald-50/30 p-3 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-600 px-2.5 py-0.5 text-xs font-semibold text-white">
              {t("productDetail.compatibleGroupBadge", {
                count: compatible.length,
              })}
            </span>
            <h3 className="text-sm font-semibold text-ink sm:text-base">
              {t("productDetail.compatibleGroupTitle", { name: product.name })}
            </h3>
          </div>
          <span className="text-xs text-secondary">
            {t("productDetail.compatibleGroupHint")}
          </span>
        </div>

        {isMobile ? (
          <DetailPaginationBar
            page={safeCompatPage}
            totalPages={compatible.length}
            summary={t("productDetail.substratePaginationSummary", {
              page: safeCompatPage,
              totalPages: compatible.length,
              total: compatible.length,
            })}
            ariaLabel={t("productDetail.substratePaginationAria")}
            onChange={setCompatPage}
            className="mt-3 bg-bg/80 sm:mt-4"
          />
        ) : null}

        <div
          {...compatSwipeHandlers}
          className="mt-2.5 grid grid-cols-1 gap-3 sm:mt-4 sm:gap-3.5 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleCompatible.map(({ substrate, cell }, idx) => (
            <article
              key={substrate.id}
              id={`sub-${substrate.id}`}
              className={cn(
                "scroll-mt-[112px] flex-col overflow-hidden rounded-md border border-border bg-bg transition-colors hover:border-border-hover lg:scroll-mt-20",
                !isMobile && idx > 0 ? "hidden md:flex" : "flex",
              )}
            >
              <DetailCardThumb
                product={substrate}
                badge={<CompatBadge isCompatible />}
              />
              <div className="flex flex-1 flex-col p-3 sm:p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  <h4 className="text-sm font-semibold text-ink">
                    {substrate.name}
                  </h4>
                  {cell.tag || cell.backingForm ? (
                    <span className="rounded bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-800">
                      {cell.tag ?? cell.backingForm}
                    </span>
                  ) : null}
                </div>
                <p className="mt-1.5 flex-1 text-xs leading-5 text-secondary sm:mt-2">
                  {cell.detail}
                </p>
                {cell.placement ? (
                  <p className="mt-2 border-t border-border pt-2 text-[11px] text-secondary">
                    <span className="font-semibold text-ink">
                      {t("productDetail.commonPlacementLabel")}
                    </span>
                    {cell.placement}
                  </p>
                ) : null}
                <Link
                  href={localizeHref(locale, `/products/${substrate.id}`)}
                  className="mt-2.5 inline-flex items-center justify-between rounded-sm border border-border bg-elevated px-2.5 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent sm:mt-3"
                >
                  <span>
                    {t("productDetail.viewSubstrateDetail", {
                      name: substrate.name,
                    })}
                  </span>
                  <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Incompatible Row */}
      {incompatible.length > 0 ? (
        <div
          id="sub-incompatible"
          className="scroll-mt-[112px] rounded-md border border-border bg-muted/60 p-3 sm:p-5 lg:scroll-mt-20"
        >
          <div className="flex flex-wrap items-center justify-between gap-1 sm:gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-ink/80 px-2.5 py-0.5 text-xs font-semibold text-white">
                {t("productDetail.incompatibleGroupBadge", {
                  count: incompatible.length,
                })}
              </span>
              <h3 className="text-sm font-semibold text-ink sm:text-base">
                {t("productDetail.incompatibleGroupTitle", {
                  name: product.name,
                })}
              </h3>
            </div>
            <span className="text-xs text-secondary">
              {t("productDetail.incompatibleGroupHint")}
            </span>
          </div>

          {isMobile ? (
            <DetailPaginationBar
              page={safeIncompatPage}
              totalPages={incompatible.length}
              summary={t("productDetail.substratePaginationSummary", {
                page: safeIncompatPage,
                totalPages: incompatible.length,
                total: incompatible.length,
              })}
              ariaLabel={t("productDetail.substratePaginationAria")}
              onChange={setIncompatPage}
              className="mt-3 bg-bg/80 sm:mt-4"
            />
          ) : null}

          <div
            {...incompatSwipeHandlers}
            className="mt-2.5 grid grid-cols-1 gap-3 sm:mt-4 sm:gap-3.5 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleIncompatible.map(({ substrate, cell }, idx) => (
              <article
                key={substrate.id}
                className={cn(
                  "flex-col overflow-hidden rounded-md border border-border bg-bg",
                  !isMobile && idx > 0 ? "hidden md:flex" : "flex",
                )}
              >
                <DetailCardThumb
                  product={substrate}
                  imageClassName="grayscale-[35%] opacity-85"
                  badge={<CompatBadge isCompatible={false} />}
                />
                <div className="flex flex-1 flex-col p-3 sm:p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <h4 className="text-sm font-semibold text-ink">
                      {substrate.name}
                    </h4>
                    {cell.status === "primer-required" ? (
                      <span className="rounded bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-900">
                        {t("productDetail.badgePrimerOk")}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1.5 flex-1 text-xs leading-5 text-secondary sm:mt-2">
                    {cell.detail}
                  </p>
                  {cell.alts.length > 0 ? (
                    <div className="mt-2.5 rounded-sm border border-border bg-muted/60 p-2.5 text-xs">
                      <span className="font-semibold text-ink">
                        {t("productDetail.recommendedAltsLabel")}
                      </span>
                      <div className="mt-1.5 flex flex-wrap gap-1.5">
                        {cell.alts.map((alt) => (
                          <Link
                            key={alt.id}
                            href={localizeHref(locale, `/products/${alt.id}`)}
                            className="inline-flex min-h-7 items-center gap-0.5 rounded border border-accent/25 bg-accent-soft/75 px-2 py-1 text-[11px] font-semibold text-accent-text hover:bg-accent hover:text-white"
                          >
                            {alt.name}
                            <Icon icon={ArrowUpRight} className="h-3 w-3" />
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                  <Link
                    href={localizeHref(locale, `/products/${substrate.id}`)}
                    className="mt-2.5 inline-flex min-h-8 items-center justify-between py-1 text-xs font-medium text-secondary hover:text-accent sm:mt-3"
                  >
                    <span>
                      {t("productDetail.viewAllTapesForSubstrate", {
                        name: substrate.name,
                      })}
                    </span>
                    <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
