import { ArrowRight } from "lucide-react";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { HOME_FEATURED_PRODUCT_IDS } from "@/content/products/catalog";
import { ProductCard } from "@/features/products/product-card";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { LocalizedProduct } from "@/types/product";

type FeaturedProductsGridProps = {
  products: readonly LocalizedProduct[];
};

export function FeaturedProductsGrid({ products }: FeaturedProductsGridProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();

  const featuredProducts = useMemo(() => {
    const byId = new Map(products.map((item) => [item.id, item]));
    return HOME_FEATURED_PRODUCT_IDS.flatMap((id) => {
      const item = byId.get(id);
      return item ? [item] : [];
    });
  }, [products]);

  return (
    <div className="space-y-8 sm:space-y-10">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {featuredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      <div className="flex justify-center">
        <Button href={localizeHref(locale, "/products")} className="gap-2 px-6">
          <span>
            {t("productsSection.viewAll", { count: products.length })}
          </span>
          <Icon icon={ArrowRight} className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
