import { HomePage } from "@/features/home/home-page";
import type { HomeCatalogData } from "@/types/product";

type PageProps = {
  catalog: HomeCatalogData;
};

export default function Page({ catalog }: PageProps) {
  return <HomePage catalog={catalog} />;
}

export async function getStaticPaths() {
  const { alternateStaticPaths } = await import("@/i18n/static");
  return alternateStaticPaths();
}

export async function getStaticProps({
  params,
}: {
  params?: { locale?: string };
}) {
  const { homeLocaleStaticProps } = await import("@/i18n/static");
  return homeLocaleStaticProps(params?.locale ?? "");
}
