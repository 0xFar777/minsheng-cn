import { HomePage } from "@/features/home/home-page";
import type { HomeCatalogData } from "@/types/product";

type PageProps = {
  catalog: HomeCatalogData;
};

export default function Page({ catalog }: PageProps) {
  return <HomePage catalog={catalog} />;
}

export async function getStaticProps() {
  const { homeDefaultStaticProps } = await import("@/i18n/static");
  return homeDefaultStaticProps();
}
