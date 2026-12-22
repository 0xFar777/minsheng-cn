import { PrivacyPage } from "@/features/legal/privacy-page";

export default function Page() {
  return <PrivacyPage />;
}

export async function getStaticProps() {
  const { privacyDefaultStaticProps } = await import("@/i18n/static");
  return privacyDefaultStaticProps();
}
