import { CapabilitiesPage } from "@/features/capabilities/capabilities-page";
import type { CapabilitiesPageContent } from "@/types/site-pages";

export default function Page({
  content,
}: {
  content: CapabilitiesPageContent;
}) {
  return <CapabilitiesPage content={content} />;
}

export async function getStaticProps() {
  const { capabilitiesDefaultStaticProps } = await import("@/i18n/static");
  return capabilitiesDefaultStaticProps();
}
