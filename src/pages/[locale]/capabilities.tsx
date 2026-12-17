import { CapabilitiesPage } from "@/features/capabilities/capabilities-page";
import type { CapabilitiesPageContent } from "@/types/site-pages";

export default function Page({
  content,
}: {
  content: CapabilitiesPageContent;
}) {
  return <CapabilitiesPage content={content} />;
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
  const { capabilitiesLocaleStaticProps } = await import("@/i18n/static");
  return capabilitiesLocaleStaticProps(params?.locale ?? "");
}
