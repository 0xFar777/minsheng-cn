import { House } from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { pageTitle, PageMeta } from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { localizeHref } from "@/i18n/config";
import { useLocale } from "@/i18n";

export default function NotFoundPage() {
  const { t } = useTranslation("common");
  const locale = useLocale();

  return (
    <Container className="py-section text-center">
      <PageMeta
        title={pageTitle(t("notFound.heading"), locale)}
        index={false}
      />
      <h1 className="text-3xl font-semibold tracking-tight text-ink">
        {t("notFound.heading")}
      </h1>
      <Link
        href={localizeHref(locale, "/")}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-ink"
      >
        <Icon icon={House} className="h-4 w-4" />
        {t("nav.home")}
      </Link>
    </Container>
  );
}

export async function getStaticProps() {
  const { notFoundDefaultStaticProps } = await import("@/i18n/static");
  return notFoundDefaultStaticProps();
}
