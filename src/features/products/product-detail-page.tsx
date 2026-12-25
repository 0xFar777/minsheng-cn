import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  breadcrumbJsonLd,
  faqJsonLd,
  pageTitle,
  PageMeta,
  productJsonLd,
} from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import {
  buildHeroConverterLine,
  formatProductHeading,
} from "@/features/products/detail/converter-copy";
import { ProductDetailView } from "@/features/products/detail/ProductDetailView";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { ProductPageData } from "@/types/product";

export function ProductDetailPage({ pageData }: { pageData: ProductPageData }) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const { product, group, totalProducts, detail } = pageData;
  const pagePath = localizeHref(locale, `/products/${product.id}`);

  return (
    <>
      <PageMeta
        title={detail.seoTitle ?? pageTitle(detail.title, locale)}
        description={detail.seoDescription ?? (detail.lead || product.name)}
        keywords={`${product.name},${group.name},${product.brandLabel}模切定制,深圳模切厂`}
        path={pagePath}
        image={product.images[0]}
        jsonLd={[
          productJsonLd({
            product,
            group,
            detail,
            locale,
            path: pagePath,
            citations: (pageData.officialReferences ?? []).map(
              (ref) => ref.url,
            ),
            serviceName: formatProductHeading(product, detail, t),
            converterSummary: buildHeroConverterLine(product, locale, t),
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            {
              name: t("productsPage.heading"),
              path: localizeHref(locale, "/products"),
            },
            {
              name: group.name,
              path: localizeHref(locale, `/products/category/${group.id}`),
            },
            { name: detail.title, path: pagePath },
          ]),
          detail.pitfalls.length > 0 ? faqJsonLd(detail.pitfalls) : undefined,
        ]}
      />
      <section className="border-b border-border bg-muted pb-6 pt-3 sm:py-8">
        <Container wide className="px-3 sm:px-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={localizeHref(locale, "/products")}
              className="-ml-1 inline-flex items-center gap-1 text-sm font-medium text-secondary transition-colors duration-ui hover:text-ink sm:ml-0"
            >
              <Icon icon={ChevronLeft} className="h-4 w-4" />
              {t("productDetail.productCenter")}
            </Link>

            <nav
              aria-label={t("productDetail.breadcrumbAria")}
              className="hidden items-center gap-2 text-xs text-secondary sm:inline-flex"
            >
              <Link
                href={localizeHref(locale, `/products/category/${group.id}`)}
                className="hover:text-ink"
              >
                {group.name}
              </Link>
              <span className="opacity-40">/</span>
              <span className="font-medium text-ink">{product.name}</span>
            </nav>

            <span className="font-mono text-[11px] font-medium text-secondary sm:hidden">
              {String(product.sort).padStart(2, "0")} /{" "}
              {String(totalProducts).padStart(2, "0")}
            </span>
          </div>

          <div className="mt-2.5 sm:mt-5">
            <ProductDetailView
              key={`${locale}-${product.id}`}
              pageData={pageData}
            />
          </div>
        </Container>
      </section>
    </>
  );
}
