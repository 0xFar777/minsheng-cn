import { ProductDetailPage } from "@/features/products/product-detail-page";
import type { ProductPageData } from "@/types/product";

type PageProps = {
  pageData: ProductPageData;
};

export default function Page({ pageData }: PageProps) {
  return <ProductDetailPage pageData={pageData} />;
}

export async function getStaticPaths() {
  const { productLocaleStaticPaths } = await import("@/i18n/static");
  return productLocaleStaticPaths();
}

export async function getStaticProps({
  params,
}: {
  params?: { locale?: string; slug?: string };
}) {
  const { productLocaleStaticProps } = await import("@/i18n/static");
  return productLocaleStaticProps(params?.locale ?? "", params?.slug ?? "");
}
