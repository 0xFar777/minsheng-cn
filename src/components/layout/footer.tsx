import {
  BookOpen,
  Building2,
  ChevronDown,
  Cpu,
  Factory,
  LayoutGrid,
  Phone,
  Shield,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { TOTAL_PRODUCTS } from "@/content/site/counts";
import { getCompanyName, site } from "@/content/site/company";
import {
  footerCategoriesByLocale,
  footerGuidesByLocale,
  footerPopularProductsByLocale,
} from "@/content/site/footer-links";
import { localizeHref } from "@/i18n/config";
import { useLocale } from "@/i18n";
import { cn } from "@/utils/cn";

type FooterGroupKey = "categories" | "popular" | "guides";

type FooterLinkSectionProps = {
  groupKey: FooterGroupKey;
  heading: string;
  items: ReadonlyArray<{ href: string; label: string }>;
  isOpen: boolean;
  onToggle: (key: FooterGroupKey) => void;
  twoColumnsMobile?: boolean;
};

function FooterLinkSection({
  groupKey,
  heading,
  items,
  isOpen,
  onToggle,
  twoColumnsMobile = false,
}: FooterLinkSectionProps) {
  const listId = `footer-group-${groupKey}`;

  return (
    <div className="border-b border-border md:border-b-0">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={listId}
        onClick={() => onToggle(groupKey)}
        className="flex w-full items-center justify-between py-3 text-left text-xs font-semibold tracking-tight text-ink md:hidden"
      >
        <span className="inline-flex items-baseline gap-1.5">
          <span>{heading}</span>
          <span className="font-mono text-[11px] font-normal text-secondary">
            ({items.length})
          </span>
        </span>
        <Icon
          icon={ChevronDown}
          className={cn(
            "h-4 w-4 text-secondary transition-transform duration-ui",
            isOpen && "rotate-180 text-ink",
          )}
        />
      </button>

      <p className="hidden text-xs font-semibold tracking-tight text-ink md:block">
        {heading}
      </p>

      <ul
        id={listId}
        className={cn(
          "text-xs text-secondary md:mt-3 md:block md:space-y-1.5 md:pb-0",
          isOpen
            ? twoColumnsMobile
              ? "grid grid-cols-2 gap-x-4 gap-y-2 pb-3.5"
              : "space-y-2 pb-3.5"
            : "hidden",
        )}
      >
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="inline-flex min-h-7 items-center py-1 leading-5 transition-colors duration-ui hover:text-ink"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const router = useRouter();
  const [openGroups, setOpenGroups] = useState<Record<FooterGroupKey, boolean>>(
    {
      categories: false,
      popular: false,
      guides: false,
    },
  );

  const isProductDetail = router.pathname === "/products/[slug]";

  const toggleGroup = (key: FooterGroupKey) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const categoryItems = footerCategoriesByLocale[locale].map((cat) => ({
    href: localizeHref(locale, `/products/category/${cat.id}`),
    label: cat.label,
  }));
  const popularItems = footerPopularProductsByLocale[locale].map((item) => ({
    href: localizeHref(locale, `/products/${item.id}`),
    label: item.label,
  }));
  const guideItems = footerGuidesByLocale[locale].map((guide) => ({
    href: localizeHref(locale, `/guides/${guide.slug}`),
    label: guide.label,
  }));

  const gonganRecordCode = site.gonganBeian.replace(/\D/g, "");

  return (
    <footer className="mt-auto border-t border-border bg-muted">
      <Container
        wide
        className={cn(
          isProductDetail
            ? "pt-6 pb-[calc(5.25rem+env(safe-area-inset-bottom))] sm:pt-8 lg:py-10"
            : "py-6 sm:py-8 lg:py-10",
        )}
      >
        <div className="flex flex-col md:grid md:grid-cols-2 md:gap-8 md:border-b md:border-border md:pb-8 lg:grid-cols-[1.2fr_1fr_1fr_1.15fr]">
          {/* Column 1: Brand + Quick Navigation */}
          <div className="space-y-2.5 border-b border-border pb-4 md:space-y-3 md:border-b-0 md:pb-0">
            <Link
              href={localizeHref(locale, "/")}
              className="inline-flex items-center gap-2.5 text-ink hover:text-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/mark.webp"
                alt=""
                aria-hidden="true"
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
                className="h-8 w-8 shrink-0 object-contain"
              />
              <span className="text-sm font-semibold tracking-tight">
                {getCompanyName(locale)}
              </span>
            </Link>
            <p className="text-xs leading-5 text-secondary">
              {t("site.slogan")}
            </p>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2 pt-1 text-xs text-secondary lg:grid-cols-1 lg:gap-y-1.5">
              <li>
                <Link
                  href={localizeHref(locale, "/products")}
                  className="inline-flex min-h-8 items-center gap-1.5 py-1 hover:text-ink"
                >
                  <Icon
                    icon={LayoutGrid}
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                  />
                  <span>
                    {t("footer.allProducts", { count: TOTAL_PRODUCTS })}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href={localizeHref(locale, "/guides")}
                  className="inline-flex min-h-8 items-center gap-1.5 py-1 hover:text-ink"
                >
                  <Icon
                    icon={BookOpen}
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                  />
                  <span>{t("footer.allGuides")}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={localizeHref(locale, "/capabilities")}
                  className="inline-flex min-h-8 items-center gap-1.5 py-1 hover:text-ink"
                >
                  <Icon
                    icon={Factory}
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                  />
                  <span>{t("footer.factory")}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={localizeHref(locale, "/applications")}
                  className="inline-flex min-h-8 items-center gap-1.5 py-1 hover:text-ink"
                >
                  <Icon
                    icon={Cpu}
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                  />
                  <span>{t("footer.allApplications")}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={localizeHref(locale, "/about")}
                  className="inline-flex min-h-8 items-center gap-1.5 py-1 hover:text-ink"
                >
                  <Icon
                    icon={Building2}
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                  />
                  <span>{t("footer.about")}</span>
                </Link>
              </li>
              <li>
                <Link
                  href={localizeHref(locale, "/contact")}
                  className="inline-flex min-h-8 items-center gap-1.5 py-1 hover:text-ink"
                >
                  <Icon
                    icon={Phone}
                    className="h-3.5 w-3.5 shrink-0 text-accent"
                  />
                  <span>{t("footer.contact")}</span>
                </Link>
              </li>
            </ul>
          </div>

          <FooterLinkSection
            groupKey="categories"
            heading={t("footer.categoriesHeading")}
            items={categoryItems}
            isOpen={openGroups.categories}
            onToggle={toggleGroup}
            twoColumnsMobile
          />

          <FooterLinkSection
            groupKey="popular"
            heading={t("footer.popularHeading")}
            items={popularItems}
            isOpen={openGroups.popular}
            onToggle={toggleGroup}
            twoColumnsMobile
          />

          <FooterLinkSection
            groupKey="guides"
            heading={t("footer.guidesHeading")}
            items={guideItems}
            isOpen={openGroups.guides}
            onToggle={toggleGroup}
          />
        </div>

        {/* Bottom Copyright + Privacy */}
        <div className="flex flex-col items-center gap-3 pt-5 text-center text-xs text-secondary md:pt-6">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            <p>
              © {site.copyrightYear} {getCompanyName(locale)}
            </p>
            <Link
              href={localizeHref(locale, "/privacy")}
              className="inline-flex min-h-8 items-center gap-1.5 py-1 hover:text-ink"
            >
              <Icon icon={Shield} className="h-3.5 w-3.5" />
              {t("footer.privacy")}
            </Link>
            {site.icpBeian ? (
              <a
                href="https://beian.miit.gov.cn/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-ink"
              >
                {site.icpBeian}
              </a>
            ) : null}
            {site.gonganBeian ? (
              <a
                href={
                  gonganRecordCode
                    ? `https://beian.mps.gov.cn/#/query/webSearch?code=${gonganRecordCode}`
                    : "https://beian.mps.gov.cn/"
                }
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-ink"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/gongan-beian.png"
                  alt=""
                  aria-hidden="true"
                  width={62}
                  height={67}
                  loading="lazy"
                  decoding="async"
                  className="h-4 w-auto shrink-0 object-contain"
                />
                <span>{site.gonganBeian}</span>
              </a>
            ) : null}
          </div>
        </div>

        <p className="mt-4 border-t border-border/60 pt-3.5 text-center text-[11px] leading-5 text-secondary/85 md:text-left">
          {t("footer.trademarkDisclaimer")}
        </p>
      </Container>
    </footer>
  );
}
