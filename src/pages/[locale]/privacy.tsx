import { PrivacyPage } from "@/features/legal/privacy-page";

export default function Page() {
  return <PrivacyPage />;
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
  const { localeStaticProps } = await import("@/i18n/static");
  return localeStaticProps(params?.locale ?? "");
}
