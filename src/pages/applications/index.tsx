import { ApplicationsIndexPage } from "@/features/applications/applications-index-page";
import type { ApplicationIndexData } from "@/types/application";

type PageProps = {
  indexData: ApplicationIndexData;
};

export default function Page({ indexData }: PageProps) {
  return <ApplicationsIndexPage indexData={indexData} />;
}

export async function getStaticProps() {
  const { applicationsIndexDefaultStaticProps } = await import(
    "@/i18n/static"
  );
  return applicationsIndexDefaultStaticProps();
}
