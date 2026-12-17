import { ApplicationsIndexPage } from "@/features/applications/applications-index-page";
import type { ApplicationIndexData } from "@/types/application";

type PageProps = {
  indexData: ApplicationIndexData;
};

export default function Page({ indexData }: PageProps) {
  return <ApplicationsIndexPage indexData={indexData} />;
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
  const { applicationsIndexLocaleStaticProps } = await import("@/i18n/static");
  return applicationsIndexLocaleStaticProps(params?.locale ?? "");
}
