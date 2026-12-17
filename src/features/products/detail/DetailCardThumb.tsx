import { ImageOff } from "lucide-react";
import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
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
  const { t } = useTranslation("common");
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
        <div className="fine-dots flex h-full w-full flex-col items-center justify-center gap-1.5 px-3 text-center text-secondary">
          <Icon icon={ImageOff} className="h-4 w-4 opacity-60" />
          <span className="text-xs font-medium text-ink">{product.name}</span>
          <span className="text-[10px] text-secondary">
            {t("productDetail.photoPendingShort")}
          </span>
        </div>
      )}
      {badge}
    </div>
  );
}
