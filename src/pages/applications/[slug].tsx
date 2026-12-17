import { ApplicationDetailPage } from "@/features/applications/application-detail-page";
import type { ApplicationPageData } from "@/types/application";

type PageProps = {
  pageData: ApplicationPageData;
};

export default function Page({ pageData }: PageProps) {
  return <ApplicationDetailPage pageData={pageData} />;
}

export async function getStaticPaths() {
  const { applicationStaticPaths } = await import("@/i18n/static");
  return applicationStaticPaths();
}

export async function getStaticProps({
  params,
}: {
  params?: { slug?: string };
}) {
  const { applicationStaticProps } = await import("@/i18n/static");
  return applicationStaticProps(params?.slug ?? "");
}
