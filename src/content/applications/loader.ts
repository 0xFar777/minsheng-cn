import {
  APPLICATION_BASES,
  getApplicationBase,
} from "@/content/applications/catalog";
import {
  APPLICATIONS_LOCALE_ZH,
  type ApplicationLocaleBundle,
} from "@/content/applications/locales/zh";
import { loadGuidesIndex } from "@/content/guides/loader";
import { loadProductSummary } from "@/content/products/loader";
import type { Locale } from "@/i18n/config";
import type {
  ApplicationBase,
  ApplicationIndexData,
  ApplicationPageData,
  LocalizedApplicationSummary,
} from "@/types/application";
import type {
  GuideCoverSide,
  GuideFurtherReadingLink,
  ResolvedGuideCoverQuad,
} from "@/types/guide";

const APPLICATIONS_BY_LOCALE: Record<Locale, ApplicationLocaleBundle> = {
  zh: APPLICATIONS_LOCALE_ZH,
};

function toCoverSide(
  productId: string,
  locale: Locale,
): GuideCoverSide | undefined {
  const summary = loadProductSummary(productId, locale);
  if (!summary) return undefined;
  const side: GuideCoverSide = {
    name: summary.name,
    keySpec: summary.keySpec,
  };
  if (summary.brand !== "die-cut") {
    side.brandLabel = summary.brandLabel;
  }
  if (summary.images[0]) {
    side.image = summary.images[0];
  }
  return side;
}

function resolveCoverQuad(
  base: ApplicationBase,
  locale: Locale,
): ResolvedGuideCoverQuad | undefined {
  const [id1, id2, id3, id4] = base.coverQuadProductIds;
  const s1 = toCoverSide(id1, locale);
  const s2 = toCoverSide(id2, locale);
  const s3 = toCoverSide(id3, locale);
  const s4 = toCoverSide(id4, locale);
  if (!s1 || !s2 || !s3 || !s4) return undefined;
  return {
    items: [s1, s2, s3, s4],
  };
}

function toApplicationSummary(
  base: ApplicationBase,
  bundle: ApplicationLocaleBundle,
  locale: Locale,
): LocalizedApplicationSummary | undefined {
  const detail = bundle[base.slug] ?? APPLICATIONS_LOCALE_ZH[base.slug];
  if (!detail) return undefined;
  const coverQuad = resolveCoverQuad(base, locale);
  return {
    slug: base.slug,
    sort: base.sort,
    iconKey: base.iconKey,
    shortLabel: detail.shortLabel,
    title: detail.title,
    lead: detail.lead,
    coverImage: base.coverImage,
    ...(coverQuad ? { coverQuad } : {}),
    badges: detail.badges,
    productCount: base.relatedProductIds.length,
  };
}

export function loadApplicationsIndex(locale: Locale): ApplicationIndexData {
  const bundle = APPLICATIONS_BY_LOCALE[locale];
  const applications = APPLICATION_BASES.flatMap((base) => {
    const summary = toApplicationSummary(base, bundle, locale);
    return summary ? [summary] : [];
  });
  return {
    applications,
  };
}

export function loadApplicationPageData(
  slug: string,
  locale: Locale,
): ApplicationPageData | undefined {
  const base = getApplicationBase(slug);
  if (!base) return undefined;

  const bundle = APPLICATIONS_BY_LOCALE[locale];
  const detail = bundle[slug] ?? APPLICATIONS_LOCALE_ZH[slug];
  if (!detail) return undefined;

  const coverQuad = resolveCoverQuad(base, locale);

  const relatedProducts = base.relatedProductIds.flatMap((id) => {
    const summary = loadProductSummary(id, locale);
    return summary ? [summary] : [];
  });

  const { guides } = loadGuidesIndex(locale);
  const guideBySlug = new Map(guides.map((g) => [g.slug, g]));
  const relatedGuides = base.relatedGuideSlugs.flatMap((guideSlug) => {
    const item = guideBySlug.get(guideSlug);
    return item ? [item] : [];
  });

  const otherApplications = APPLICATION_BASES.filter(
    (item) => item.slug !== slug,
  ).flatMap((item) => {
    const summary = toApplicationSummary(item, bundle, locale);
    return summary ? [summary] : [];
  });

  return {
    application: {
      slug: base.slug,
      iconKey: base.iconKey,
      publishedAt: base.publishedAt,
      updatedAt: base.updatedAt,
      coverImage: base.coverImage,
      shortLabel: detail.shortLabel,
    },
    detail,
    ...(coverQuad ? { coverQuad } : {}),
    relatedProducts,
    relatedGuides,
    otherApplications,
  };
}

export function loadCompactApplicationsForGuide(
  guideSlug: string,
  locale: Locale,
): GuideFurtherReadingLink[] {
  const bundle = APPLICATIONS_BY_LOCALE[locale];
  return APPLICATION_BASES.filter((base) =>
    base.relatedGuideSlugs.includes(guideSlug),
  )
    .slice(0, 2)
    .flatMap((base) => {
      const detail = bundle[base.slug] ?? APPLICATIONS_LOCALE_ZH[base.slug];
      if (!detail) return [];
      return [{ slug: base.slug, title: detail.title }];
    });
}

export function loadApplicationsForProduct(
  productId: string,
  locale: Locale,
): LocalizedApplicationSummary[] {
  const bundle = APPLICATIONS_BY_LOCALE[locale];
  return APPLICATION_BASES.filter((base) =>
    base.relatedProductIds.includes(productId),
  ).flatMap((base) => {
    const summary = toApplicationSummary(base, bundle, locale);
    return summary ? [summary] : [];
  });
}

export function loadApplicationsForProducts(
  productIds: readonly string[],
  locale: Locale,
  limit?: number,
): LocalizedApplicationSummary[] {
  const idSet = new Set(productIds);
  const bundle = APPLICATIONS_BY_LOCALE[locale];
  const matched = APPLICATION_BASES.filter((base) =>
    base.relatedProductIds.some((id) => idSet.has(id)),
  ).flatMap((base) => {
    const summary = toApplicationSummary(base, bundle, locale);
    return summary ? [summary] : [];
  });
  return typeof limit === "number" ? matched.slice(0, limit) : matched;
}
