import {
  ArrowRight,
  BookOpen,
  Cpu,
  House,
  LayoutGrid,
  Phone,
} from "lucide-react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { pageTitle, PageMeta } from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { site } from "@/content/site/company";
import { TOTAL_GUIDES, TOTAL_PRODUCTS } from "@/content/site/counts";
import { footerCategoriesByLocale } from "@/content/site/footer-links";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import { telHref } from "@/utils/contact";

export default function NotFoundPage() {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const categories = footerCategoriesByLocale[locale];
  const phoneHref = telHref(site.contact.phones[0]);

  const quickLinks = [
    {
      href: localizeHref(locale, "/products"),
      icon: LayoutGrid,
      title: t("productsPage.heading"),
      desc: t("notFound.productsDesc", { count: TOTAL_PRODUCTS }),
    },
    {
      href: localizeHref(locale, "/guides"),
      icon: BookOpen,
      title: t("nav.guides"),
      desc: t("notFound.guidesDesc", { count: TOTAL_GUIDES }),
    },
    {
      href: localizeHref(locale, "/applications"),
      icon: Cpu,
      title: t("nav.applications"),
      desc: t("notFound.applicationsDesc"),
    },
    {
      href: localizeHref(locale, "/contact"),
      icon: Phone,
      title: t("nav.contact"),
      desc: t("notFound.contactDesc"),
    },
  ];

  return (
    <>
      <PageMeta
        title={pageTitle(t("notFound.heading"), locale)}
        index={false}
      />
      <section className="border-b border-border bg-muted py-14 sm:py-20">
        <Container wide>
          <div className="rounded-lg border border-border bg-bg p-6 text-center sm:p-10">
            <span className="inline-flex items-center rounded-sm bg-accent-soft px-3 py-1 font-mono text-xs font-semibold text-accent-text">
              404
            </span>
            <h1 className="display-balance mt-3 text-2xl font-semibold tracking-tight text-ink sm:text-4xl">
              {t("notFound.heading")}
            </h1>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-secondary sm:text-base sm:leading-7">
              {t("notFound.description")}
            </p>

            <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row sm:flex-wrap">
              <Link
                href={localizeHref(locale, "/products")}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm bg-accent px-5 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
              >
                <Icon icon={LayoutGrid} className="h-4 w-4" />
                <span>{t("notFound.browseProducts")}</span>
              </Link>
              <Link
                href={localizeHref(locale, "/")}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border bg-elevated px-5 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover"
              >
                <Icon icon={House} className="h-4 w-4" />
                <span>{t("nav.home")}</span>
              </Link>
              <a
                href={phoneHref}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-sm border border-border bg-elevated px-5 text-sm font-medium text-ink transition-colors duration-ui hover:border-border-hover"
              >
                <Icon icon={Phone} className="h-4 w-4 text-accent" />
                <span>{t("nav.contact")}</span>
              </a>
            </div>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group flex flex-col justify-between rounded-lg border border-border bg-bg p-5 transition-colors hover:border-accent/50"
              >
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink group-hover:text-accent">
                    <Icon icon={item.icon} className="h-4 w-4 text-accent" />
                    <span>{item.title}</span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-secondary">
                    {item.desc}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  <Icon icon={ArrowRight} className="h-3.5 w-3.5" />
                </span>
              </Link>
            ))}
          </div>

          <div className="mt-6 rounded-lg border border-border bg-bg p-5 sm:p-6">
            <h2 className="text-sm font-semibold tracking-tight text-ink sm:text-base">
              {t("notFound.categoriesHeading")}
            </h2>
            <div className="mt-3.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={localizeHref(locale, `/products/category/${cat.id}`)}
                  className="group flex items-center justify-between gap-2 rounded-md border border-border bg-elevated px-3.5 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent/50 hover:bg-bg hover:text-accent sm:text-sm"
                >
                  <span className="truncate">{cat.label}</span>
                  <Icon
                    icon={ArrowRight}
                    className="h-3.5 w-3.5 shrink-0 text-secondary group-hover:text-accent"
                  />
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

export async function getStaticProps() {
  const { notFoundDefaultStaticProps } = await import("@/i18n/static");
  return notFoundDefaultStaticProps();
}
