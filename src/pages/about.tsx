import type { InferGetStaticPropsType } from "next";
import { AboutPage } from "@/features/about/about-page";
import { aboutDefaultStaticProps } from "@/i18n/static";

export const getStaticProps = aboutDefaultStaticProps;

export default function About({
  content,
}: InferGetStaticPropsType<typeof getStaticProps>) {
  return <AboutPage content={content} />;
}
