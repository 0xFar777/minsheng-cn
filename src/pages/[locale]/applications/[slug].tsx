import { ApplicationDetailPage } from "@/features/applications/application-detail-page";
import type { ApplicationPageData } from "@/types/application";

type PageProps = {
  pageData: ApplicationPageData;
};

export default function Page({ pageData }: PageProps) {
  return <ApplicationDetailPage pageData={pageData} />;
}

export async function getStaticPaths() {
  const { applicationLocaleStaticPaths } = await import("@/i18n/static");
  return applicationLocaleStaticPaths();
}

export async function getStaticProps({
  params,
}: {
  params?: { locale?: string; slug?: string };
}) {
  const { applicationLocaleStaticProps } = await import("@/i18n/static");
  return applicationLocaleStaticProps(
    params?.locale ?? "",
    params?.slug ?? "",
  );
}
