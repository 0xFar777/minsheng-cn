import { ContactPage } from "@/features/contact/contact-page";
import type { ContactPageContent } from "@/types/site-pages";

export default function Page({ content }: { content: ContactPageContent }) {
  return <ContactPage content={content} />;
}

export async function getStaticProps() {
  const { contactDefaultStaticProps } = await import("@/i18n/static");
  return contactDefaultStaticProps();
}
