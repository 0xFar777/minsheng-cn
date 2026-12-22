import { ProductsPage } from "@/features/products/products-page";
import type { ProductsCatalogData } from "@/types/product";

type PageProps = {
  catalog: ProductsCatalogData;
};

export default function Page({ catalog }: PageProps) {
  return <ProductsPage catalog={catalog} />;
}

export async function getStaticProps() {
  const { productsIndexDefaultStaticProps } = await import("@/i18n/static");
  return productsIndexDefaultStaticProps();
}
