import { ProductDetailPage } from "@/features/products/product-detail-page";
import type { ProductPageData } from "@/types/product";

type PageProps = {
  pageData: ProductPageData;
};

export default function Page({ pageData }: PageProps) {
  return <ProductDetailPage pageData={pageData} />;
}

export async function getStaticPaths() {
  const { productStaticPaths } = await import("@/i18n/static");
  return productStaticPaths();
}

export async function getStaticProps({
  params,
}: {
  params?: { slug?: string };
}) {
  const { productStaticProps } = await import("@/i18n/static");
  return productStaticProps(params?.slug ?? "");
}
