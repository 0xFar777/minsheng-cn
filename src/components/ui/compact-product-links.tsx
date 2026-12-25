import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import { cn } from "@/utils/cn";
import { webpMediaUrl } from "@/utils/media-url";

export type CompactProductLinkItem = {
  id: string;
  name: string;
  keySpec: string;
  images?: readonly string[];
  coverImage?: string;
};

type CompactProductLinksProps = {
  products: readonly CompactProductLinkItem[];
  className?: string;
};

export function CompactProductLinks({
  products,
  className,
}: CompactProductLinksProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();

  if (products.length === 0) return null;

  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3",
        className,
      )}
    >
      {products.map((product) => {
        const cover = product.coverImage ?? product.images?.[0];
        return (
          <Link
            key={product.id}
            href={localizeHref(locale, `/products/${product.id}`)}
            className="group flex min-w-0 items-center gap-3 rounded-md border border-border bg-elevated/60 px-2.5 py-2 transition-colors duration-ui hover:border-accent/50 hover:bg-bg outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-1"
          >
            {cover ? (
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded border border-border bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={webpMediaUrl(cover)}
                  alt={t("productsSection.cardPhotoAlt", {
                    name: product.name,
                    keySpec: product.keySpec,
                  })}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            ) : null}

            <div className="min-w-0 flex-1">
              <span
                title={product.name}
                className="block truncate text-xs font-semibold text-ink group-hover:text-accent sm:text-sm"
              >
                {product.name}
              </span>
              <span
                title={product.keySpec}
                className="mt-0.5 block truncate text-[11px] text-secondary"
              >
                {product.keySpec}
              </span>
            </div>

            <Icon
              icon={ArrowUpRight}
              className="h-3.5 w-3.5 shrink-0 text-secondary/70 transition-colors group-hover:text-accent"
            />
          </Link>
        );
      })}
    </div>
  );
}
