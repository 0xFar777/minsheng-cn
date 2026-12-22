import { ArrowRight, Clock, FileCheck2, Truck } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/icon";
import type {
  DeliveryMatrixContent,
  DeliverySummaryMetric,
} from "@/content/site/delivery-matrix";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import { cn } from "@/utils/cn";

const METRIC_ICONS: Record<DeliverySummaryMetric["icon"], typeof Clock> = {
  clock: Clock,
  truck: Truck,
  file: FileCheck2,
};

export function DeliveryMatrixCard({
  content,
}: {
  content: DeliveryMatrixContent;
}) {
  const locale = useLocale();
  const [activeIdx, setActiveIdx] = useState(0);

  return (
    <div className="mt-5 overflow-hidden rounded-lg border border-border bg-bg md:mt-6">
      <dl className="grid grid-cols-1 divide-y divide-border border-b border-border bg-elevated sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {content.summaryMetrics.map((metric) => {
          const MetricIcon = METRIC_ICONS[metric.icon];
          return (
            <div
              key={metric.label}
              className="flex items-start gap-3 px-3.5 py-3 sm:px-5 sm:py-4"
            >
              <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-accent-soft text-accent-text">
                <Icon icon={MetricIcon} className="h-4 w-4" />
              </span>
              <div className="min-w-0">
                <dt className="text-[11px] font-medium text-secondary">
                  {metric.label}
                </dt>
                <dd className="mt-0.5 text-sm font-semibold tracking-tight text-ink tabular-nums sm:text-[15px]">
                  {metric.value}
                </dd>
                <p className="mt-0.5 text-[11px] leading-4 text-secondary">
                  {metric.note}
                </p>
              </div>
            </div>
          );
        })}
      </dl>

      <div
        role="group"
        aria-label={content.tabListAria}
        className="grid grid-cols-2 gap-2 border-b border-border bg-muted/50 p-3 md:hidden"
      >
        {content.rows.map((row, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={row.code}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveIdx(idx)}
              className={cn(
                "flex min-h-11 items-center gap-2 rounded-md border px-3 py-2 text-left text-xs font-semibold leading-tight transition-colors duration-ui focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                isActive
                  ? "border-accent bg-accent text-white shadow-sm"
                  : "border-border bg-bg text-ink hover:border-border-hover",
              )}
            >
              <span
                className={cn(
                  "shrink-0 font-mono text-[10px] font-semibold tabular-nums",
                  isActive ? "text-white/85" : "text-accent-text",
                )}
              >
                {row.code}
              </span>
              <span className="truncate">{row.tabLabel}</span>
            </button>
          );
        })}
      </div>

      <table className="block w-full border-collapse text-left md:table">
        <caption className="sr-only">{content.caption}</caption>
        <colgroup className="hidden md:table-column-group">
          <col className="w-[21%]" />
          <col className="w-[25%]" />
          <col className="w-[27%]" />
          <col className="w-[27%]" />
        </colgroup>
        <thead className="hidden border-b border-border bg-muted/60 text-[11px] font-semibold uppercase tracking-wider text-secondary md:table-header-group">
          <tr>
            {content.columns.map((col) => (
              <th key={col} scope="col" className="px-5 py-3">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="block md:divide-y md:divide-border md:table-row-group">
          {content.rows.map((row, idx) => {
            const isActive = idx === activeIdx;
            return (
              <tr
                key={row.code}
                className={cn(
                  "p-4 transition-colors duration-ui hover:bg-elevated/80 md:table-row md:p-0",
                  isActive ? "block" : "hidden md:table-row",
                )}
              >
                <th
                  scope="row"
                  className="block md:table-cell md:px-5 md:py-4 md:align-top"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="mt-0.5 hidden font-mono text-[11px] font-semibold text-accent-text tabular-nums md:inline">
                      {row.code}
                    </span>
                    <div className="min-w-0">
                      <p className="text-base font-semibold text-ink md:text-sm">
                        {row.format}
                      </p>
                      <span className="mt-1.5 inline-flex items-center whitespace-nowrap rounded-sm border border-accent/20 bg-accent-soft px-2 py-0.5 text-[11px] font-medium text-accent-text">
                        {row.modeTag}
                      </span>
                    </div>
                  </div>
                </th>

                <td className="mt-4 block md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                  <span className="mb-1 block text-[11px] font-semibold text-secondary md:hidden">
                    {content.columns[1]}
                  </span>
                  <p className="text-[13.5px] leading-6 text-ink md:text-[13px] md:leading-5">
                    {row.bestFor}
                  </p>
                </td>

                <td className="mt-4 block md:mt-0 md:table-cell md:px-5 md:py-4 md:align-top">
                  <span className="mb-2 block text-[11px] font-semibold text-secondary md:hidden">
                    {content.columns[2]}
                  </span>
                  <ul className="flex flex-wrap gap-1.5">
                    {row.orderSpecs.map((spec) => (
                      <li
                        key={spec}
                        className="inline-flex items-center rounded-sm border border-border bg-elevated px-2.5 py-1 text-xs font-medium text-ink md:px-2 md:py-0.5 md:text-[11.5px]"
                      >
                        {spec}
                      </li>
                    ))}
                  </ul>
                </td>

                <td className="mt-4 block border-t border-border/70 pt-3.5 md:mt-0 md:table-cell md:border-t-0 md:px-5 md:py-4 md:align-top md:pt-4">
                  <span className="mb-1 block text-[11px] font-semibold text-secondary md:hidden">
                    {content.columns[3]}
                  </span>
                  <p className="text-[13.5px] leading-6 text-secondary md:text-[13px] md:leading-5">
                    {row.details}
                  </p>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="flex flex-col gap-3 border-t border-border bg-elevated/80 p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-3.5">
        <p className="text-xs leading-5 text-secondary sm:max-w-2xl">
          {content.footerNote}
        </p>
        <div className="flex flex-col gap-2 sm:shrink-0 sm:flex-row sm:items-center">
          <Link
            href={localizeHref(locale, "/contact")}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm bg-accent px-4 text-xs font-semibold text-white transition-colors duration-ui hover:bg-accent-hover sm:h-9 sm:px-3.5"
          >
            <span>{content.ctaRfq}</span>
            <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={localizeHref(
              locale,
              "/guides/die-cut-cad-drawing-delivery-guide",
            )}
            className="inline-flex h-11 items-center justify-center gap-1.5 rounded-sm border border-border bg-bg px-4 text-xs font-semibold text-ink transition-colors duration-ui hover:border-border-hover hover:bg-muted sm:h-9 sm:px-3.5"
          >
            <span>{content.ctaDeliveryGuide}</span>
            <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
