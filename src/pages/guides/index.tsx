import { GuidesIndexPage } from "@/features/guides/guides-index-page";
import type { GuideIndexData } from "@/types/guide";

type PageProps = {
  indexData: GuideIndexData;
};

export default function Page({ indexData }: PageProps) {
  return <GuidesIndexPage indexData={indexData} />;
}

export async function getStaticProps() {
  const { guidesIndexDefaultStaticProps } = await import("@/i18n/static");
  return guidesIndexDefaultStaticProps();
}
