import { ProductCategoryPage } from "@/features/products/category-page";
import type { CategoryPageData } from "@/types/product";

type PageProps = {
  pageData: CategoryPageData;
};

export default function Page({ pageData }: PageProps) {
  return <ProductCategoryPage pageData={pageData} />;
}

export async function getStaticPaths() {
  const { categoryLocaleStaticPaths } = await import("@/i18n/static");
  return categoryLocaleStaticPaths();
}

export async function getStaticProps({
  params,
}: {
  params?: { locale?: string; group?: string };
}) {
  const { categoryLocaleStaticProps } = await import("@/i18n/static");
  return categoryLocaleStaticProps(params?.locale ?? "", params?.group ?? "");
}
