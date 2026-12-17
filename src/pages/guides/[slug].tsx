import { GuideDetailPage } from "@/features/guides/guide-detail-page";
import type { GuidePageData } from "@/types/guide";

type PageProps = {
  pageData: GuidePageData;
};

export default function Page({ pageData }: PageProps) {
  return <GuideDetailPage pageData={pageData} />;
}

export async function getStaticPaths() {
  const { guideStaticPaths } = await import("@/i18n/static");
  return guideStaticPaths();
}

export async function getStaticProps({
  params,
}: {
  params?: { slug?: string };
}) {
  const { guideStaticProps } = await import("@/i18n/static");
  return guideStaticProps(params?.slug ?? "");
}
