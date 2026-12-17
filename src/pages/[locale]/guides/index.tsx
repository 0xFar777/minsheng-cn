import { GuidesIndexPage } from "@/features/guides/guides-index-page";
import type { GuideIndexData } from "@/types/guide";

type PageProps = {
  indexData: GuideIndexData;
};

export default function Page({ indexData }: PageProps) {
  return <GuidesIndexPage indexData={indexData} />;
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
  const { guidesIndexLocaleStaticProps } = await import("@/i18n/static");
  return guidesIndexLocaleStaticProps(params?.locale ?? "");
}
