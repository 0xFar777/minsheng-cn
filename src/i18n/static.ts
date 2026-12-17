import { getApplicationIds } from "@/content/applications/catalog";
import {
  loadApplicationPageData,
  loadApplicationsForProduct,
  loadApplicationsForProducts,
  loadApplicationsIndex,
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
  loadProductPageData,
} from "@/content/products/loader";
import { defaultLocale, isLocale, translatedLocales } from "@/i18n/config";
import { messagesFor } from "@/i18n/messages";

export function defaultStaticProps() {
  const locale = defaultLocale();
  return { props: { locale, messages: messagesFor(locale) } };
}

export function homeDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      catalog: loadHomeCatalog(locale),
    },
  };
}

export function alternateStaticPaths() {
  return {
    paths: translatedLocales().map((locale) => ({ params: { locale } })),
    fallback: false as const,
  };
}

export function localeStaticProps(locale: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
  return { props: { locale, messages: messagesFor(locale) } };
}

export function homeLocaleStaticProps(locale: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
  return {
    props: {
      locale,
      messages: messagesFor(locale),
      catalog: loadHomeCatalog(locale),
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

export function capabilitiesLocaleStaticProps(locale: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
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

export function contactLocaleStaticProps(locale: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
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

export function productLocaleStaticPaths() {
  return {
    paths: translatedLocales().flatMap((locale) =>
      getProductIds().map((slug) => ({
        params: { locale, slug },
      })),
    ),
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

export function productLocaleStaticProps(locale: string, slug: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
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

export function guidesIndexLocaleStaticProps(locale: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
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

export function guideLocaleStaticPaths() {
  return {
    paths: translatedLocales().flatMap((locale) =>
      getGuideIds().map((slug) => ({
        params: { locale, slug },
      })),
    ),
    fallback: false as const,
  };
}

export function guideStaticProps(slug: string) {
  const locale = defaultLocale();
  const pageData = loadGuidePageData(slug, locale);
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

export function guideLocaleStaticProps(locale: string, slug: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
  const pageData = loadGuidePageData(slug, locale);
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

export function applicationsIndexLocaleStaticProps(locale: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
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

export function applicationLocaleStaticPaths() {
  return {
    paths: translatedLocales().flatMap((locale) =>
      getApplicationIds().map((slug) => ({
        params: { locale, slug },
      })),
    ),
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

export function applicationLocaleStaticProps(locale: string, slug: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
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

export function categoryLocaleStaticPaths() {
  return {
    paths: translatedLocales().flatMap((locale) =>
      getProductGroupIds().map((group) => ({
        params: { locale, group },
      })),
    ),
    fallback: false as const,
  };
}

function buildCategoryStaticResult(
  locale: ReturnType<typeof defaultLocale>,
  group: string,
) {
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

export function categoryStaticProps(group: string) {
  return buildCategoryStaticResult(defaultLocale(), group);
}

export function categoryLocaleStaticProps(locale: string, group: string) {
  if (!isLocale(locale) || !translatedLocales().includes(locale)) {
    return { notFound: true as const };
  }
  return buildCategoryStaticResult(locale, group);
}
