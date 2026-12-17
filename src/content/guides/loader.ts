import { getGuideBase, GUIDE_BASES } from "@/content/guides/catalog";
import {
  GUIDES_LOCALE_EN,
  type GuideLocaleBundle,
} from "@/content/guides/locales/en";
import { GUIDES_LOCALE_TH } from "@/content/guides/locales/th";
import { GUIDES_LOCALE_VI } from "@/content/guides/locales/vi";
import { GUIDES_LOCALE_ZH } from "@/content/guides/locales/zh";
import { GUIDES_LOCALE_ZH_TW } from "@/content/guides/locales/zh-tw";
import { loadProductSummary } from "@/content/products/loader";
import type { Locale } from "@/i18n/config";
import type {
  GuideBase,
  GuideCoverSide,
  GuideIndexData,
  GuidePageData,
  LocalizedGuideSummary,
  ResolvedGuideCoverPair,
  ResolvedGuideCoverQuad,
} from "@/types/guide";

const GUIDES_BY_LOCALE: Record<Locale, GuideLocaleBundle> = {
  en: GUIDES_LOCALE_EN,
  zh: GUIDES_LOCALE_ZH,
  "zh-tw": GUIDES_LOCALE_ZH_TW,
  vi: GUIDES_LOCALE_VI,
  th: GUIDES_LOCALE_TH,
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
  const detail =
    bundle.guides[base.slug] ?? GUIDES_LOCALE_EN.guides[base.slug];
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
  const detail =
    bundle.guides[slug] ?? GUIDES_LOCALE_EN.guides[slug];
  if (!detail) return undefined;

  const coverPair = resolveCoverPair(base, locale);
  const coverQuad = resolveCoverQuad(base, locale);

  const relatedProducts = base.relatedProductIds.flatMap((id) => {
    const summary = loadProductSummary(id, locale);
    return summary ? [summary] : [];
  });

  const otherGuides = GUIDE_BASES.filter((item) => item.slug !== slug).flatMap(
    (item) => {
      const summary = toGuideSummary(item, bundle, locale);
      return summary ? [summary] : [];
    },
  );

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
    otherGuides,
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
  limit = 4,
): LocalizedGuideSummary[] {
  const idSet = new Set(productIds);
  const bundle = GUIDES_BY_LOCALE[locale];
  return GUIDE_BASES.filter((base) =>
    base.relatedProductIds.some((id) => idSet.has(id)),
  )
    .flatMap((base) => {
      const summary = toGuideSummary(base, bundle, locale);
      return summary ? [summary] : [];
    })
    .slice(0, limit);
}
