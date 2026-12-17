import { ProductCategoryPage } from "@/features/products/category-page";
import type { CategoryPageData } from "@/types/product";

type PageProps = {
  pageData: CategoryPageData;
};

export default function Page({ pageData }: PageProps) {
  return <ProductCategoryPage pageData={pageData} />;
}

export async function getStaticPaths() {
  const { categoryStaticPaths } = await import("@/i18n/static");
  return categoryStaticPaths();
}

export async function getStaticProps({
  params,
}: {
  params?: { group?: string };
}) {
  const { categoryStaticProps } = await import("@/i18n/static");
  return categoryStaticProps(params?.group ?? "");
}
