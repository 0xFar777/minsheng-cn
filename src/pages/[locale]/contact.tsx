import { ContactPage } from "@/features/contact/contact-page";
import type { ContactPageContent } from "@/types/site-pages";

export default function Page({ content }: { content: ContactPageContent }) {
  return <ContactPage content={content} />;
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
  const { contactLocaleStaticProps } = await import("@/i18n/static");
  return contactLocaleStaticProps(params?.locale ?? "");
}
