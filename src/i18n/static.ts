import { loadAboutContent } from "@/content/about/loader";
import { getApplicationIds } from "@/content/applications/catalog";
import {
  loadApplicationPageData,
  loadApplicationsForProduct,
  loadApplicationsForProducts,
  loadApplicationsIndex,
  loadCompactApplicationsForGuide,
} from "@/content/applications/loader";
import { loadCapabilitiesContent } from "@/content/capabilities/loader";
import { loadContactContent } from "@/content/contact/loader";
import { getGuideIds } from "@/content/guides/catalog";
import {
  loadGuidePageData,
  loadGuidesForProduct,
  loadGuidesForProducts,
  loadGuidesIndex,
} from "@/content/guides/loader";
import { getProductGroupIds, getProductIds } from "@/content/products/catalog";
import {
  loadCategoryPageData,
  loadHomeCatalog,
  loadHomePageCatalog,
  loadProductPageData,
} from "@/content/products/loader";
import { defaultLocale } from "@/i18n/config";
import { messagesFor, type HomeMessages, type Messages } from "@/i18n/messages";

export function defaultStaticProps() {
  const locale = defaultLocale();
  return { props: { locale, messages: messagesFor(locale) } };
}

function pickHomeMessages(m: Messages): HomeMessages {
  return {
    site: m.site,
    nav: m.nav,
    footer: m.footer,
    language: m.language,
    hero: m.hero,
    productsSection: m.productsSection,
    workshop: m.workshop,
    contact: m.contact,
  };
}

export function homeDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: pickHomeMessages(messagesFor(locale)),
      catalog: loadHomePageCatalog(locale),
    },
  };
}

export function productsIndexDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      catalog: loadHomeCatalog(locale),
    },
  };
}

export function aboutDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      content: loadAboutContent(locale),
    },
  };
}

export function capabilitiesDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      content: loadCapabilitiesContent(locale),
    },
  };
}

export function contactDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      content: loadContactContent(locale),
    },
  };
}

export function productStaticPaths() {
  return {
    paths: getProductIds().map((slug) => ({
      params: { slug },
    })),
    fallback: false as const,
  };
}

export function productStaticProps(slug: string) {
  const locale = defaultLocale();
  const pageData = loadProductPageData(slug, locale);
  if (!pageData) {
    return { notFound: true as const };
  }
  const relatedGuides = loadGuidesForProduct(slug, locale);
  const relatedApplications = loadApplicationsForProduct(slug, locale);
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      pageData: {
        ...pageData,
        ...(relatedGuides.length > 0 ? { relatedGuides } : {}),
        ...(relatedApplications.length > 0 ? { relatedApplications } : {}),
      },
    },
  };
}

export function guidesIndexDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      indexData: loadGuidesIndex(locale),
    },
  };
}

export function guideStaticPaths() {
  return {
    paths: getGuideIds().map((slug) => ({
      params: { slug },
    })),
    fallback: false as const,
  };
}

export function guideStaticProps(slug: string) {
  const locale = defaultLocale();
  const pageData = loadGuidePageData(slug, locale);
  if (!pageData) {
    return { notFound: true as const };
  }
  const relatedApplications = loadCompactApplicationsForGuide(slug, locale);
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      pageData: {
        ...pageData,
        ...(relatedApplications.length > 0 ? { relatedApplications } : {}),
      },
    },
  };
}

export function applicationsIndexDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      indexData: loadApplicationsIndex(locale),
    },
  };
}

export function applicationStaticPaths() {
  return {
    paths: getApplicationIds().map((slug) => ({
      params: { slug },
    })),
    fallback: false as const,
  };
}

export function applicationStaticProps(slug: string) {
  const locale = defaultLocale();
  const pageData = loadApplicationPageData(slug, locale);
  if (!pageData) {
    return { notFound: true as const };
  }
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      pageData,
    },
  };
}

export function categoryStaticPaths() {
  return {
    paths: getProductGroupIds().map((group) => ({
      params: { group },
    })),
    fallback: false as const,
  };
}

export function categoryStaticProps(group: string) {
  const locale = defaultLocale();
  const pageData = loadCategoryPageData(group, locale);
  if (!pageData) {
    return { notFound: true as const };
  }
  const productIds = pageData.products.map((p) => p.id);
  const relatedGuides = loadGuidesForProducts(productIds, locale);
  const relatedApplications = loadApplicationsForProducts(productIds, locale);
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      pageData: {
        ...pageData,
        ...(relatedGuides.length > 0 ? { relatedGuides } : {}),
        ...(relatedApplications.length > 0 ? { relatedApplications } : {}),
      },
    },
  };
}
