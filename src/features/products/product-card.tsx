import { ArrowUpRight, Layers } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { HomeFeaturedProduct } from "@/types/product";
import { webpMediaUrl } from "@/utils/media-url";

type ProductCardProps = {
  product: HomeFeaturedProduct;
  loading?: "eager" | "lazy";
  fetchPriority?: "high" | "low" | "auto";
};

export function ProductCard({
  product,
  loading = "lazy",
  fetchPriority,
}: ProductCardProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const cover = product.images[0];

  return (
    <Link
      href={localizeHref(locale, `/products/${product.id}`)}
      className="group flex flex-col overflow-hidden rounded-lg border border-border bg-bg transition-all duration-ui hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-card outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      {cover ? (
        <div className="relative aspect-square w-full overflow-hidden border-b border-border bg-muted">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={webpMediaUrl(cover)}
            alt={t("productsSection.cardPhotoAlt", {
              name: product.name,
              keySpec: product.keySpec,
            })}
            width={800}
            height={800}
            loading={loading}
            fetchPriority={fetchPriority}
            decoding={fetchPriority === "high" ? undefined : "async"}
            className="h-full w-full object-cover transition-transform duration-500 motion-safe:group-hover:scale-[1.03]"
          />
          {product.brand !== "die-cut" ? (
            <span className="absolute left-2.5 top-2.5 rounded bg-bg/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-ink backdrop-blur">
              {product.brandLabel}
            </span>
          ) : null}
        </div>
      ) : (
        <div className="fine-dots relative flex aspect-square w-full flex-col items-center justify-center border-b border-border bg-muted/75 px-3 text-center">
          {product.brand !== "die-cut" ? (
            <span className="absolute left-2.5 top-2.5 rounded border border-border bg-bg/90 px-2 py-0.5 font-mono text-[10px] font-semibold text-secondary">
              {product.brandLabel}
            </span>
          ) : null}
          <span className="text-sm font-semibold text-ink sm:text-base">
            {product.name}
          </span>
          <span className="mt-1.5 inline-flex items-center gap-1 rounded-full border border-accent/20 bg-accent-soft/80 px-2.5 py-0.5 text-[10px] font-medium text-accent sm:text-[11px]">
            <Icon icon={Layers} className="h-3 w-3" />
            {product.keySpec}
          </span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <div className="flex items-start justify-between gap-1.5">
          <h3 className="text-xs font-semibold text-ink group-hover:text-accent sm:text-sm">
            {product.name}
          </h3>
          <Icon
            icon={ArrowUpRight}
            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-secondary transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
          />
        </div>
        <p className="mt-1 text-[11px] font-medium text-accent">
          {product.keySpec}
        </p>
        <p className="mt-1.5 line-clamp-2 flex-1 text-[11px] leading-4 text-secondary sm:text-xs sm:leading-5">
          {product.shortDesc}
        </p>
      </div>
    </Link>
  );
}
