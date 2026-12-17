import {
  Clock,
  CreditCard,
  FileCheck2,
  FileText,
  Truck,
  type LucideIcon,
} from "lucide-react";
import { Icon } from "@/components/ui/icon";
import { tradeTermsByLocale, type TradeTermId } from "@/content/site/trade";
import type { Locale } from "@/i18n/config";
import { cn } from "@/utils/cn";

const termIcons: Record<TradeTermId, LucideIcon> = {
  leadTime: Clock,
  incoterms: Truck,
  payment: CreditCard,
  documents: FileText,
};

type TradeTermsProps = {
  locale: Locale;
  cardSurface?: "bg" | "elevated";
  layout?: "grid" | "list";
  showHeading?: boolean;
  className?: string;
};

export function TradeTerms({
  locale,
  cardSurface = "bg",
  layout = "grid",
  showHeading = true,
  className,
}: TradeTermsProps) {
  const { heading, items } = tradeTermsByLocale[locale];

  return (
    <div className={className}>
      {showHeading ? (
        <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
          <Icon icon={FileCheck2} className="text-accent" />
          {heading}
        </p>
      ) : null}
      <dl
        className={cn(
          layout === "grid"
            ? "grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
            : "space-y-3",
          showHeading && "mt-4",
        )}
      >
        {items.map((item) => (
          <div
            key={item.id}
            className={cn(
              "rounded-md border border-border p-3.5 sm:p-4",
              cardSurface === "elevated" ? "bg-elevated/90" : "bg-bg",
            )}
          >
            <dt className="flex items-center gap-1.5 text-xs font-medium text-secondary">
              <Icon
                icon={termIcons[item.id]}
                className="h-3.5 w-3.5 shrink-0 text-accent"
              />
              {item.label}
            </dt>
            <dd className="mt-1.5 text-[13px] font-medium leading-5 text-ink sm:text-sm sm:leading-6">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
