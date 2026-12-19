import { HomePage } from "@/features/home/home-page";
import type { HomePageCatalogData } from "@/types/product";

type PageProps = {
  catalog: HomePageCatalogData;
};

export default function Page({ catalog }: PageProps) {
  return <HomePage catalog={catalog} />;
}

export async function getStaticProps() {
  const { homeDefaultStaticProps } = await import("@/i18n/static");
  return homeDefaultStaticProps();
}
