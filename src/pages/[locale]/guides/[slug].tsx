import { GuideDetailPage } from "@/features/guides/guide-detail-page";
import type { GuidePageData } from "@/types/guide";

type PageProps = {
  pageData: GuidePageData;
};

export default function Page({ pageData }: PageProps) {
  return <GuideDetailPage pageData={pageData} />;
}

export async function getStaticPaths() {
  const { guideLocaleStaticPaths } = await import("@/i18n/static");
  return guideLocaleStaticPaths();
}

export async function getStaticProps({
  params,
}: {
  params?: { locale?: string; slug?: string };
}) {
  const { guideLocaleStaticProps } = await import("@/i18n/static");
  return guideLocaleStaticProps(params?.locale ?? "", params?.slug ?? "");
}
