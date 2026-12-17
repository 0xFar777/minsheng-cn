import { PrivacyPage } from "@/features/legal/privacy-page";

export default function Page() {
  return <PrivacyPage />;
}

export async function getStaticProps() {
  const { defaultStaticProps } = await import("@/i18n/static");
  return defaultStaticProps();
}
