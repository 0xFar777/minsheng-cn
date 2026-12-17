import { ArrowRight, ChevronLeft, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import {
  breadcrumbJsonLd,
  itemListJsonLd,
  PageMeta,
  pageTitle,
} from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { productsSeoByLocale } from "@/content/site/seo";
import { ProductCard } from "@/features/products/product-card";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type {
  HomeCatalogData,
  LocalizedProduct,
  ProductGroupId,
} from "@/types/product";

type ProductsPageProps = {
  catalog: HomeCatalogData;
};

export function ProductsPage({ catalog }: ProductsPageProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const seo = productsSeoByLocale[locale];
  const pagePath = localizeHref(locale, "/products");

  const productsByGroup = useMemo(() => {
    const grouped = new Map<ProductGroupId, LocalizedProduct[]>();
    for (const product of catalog.products) {
      const list = grouped.get(product.group) ?? [];
      list.push(product);
      grouped.set(product.group, list);
    }
    return grouped;
  }, [catalog.products]);

  const listItems = catalog.products.map((product) => ({
    name: product.name,
    path: localizeHref(locale, `/products/${product.id}`),
    image: product.images[0],
  }));

  return (
    <>
      <PageMeta
        title={pageTitle(seo.title, locale)}
        description={seo.description}
        keywords={seo.keywords}
        path={pagePath}
        jsonLd={[
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("productsPage.heading"), path: pagePath },
          ]),
          itemListJsonLd(t("productsPage.heading"), listItems),
        ]}
      />
      <section className="border-b border-border bg-muted pb-12 pt-5 sm:py-12">
        <Container wide>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={localizeHref(locale, "/")}
              className="-ml-1 inline-flex items-center gap-1 text-sm font-medium text-secondary transition-colors duration-ui hover:text-ink sm:ml-0"
            >
              <Icon icon={ChevronLeft} className="h-4 w-4" />
              {t("nav.home")}
            </Link>
            <span className="font-mono text-xs text-secondary">
              {t("productsPage.summary", {
                groups: catalog.groups.length,
                total: catalog.products.length,
              })}
            </span>
          </div>

          <header className="mt-4 border-b border-border pb-6 sm:mt-6 sm:pb-8">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-accent sm:text-base">
              <Icon icon={LayoutGrid} className="h-4 w-4" />
              {t("productDetail.productCenter")}
            </p>
            <h1 className="display-balance mt-2 text-2xl font-semibold tracking-[-0.03em] text-ink sm:text-3xl lg:text-4xl">
              {t("productsPage.heading")}
            </h1>
            <p className="mt-2.5 max-w-3xl text-sm leading-6 text-secondary sm:text-base sm:leading-7">
              {t("productsPage.intro")}
            </p>
          </header>

          <nav
            aria-label={t("productDetail.breadcrumbAria")}
            className="mt-5 flex flex-wrap gap-2"
          >
            {catalog.groups.map((group) => {
              const items = productsByGroup.get(group.id) ?? [];
              if (items.length === 0) return null;
              return (
                <Link
                  key={group.id}
                  href={localizeHref(locale, `/products/category/${group.id}`)}
                  className="inline-flex items-center gap-1.5 rounded-sm border border-border bg-bg px-3 py-1.5 text-xs font-medium text-ink transition-colors duration-ui hover:border-accent/50 hover:text-accent sm:text-sm"
                >
                  <span>{group.shortName}</span>
                  <span className="font-mono text-[11px] text-secondary">
                    ({items.length})
                  </span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-8 space-y-10 sm:mt-10 sm:space-y-14">
            {catalog.groups.map((group) => {
              const items = productsByGroup.get(group.id) ?? [];
              if (items.length === 0) return null;
              const categoryHref = localizeHref(
                locale,
                `/products/category/${group.id}`,
              );

              return (
                <section
                  key={group.id}
                  id={group.id}
                  className="scroll-mt-20"
                >
                  <div className="flex flex-col justify-between gap-2 border-b border-border pb-3 sm:flex-row sm:items-end sm:pb-4">
                    <div>
                      <h2 className="flex flex-wrap items-baseline gap-2 text-lg font-semibold tracking-[-0.02em] text-ink sm:text-2xl">
                        <Link
                          href={categoryHref}
                          className="transition-colors hover:text-accent"
                        >
                          {group.name}
                        </Link>
                        <span className="font-mono text-sm font-medium text-secondary sm:text-base">
                          ({items.length})
                        </span>
                      </h2>
                      <p className="mt-1.5 text-xs leading-6 text-secondary sm:text-sm">
                        {group.description}
                      </p>
                    </div>
                    <Link
                      href={categoryHref}
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-accent transition-colors hover:text-accent-hover sm:text-sm"
                    >
                      <span>{t("categoryPage.viewCategory")}</span>
                      <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                    </Link>
                  </div>

                  <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-5 sm:gap-4 lg:grid-cols-4">
                    {items.map((product) => (
                      <ProductCard key={product.id} product={product} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        </Container>
      </section>
    </>
  );
}
