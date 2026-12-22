import { ArrowRightLeft, ArrowUpRight, Layers } from "lucide-react";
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
  LocalizedProductGroup,
  ProductDetail,
  ProductSummary,
} from "@/types/product";
import { cn } from "@/utils/cn";

type FinishedCompareSectionProps = {
  group: LocalizedProductGroup;
  detail: ProductDetail;
  siblings: readonly ProductSummary[];
  sectionNumber: string;
};

export function FinishedCompareSection({
  group,
  detail,
  siblings,
  sectionNumber,
}: FinishedCompareSectionProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const [siblingPage, setSiblingPage] = useState(1);
  const isMobile = useIsMobile(() => setSiblingPage(1));

  useEffect(() => {
    setSiblingPage(1);
  }, [siblings.length]);

  const hasComparison = Boolean(detail.comparisonTable);
  const safeSiblingPage = Math.min(siblingPage, Math.max(1, siblings.length));
  const siblingSwipeHandlers = useSwipe({
    enabled: isMobile && siblings.length > 1,
    onSwipeLeft: () => setSiblingPage((p) => Math.min(siblings.length, p + 1)),
    onSwipeRight: () => setSiblingPage((p) => Math.max(1, p - 1)),
  });

  if (!hasComparison && siblings.length === 0) {
    return null;
  }

  const visibleSiblings = isMobile
    ? siblings.slice(safeSiblingPage - 1, safeSiblingPage)
    : siblings;

  return (
    <section
      id="detail-compare"
      className="scroll-mt-[112px] space-y-4 rounded-lg border border-border bg-bg p-3.5 sm:space-y-6 sm:p-7 lg:scroll-mt-20"
      aria-labelledby="compare-heading"
    >
      <div>
        <p className="font-mono text-xs font-medium text-accent">
          {sectionNumber} / {t("productDetail.compareSectionLabel")}
        </p>
        <h2
          id="compare-heading"
          className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
        >
          {detail.comparisonTable
            ? detail.comparisonTable.caption
            : t("productDetail.compareFallbackTitle", {
                groupName: group.name,
              })}
        </h2>
      </div>

      {detail.comparisonTable ? (
        <div>
          <p className="mb-2 flex items-center justify-end gap-1.5 text-[11px] text-secondary md:hidden">
            <Icon icon={ArrowRightLeft} className="h-3 w-3 text-accent" />
            <span>{t("productDetail.tableScrollHint")}</span>
          </p>
          <div className="overflow-x-auto rounded-md border border-border">
            <table className="w-full min-w-[720px] border-collapse text-left text-xs sm:text-sm">
              <caption className="sr-only">
                {detail.comparisonTable.caption}
              </caption>
              <thead>
                <tr className="border-b border-border bg-muted">
                  {detail.comparisonTable.columns.map((col, colIdx) => (
                    <th
                      key={col}
                      scope="col"
                      className={cn(
                        "px-2.5 py-2.5 font-semibold text-ink sm:px-3.5 sm:py-3",
                        colIdx === 0 &&
                          "sticky left-0 z-10 border-r border-border bg-muted",
                      )}
                    >
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {detail.comparisonTable.rows.map((row, idx) => {
                  const stickyBg = row.highlight ? "bg-accent-soft" : "bg-bg";
                  return (
                    <tr
                      key={idx}
                      className={cn(
                        "transition-colors",
                        row.highlight
                          ? "bg-accent-soft font-medium"
                          : "hover:bg-elevated/80",
                      )}
                    >
                      {row.cells.map((cell, cIdx) => {
                        if (cIdx === 0 && row.productId && !row.highlight) {
                          return (
                            <th
                              key={cIdx}
                              scope="row"
                              className={cn(
                                "sticky left-0 z-10 border-r border-border px-2.5 py-2.5 font-semibold sm:px-3.5 sm:py-3",
                                stickyBg,
                              )}
                            >
                              <Link
                                href={localizeHref(
                                  locale,
                                  `/products/${row.productId}`,
                                )}
                                className="inline-flex items-center gap-1 text-accent hover:underline"
                              >
                                <span>{cell}</span>
                                <Icon
                                  icon={ArrowUpRight}
                                  className="h-3.5 w-3.5"
                                />
                              </Link>
                            </th>
                          );
                        }
                        if (cIdx === 0) {
                          return (
                            <th
                              key={cIdx}
                              scope="row"
                              className={cn(
                                "sticky left-0 z-10 border-r border-border px-2.5 py-2.5 font-semibold text-ink sm:px-3.5 sm:py-3",
                                stickyBg,
                              )}
                            >
                              {cell}
                            </th>
                          );
                        }
                        return (
                          <td
                            key={cIdx}
                            className="px-2.5 py-2.5 text-ink sm:px-3.5 sm:py-3"
                          >
                            {cell}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
            {detail.comparisonTable.source ? (
              <p className="border-t border-border bg-muted/40 px-4 py-2 text-[11px] text-secondary">
                {detail.comparisonTable.source}
              </p>
            ) : null}
          </div>
        </div>
      ) : null}

      {siblings.length > 0 ? (
        <div>
          <h3 className="text-sm font-semibold text-ink">
            {t("productDetail.siblingsHeading")}
          </h3>

          {isMobile && siblings.length > 1 ? (
            <DetailPaginationBar
              page={safeSiblingPage}
              totalPages={siblings.length}
              summary={t("productDetail.paginationSummary", {
                page: safeSiblingPage,
                totalPages: siblings.length,
                total: siblings.length,
              })}
              ariaLabel={t("productDetail.siblingsPaginationAria")}
              onChange={setSiblingPage}
              className="mt-2.5 py-2 sm:mt-3 sm:py-2.5"
            />
          ) : null}

          <div
            {...siblingSwipeHandlers}
            className="mt-2.5 grid grid-cols-1 gap-3 sm:mt-3 md:grid-cols-2 lg:grid-cols-4"
          >
            {visibleSiblings.map((sibling, idx) => (
              <Link
                key={sibling.id}
                href={localizeHref(locale, `/products/${sibling.id}`)}
                className={cn(
                  "group flex-col overflow-hidden rounded-md border border-border bg-elevated transition-all duration-ui hover:-translate-y-0.5 hover:border-accent/50 hover:bg-bg hover:shadow-card outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2",
                  !isMobile && idx > 0 ? "hidden md:flex" : "flex",
                )}
              >
                <DetailCardThumb
                  product={sibling}
                  imageClassName="transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
                />
                <div className="flex flex-1 flex-col p-3 sm:p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-ink group-hover:text-accent">
                      {sibling.name}
                    </span>
                    <Icon
                      icon={ArrowUpRight}
                      className="h-3.5 w-3.5 shrink-0 text-secondary group-hover:text-accent"
                    />
                  </div>
                  <div className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                    <Icon icon={Layers} className="h-3 w-3" />
                    <span>{sibling.keySpec}</span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-xs leading-5 text-secondary">
                    {sibling.shortDesc}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </section>
  );
}
