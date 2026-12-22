import {
  APPLICATION_BASES,
  getApplicationBase,
} from "@/content/applications/catalog";
import {
  APPLICATIONS_LOCALE_ZH,
  type ApplicationLocaleBundle,
} from "@/content/applications/locales/zh";
import { loadCompactGuideLinks } from "@/content/guides/loader";
import { loadProductSummary } from "@/content/products/loader";
import type { Locale } from "@/i18n/config";
import type {
  ApplicationBase,
  ApplicationCardLink,
  ApplicationIndexData,
  ApplicationPageData,
  CapabilitiesCasePreview,
  CompactApplicationLink,
  LocalizedApplicationSummary,
} from "@/types/application";
import type {
  GuideCoverSide,
  GuideFurtherReadingLink,
  ResolvedGuideCoverQuad,
} from "@/types/guide";
import type { CompactProductLink } from "@/types/product";

const APPLICATIONS_BY_LOCALE: Record<Locale, ApplicationLocaleBundle> = {
  zh: APPLICATIONS_LOCALE_ZH,
};

function toCoverSide(
  productId: string,
  locale: Locale,
): GuideCoverSide | undefined {
  const summary = loadProductSummary(productId, locale);
  const image = summary?.images[0];
  if (!summary || !image) return undefined;
  return {
    name: summary.name,
    image,
  };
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
    iconKey: base.iconKey,
    shortLabel: detail.shortLabel,
    title: detail.title,
    lead: detail.lead,
    coverImage: base.coverImage,
    ...(coverQuad ? { coverQuad } : {}),
    badges: detail.badges.slice(0, 3),
    productCount: base.relatedProductIds.length,
  };
}

function toApplicationCardLink(
  base: ApplicationBase,
  bundle: ApplicationLocaleBundle,
): ApplicationCardLink | undefined {
  const detail = bundle[base.slug] ?? APPLICATIONS_LOCALE_ZH[base.slug];
  if (!detail) return undefined;
  return {
    slug: base.slug,
    iconKey: base.iconKey,
    shortLabel: detail.shortLabel,
    title: detail.title,
    lead: detail.lead,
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

  const relatedProducts: CompactProductLink[] = base.relatedProductIds.flatMap(
    (id) => {
      const summary = loadProductSummary(id, locale);
      if (!summary) return [];
      return [
        {
          id: summary.id,
          name: summary.name,
          keySpec: summary.keySpec,
          ...(summary.images[0] ? { coverImage: summary.images[0] } : {}),
        },
      ];
    },
  );

  const relatedGuides = loadCompactGuideLinks(base.relatedGuideSlugs, locale);

  const otherApplications: CompactApplicationLink[] = APPLICATION_BASES.filter(
    (item) => item.slug !== slug,
  ).flatMap((item) => {
    const itemDetail = bundle[item.slug] ?? APPLICATIONS_LOCALE_ZH[item.slug];
    if (!itemDetail) return [];
    return [
      {
        slug: item.slug,
        iconKey: item.iconKey,
        shortLabel: itemDetail.shortLabel,
        title: itemDetail.title,
      },
    ];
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
): ApplicationCardLink[] {
  const bundle = APPLICATIONS_BY_LOCALE[locale];
  return APPLICATION_BASES.filter((base) =>
    base.relatedProductIds.includes(productId),
  ).flatMap((base) => {
    const link = toApplicationCardLink(base, bundle);
    return link ? [link] : [];
  });
}

export function loadApplicationsForProducts(
  productIds: readonly string[],
  locale: Locale,
  limit?: number,
): ApplicationCardLink[] {
  const idSet = new Set(productIds);
  const bundle = APPLICATIONS_BY_LOCALE[locale];
  const matched = APPLICATION_BASES.filter((base) =>
    base.relatedProductIds.some((id) => idSet.has(id)),
  ).flatMap((base) => {
    const link = toApplicationCardLink(base, bundle);
    return link ? [link] : [];
  });
  return typeof limit === "number" ? matched.slice(0, limit) : matched;
}

export function loadApplicationCasePreviews(
  locale: Locale,
): CapabilitiesCasePreview[] {
  const bundle = APPLICATIONS_BY_LOCALE[locale];
  return APPLICATION_BASES.flatMap((base) => {
    const detail = bundle[base.slug] ?? APPLICATIONS_LOCALE_ZH[base.slug];
    if (!detail?.caseStudy) return [];
    return [
      {
        slug: base.slug,
        iconKey: base.iconKey,
        shortLabel: detail.shortLabel,
        marketTag: detail.caseStudy.marketTag,
        title: detail.caseStudy.title,
        summary: detail.caseStudy.summary,
      },
    ];
  });
}
