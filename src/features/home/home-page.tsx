import { LayoutGrid } from "lucide-react";
import { useTranslation } from "react-i18next";
import {
  itemListJsonLd,
  organizationJsonLd,
  PageMeta,
  websiteJsonLd,
} from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { brandNameByLocale, homeSeoByLocale } from "@/content/site/seo";
import { Contact } from "@/features/home/contact";
import { Hero, HERO_FACTORY_PHOTO } from "@/features/home/hero";
import { WorkshopSection } from "@/features/manufacturing/workshop-section";
import { FeaturedProductsGrid } from "@/features/products/featured-products-grid";
import { useLocale } from "@/i18n";
import { localeHtmlLang, localizeHref } from "@/i18n/config";
import type { HomePageCatalogData } from "@/types/product";
import { webpMediaUrl } from "@/utils/media-url";

export function HomePage({ catalog }: { catalog: HomePageCatalogData }) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const seo = homeSeoByLocale[locale];
  const about = seo.description;
  const title = seo.title;
  const siteName = brandNameByLocale[locale];
  const catalogItems = catalog.featuredProducts.map((product) => ({
    name: product.name,
    path: localizeHref(locale, `/products/${product.id}`),
    image: product.images[0],
  }));

  return (
    <>
      <PageMeta
        title={title}
        description={about}
        keywords={seo.keywords}
        path={localizeHref(locale, "/")}
        preloadImage={webpMediaUrl(HERO_FACTORY_PHOTO)}
        jsonLd={[
          organizationJsonLd(about, locale),
          websiteJsonLd(
            siteName,
            about,
            localeHtmlLang(locale),
            localizeHref(locale, "/"),
          ),
          itemListJsonLd(t("productsSection.kicker"), catalogItems),
        ]}
      />
      <Hero hotItems={catalog.hotItems} />
      <section
        id="products"
        className="scroll-mt-16 border-b border-border bg-muted py-12 sm:py-section"
      >
        <Container wide>
          <Reveal className="mb-6 sm:mb-12">
            <header className="text-center">
              <p className="font-mono text-xs text-secondary">
                {t("productsSection.eyebrow")}
              </p>
              <p className="mt-2 inline-flex items-center gap-2 text-base font-semibold text-ink sm:mt-3 sm:text-lg">
                <Icon icon={LayoutGrid} className="text-accent" />
                {t("productsSection.kicker")}
              </p>
              <h2 className="display-balance mx-auto mt-3 max-w-3xl text-2xl font-medium leading-tight tracking-[-0.03em] text-ink sm:mt-8 sm:text-3xl lg:text-4xl">
                {t("productsSection.heading")}
              </h2>
              <p className="mx-auto mt-2.5 max-w-2xl text-sm leading-6 text-secondary sm:mt-5 sm:text-base sm:leading-7">
                {t("productsSection.intro")}
              </p>
            </header>
          </Reveal>
          <FeaturedProductsGrid
            products={catalog.featuredProducts}
            totalCount={catalog.totalProducts}
          />
        </Container>
      </section>
      <WorkshopSection />
      <Contact />
    </>
  );
}
