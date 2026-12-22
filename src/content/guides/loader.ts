import { getGuideBase, GUIDE_BASES } from "@/content/guides/catalog";
import {
  GUIDES_LOCALE_ZH,
  type GuideLocaleBundle,
} from "@/content/guides/locales/zh";
import { loadProductSummary } from "@/content/products/loader";
import {
  getGuideOfficialReferences,
  officialRefUiByLocale,
} from "@/content/site/official-references";
import type { Locale } from "@/i18n/config";
import type {
  GuideBase,
  GuideCoverSide,
  GuideFurtherReadingLink,
  GuideIndexData,
  GuidePageData,
  LocalizedGuideSummary,
  ResolvedGuideCoverPair,
  ResolvedGuideCoverQuad,
} from "@/types/guide";

const GUIDES_BY_LOCALE: Record<Locale, GuideLocaleBundle> = {
  zh: GUIDES_LOCALE_ZH,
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

function resolveCoverPair(
  base: GuideBase,
  locale: Locale,
): ResolvedGuideCoverPair | undefined {
  if (!base.coverPair) return undefined;
  const left = toCoverSide(base.coverPair.leftProductId, locale);
  const right = toCoverSide(base.coverPair.rightProductId, locale);
  if (!left || !right) return undefined;
  return {
    left,
    right,
    badge: base.coverPair.badge,
  };
}

function resolveCoverQuad(
  base: GuideBase,
  locale: Locale,
): ResolvedGuideCoverQuad | undefined {
  if (!base.coverQuad) return undefined;
  const [id1, id2, id3, id4] = base.coverQuad.productIds;
  const s1 = toCoverSide(id1, locale);
  const s2 = toCoverSide(id2, locale);
  const s3 = toCoverSide(id3, locale);
  const s4 = toCoverSide(id4, locale);
  if (!s1 || !s2 || !s3 || !s4) return undefined;
  return {
    items: [s1, s2, s3, s4],
    ...(base.coverQuad.badge ? { badge: base.coverQuad.badge } : {}),
  };
}

function toGuideSummary(
  base: GuideBase,
  bundle: GuideLocaleBundle,
  locale: Locale,
): LocalizedGuideSummary | undefined {
  const detail = bundle.guides[base.slug] ?? GUIDES_LOCALE_ZH.guides[base.slug];
  if (!detail) return undefined;
  const coverPair = resolveCoverPair(base, locale);
  const coverQuad = resolveCoverQuad(base, locale);
  return {
    slug: base.slug,
    sort: base.sort,
    topic: base.topic,
    topicLabel: bundle.topicLabels[base.topic],
    title: detail.title,
    lead: detail.lead,
    readingMinutes: detail.readingMinutes,
    updatedAt: base.updatedAt,
    coverImage: base.coverImage,
    ...(coverPair ? { coverPair } : {}),
    ...(coverQuad ? { coverQuad } : {}),
    badges: detail.badges,
  };
}

export function loadGuidesIndex(locale: Locale): GuideIndexData {
  const bundle = GUIDES_BY_LOCALE[locale];
  const guides = GUIDE_BASES.flatMap((base) => {
    const summary = toGuideSummary(base, bundle, locale);
    return summary ? [summary] : [];
  });
  return {
    guides,
  };
}

export function loadGuidePageData(
  slug: string,
  locale: Locale,
): GuidePageData | undefined {
  const base = getGuideBase(slug);
  if (!base) return undefined;

  const bundle = GUIDES_BY_LOCALE[locale];
  const detail = bundle.guides[slug] ?? GUIDES_LOCALE_ZH.guides[slug];
  if (!detail) return undefined;

  const coverPair = resolveCoverPair(base, locale);
  const coverQuad = resolveCoverQuad(base, locale);

  const relatedProducts = base.relatedProductIds.flatMap((id) => {
    const summary = loadProductSummary(id, locale);
    return summary ? [summary] : [];
  });

  const furtherReading: GuideFurtherReadingLink[] = (
    base.relatedGuideSlugs ?? []
  ).flatMap((targetSlug) => {
    if (targetSlug === slug) return [];
    const targetBase = getGuideBase(targetSlug);
    if (!targetBase) return [];
    const targetDetail =
      bundle.guides[targetSlug] ?? GUIDES_LOCALE_ZH.guides[targetSlug];
    if (!targetDetail) return [];
    return [
      {
        slug: targetBase.slug,
        title: targetDetail.title,
      },
    ];
  });

  const otherGuides = GUIDE_BASES.filter((item) => item.slug !== slug).flatMap(
    (item) => {
      const summary = toGuideSummary(item, bundle, locale);
      return summary ? [summary] : [];
    },
  );

  const officialRefs = getGuideOfficialReferences(base.slug, locale);

  return {
    guide: {
      slug: base.slug,
      topic: base.topic,
      publishedAt: base.publishedAt,
      updatedAt: base.updatedAt,
      coverImage: base.coverImage,
      topicLabel: bundle.topicLabels[base.topic],
    },
    detail,
    ...(coverPair ? { coverPair } : {}),
    ...(coverQuad ? { coverQuad } : {}),
    relatedProducts,
    furtherReading,
    otherGuides,
    ...(officialRefs.length > 0
      ? {
          officialReferences: officialRefs,
          officialRefPrefix: officialRefUiByLocale[locale].guidePrefix,
        }
      : {}),
  };
}

export function loadGuidesForProduct(
  productId: string,
  locale: Locale,
): LocalizedGuideSummary[] {
  const bundle = GUIDES_BY_LOCALE[locale];
  return GUIDE_BASES.filter((base) =>
    base.relatedProductIds.includes(productId),
  ).flatMap((base) => {
    const summary = toGuideSummary(base, bundle, locale);
    return summary ? [summary] : [];
  });
}

export function loadGuidesForProducts(
  productIds: readonly string[],
  locale: Locale,
  limit?: number,
): LocalizedGuideSummary[] {
  const idSet = new Set(productIds);
  const bundle = GUIDES_BY_LOCALE[locale];
  const matched = GUIDE_BASES.filter((base) =>
    base.relatedProductIds.some((id) => idSet.has(id)),
  ).flatMap((base) => {
    const summary = toGuideSummary(base, bundle, locale);
    return summary ? [summary] : [];
  });
  return typeof limit === "number" ? matched.slice(0, limit) : matched;
}
