import { ArrowRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { ProductCard } from "@/features/products/product-card";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { HomeFeaturedProduct } from "@/types/product";

type FeaturedProductsGridProps = {
  products: readonly HomeFeaturedProduct[];
  totalCount: number;
};

export function FeaturedProductsGrid({
  products,
  totalCount,
}: FeaturedProductsGridProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();

  return (
    <div className="space-y-8 sm:space-y-10">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center">
        <Button href={localizeHref(locale, "/products")} className="gap-2 px-6">
          <span>
            {t("productsSection.viewAll", { count: totalCount })}
          </span>
          <Icon icon={ArrowRight} className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
