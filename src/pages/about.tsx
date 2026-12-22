import { AboutPage } from "@/features/about/about-page";
import type { AboutPageContent } from "@/types/site-pages";

export default function About({ content }: { content: AboutPageContent }) {
  return <AboutPage content={content} />;
}

export async function getStaticProps() {
  const { aboutDefaultStaticProps } = await import("@/i18n/static");
  return aboutDefaultStaticProps();
}
