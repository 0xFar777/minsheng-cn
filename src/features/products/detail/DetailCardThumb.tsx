import type { ReactNode } from "react";
import type { ProductSummary } from "@/types/product";
import { cn } from "@/utils/cn";
import { webpMediaUrl } from "@/utils/media-url";

type DetailCardThumbProps = {
  product: ProductSummary;
  imageClassName?: string;
  badge?: ReactNode;
};

export function DetailCardThumb({
  product,
  imageClassName,
  badge,
}: DetailCardThumbProps) {
  const cover = product.images[0];

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-muted">
      {cover ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={webpMediaUrl(cover)}
          alt={product.name}
          width={480}
          height={300}
          loading="lazy"
          decoding="async"
          className={cn("h-full w-full object-cover", imageClassName)}
        />
      ) : (
        <div className="fine-dots h-full w-full" aria-hidden="true" />
      )}
      {badge}
    </div>
  );
}
