import {
  getProductBase,
  getProductGroupBase,
  HERO_HOT_PRODUCT_SPECS,
  HOME_FEATURED_PRODUCT_IDS,
  isProductGroupId,
  PRODUCT_BASES,
  PRODUCT_GROUP_BASES,
} from "@/content/products/catalog";
import { CATEGORY_EDITORIAL_ZH } from "@/content/products/categories/zh";
import {
  CATALOG_LOCALE_ZH,
  type ProductCatalogLocale,
} from "@/content/products/locales/zh/catalog";
import { PRODUCT_DETAILS_ZH } from "@/content/products/locales/zh/details";
import {
  MATRIX_LOCALE_ZH,
  type MatrixLocaleCopy,
} from "@/content/products/locales/zh/matrix";
import { PRODUCT_SEO_ZH } from "@/content/products/locales/zh/seo";
import {
  COMPATIBILITY_MATRIX_RELATIONS,
  type MatrixRelationCell,
} from "@/content/products/matrix";
import {
  getProductOfficialReferences,
  officialRefUiByLocale,
} from "@/content/site/official-references";
import type { Locale } from "@/i18n/config";
import {
  SUBSTRATE_IDS,
  type CategoryCompareRow,
  type CategoryPageData,
  type HomeFeaturedProduct,
  type HomePageCatalogData,
  type LocalizedProduct,
  type LocalizedProductGroup,
  type ProductBase,
  type ProductCatalogCard,
  type ProductCategoryEditorial,
  type ProductDetail,
  type ProductGroupId,
  type ProductPageData,
  type ProductsCatalogData,
  type ProductSeoCopy,
  type ProductSummary,
  type ResolvedAltLink,
  type ResolvedMatrixCell,
  type ResolvedSubstrateCompat,
  type ResolvedTapeCompat,
  type SubstrateId,
} from "@/types/product";

const CATALOG_BY_LOCALE: Record<Locale, ProductCatalogLocale> = {
  zh: CATALOG_LOCALE_ZH,
};

const MATRIX_BY_LOCALE: Record<Locale, MatrixLocaleCopy> = {
  zh: MATRIX_LOCALE_ZH,
};

const DETAILS_BY_LOCALE: Record<Locale, Record<string, ProductDetail>> = {
  zh: PRODUCT_DETAILS_ZH,
};

const SEO_BY_LOCALE: Record<Locale, Record<string, ProductSeoCopy>> = {
  zh: PRODUCT_SEO_ZH,
};

const CATEGORY_EDITORIAL_BY_LOCALE: Record<
  Locale,
  Record<ProductGroupId, ProductCategoryEditorial>
> = {
  zh: CATEGORY_EDITORIAL_ZH,
};

function resolveGroup(
  groupId: ProductGroupId,
  locale: Locale,
): LocalizedProductGroup {
  const base = getProductGroupBase(groupId)!;
  const copy =
    CATALOG_BY_LOCALE[locale].groups[groupId] ??
    CATALOG_LOCALE_ZH.groups[groupId];
  return {
    id: base.id,
    sort: base.sort,
    name: copy.name,
    shortName: copy.shortName,
    description: copy.description,
  };
}

function resolveProduct(base: ProductBase, locale: Locale): LocalizedProduct {
  const loc = CATALOG_BY_LOCALE[locale];
  const meta = loc.products[base.id] ?? CATALOG_LOCALE_ZH.products[base.id];
  return {
    id: base.id,
    catalogNo: base.catalogNo,
    sort: base.sort,
    group: base.group,
    brand: base.brand,
    brandLabel: loc.brands[base.brand],
    template: base.template,
    images: [...base.images],
    name: meta.name,
    shortDesc: meta.shortDesc,
    keySpec: meta.keySpec,
  };
}

function toSummary(product: LocalizedProduct, locale: Locale): ProductSummary {
  const groupCopy =
    CATALOG_BY_LOCALE[locale].groups[product.group] ??
    CATALOG_LOCALE_ZH.groups[product.group];
  return {
    id: product.id,
    name: product.name,
    brand: product.brand,
    brandLabel: product.brandLabel,
    shortDesc: product.shortDesc,
    keySpec: product.keySpec,
    images: product.images.slice(0, 1),
    groupShortName: groupCopy.shortName,
  };
}

function resolveMatrixCell(
  tapeId: string,
  substrateId: SubstrateId,
  rel: MatrixRelationCell,
  locale: Locale,
): ResolvedMatrixCell {
  const matrixLoc = MATRIX_BY_LOCALE[locale];
  const catalogLoc = CATALOG_BY_LOCALE[locale];
  const override = matrixLoc.cellDetails[tapeId]?.[substrateId];
  if (!override?.detail) {
    throw new Error(
      `Missing matrix cellDetails for ${locale}:${tapeId}:${substrateId}`,
    );
  }
  const detail = override.detail;

  const tag = rel.tagId ? matrixLoc.tags[rel.tagId] : undefined;
  const backingForm = rel.backingFormId
    ? matrixLoc.backingForms[rel.backingFormId]
    : undefined;
  const placement =
    rel.status === "compatible"
      ? (override?.placement ?? matrixLoc.placements[substrateId])
      : undefined;

  const alts: ResolvedAltLink[] = (rel.altIds ?? []).flatMap((altId) => {
    const meta =
      catalogLoc.products[altId] ?? CATALOG_LOCALE_ZH.products[altId];
    return meta ? [{ id: altId, name: meta.name }] : [];
  });

  return {
    status: rel.status,
    detail,
    ...(tag ? { tag } : {}),
    ...(backingForm ? { backingForm } : {}),
    ...(placement ? { placement } : {}),
    alts,
  };
}

function isSubstrateId(value: string): value is SubstrateId {
  return (SUBSTRATE_IDS as readonly string[]).includes(value);
}

/** Compact single-locale catalog payload for HomePage (only featured 16 + hot 5 + total count) */
export function loadHomePageCatalog(locale: Locale): HomePageCatalogData {
  const featuredProducts: HomeFeaturedProduct[] = HOME_FEATURED_PRODUCT_IDS.flatMap(
    (id) => {
      const base = getProductBase(id);
      if (!base) return [];
      const p = resolveProduct(base, locale);
      return [
        {
          id: p.id,
          brand: p.brand,
          brandLabel: p.brandLabel,
          name: p.name,
          shortDesc: p.shortDesc,
          keySpec: p.keySpec,
          images: p.images[0] ? [p.images[0]] : [],
        },
      ];
    },
  );

  const hotItems = HERO_HOT_PRODUCT_SPECS.flatMap((spec) => {
    const base = getProductBase(spec.id);
    if (!base) return [];
    const p = resolveProduct(base, locale);
    const photo = p.images[spec.photoIndex] ?? p.images[0];
    if (!photo) return [];
    return [{ id: p.id, name: p.name, photo }];
  });

  return {
    totalProducts: PRODUCT_BASES.length,
    featuredProducts,
    hotItems,
  };
}

/** Compact single-locale catalog payload for /products directory */
export function loadProductsCatalog(locale: Locale): ProductsCatalogData {
  const groups = PRODUCT_GROUP_BASES.map((g) => resolveGroup(g.id, locale));
  const products: ProductCatalogCard[] = PRODUCT_BASES.map((base) => {
    const p = resolveProduct(base, locale);
    return {
      id: p.id,
      group: p.group,
      brand: p.brand,
      brandLabel: p.brandLabel,
      name: p.name,
      shortDesc: p.shortDesc,
      keySpec: p.keySpec,
      images: p.images.slice(0, 1),
    };
  });

  return { groups, products };
}

/** Single-locale compact summary for cross-linking from guides or related cards */
export function loadProductSummary(
  productId: string,
  locale: Locale,
): ProductSummary | undefined {
  const base = getProductBase(productId);
  if (!base) return undefined;
  return toSummary(resolveProduct(base, locale), locale);
}

/** Single-locale payload for ProductDetailPage */
export function loadProductPageData(
  productId: string,
  locale: Locale,
): ProductPageData | undefined {
  const base = getProductBase(productId);
  if (!base) return undefined;

  const detail =
    DETAILS_BY_LOCALE[locale]?.[productId] ?? PRODUCT_DETAILS_ZH[productId];
  if (!detail) return undefined;

  const seo = SEO_BY_LOCALE[locale]?.[productId];
  const resolvedDetail: ProductDetail = seo
    ? {
        ...detail,
        seoTitle: detail.seoTitle ?? seo.seoTitle,
        seoDescription: detail.seoDescription ?? seo.seoDescription,
      }
    : detail;

  const product = resolveProduct(base, locale);
  const group = resolveGroup(base.group, locale);
  const totalProducts = PRODUCT_BASES.length;
  const { siblingIds: _siblingIds, ...clientDetail } = resolvedDetail;
  void _siblingIds;

  const officialReferences = getProductOfficialReferences(base.id, locale);
  const payload: ProductPageData = {
    product,
    group,
    totalProducts,
    detail: clientDetail,
    ...(officialReferences.length > 0
      ? {
          officialReferences,
          officialRefPrefix: officialRefUiByLocale[locale].productPrefix,
        }
      : {}),
  };

  if (base.template === "thin-tape") {
    const row = COMPATIBILITY_MATRIX_RELATIONS[base.id];
    const compatible: ResolvedSubstrateCompat[] = [];
    const incompatible: ResolvedSubstrateCompat[] = [];

    if (row) {
      for (const subId of SUBSTRATE_IDS) {
        const subBase = getProductBase(subId);
        const rel = row[subId];
        if (!subBase || !rel) continue;
        const item: ResolvedSubstrateCompat = {
          substrate: toSummary(resolveProduct(subBase, locale), locale),
          cell: resolveMatrixCell(base.id, subId, rel, locale),
        };
        if (rel.status === "compatible") {
          compatible.push(item);
        } else {
          incompatible.push(item);
        }
      }
    }

    payload.thinTapeMatrix = { compatible, incompatible };
  } else if (base.template === "substrate" && isSubstrateId(base.id)) {
    const isPrimerOnly = base.id === "silicone-pad";
    const tapes: ResolvedTapeCompat[] = [];

    for (const [tapeId, row] of Object.entries(
      COMPATIBILITY_MATRIX_RELATIONS,
    )) {
      const rel = row[base.id];
      if (!rel) continue;
      const matches = isPrimerOnly
        ? rel.status === "primer-required"
        : rel.status === "compatible";
      if (!matches) continue;
      const tapeBase = getProductBase(tapeId);
      if (!tapeBase) continue;
      tapes.push({
        tape: toSummary(resolveProduct(tapeBase, locale), locale),
        cell: resolveMatrixCell(tapeId, base.id, rel, locale),
      });
    }

    payload.substrateTapes = { tapes, isPrimerOnly };
  } else if (base.template === "finished") {
    const explicitIds = detail.siblingIds?.filter((id) => id !== base.id) ?? [];
    const siblingBases =
      explicitIds.length > 0
        ? explicitIds.flatMap((id) => {
            const p = getProductBase(id);
            return p ? [p] : [];
          })
        : PRODUCT_BASES.filter(
            (p) => p.group === base.group && p.id !== base.id,
          ).slice(0, 4);

    payload.siblingProducts = siblingBases.map((p) =>
      toSummary(resolveProduct(p, locale), locale),
    );
  }

  return payload;
}

/** Single-locale payload for ProductCategoryPage */
export function loadCategoryPageData(
  groupId: string,
  locale: Locale,
): CategoryPageData | undefined {
  if (!isProductGroupId(groupId)) return undefined;

  const group = resolveGroup(groupId, locale);
  const editorial =
    CATEGORY_EDITORIAL_BY_LOCALE[locale]?.[groupId] ??
    CATEGORY_EDITORIAL_ZH[groupId];

  const groupBases = PRODUCT_BASES.filter((p) => p.group === groupId);
  const fullProducts = groupBases.map((p) => resolveProduct(p, locale));
  const products: ProductCatalogCard[] = fullProducts.map((p) => ({
    id: p.id,
    group: p.group,
    brand: p.brand,
    brandLabel: p.brandLabel,
    name: p.name,
    shortDesc: p.shortDesc,
    keySpec: p.keySpec,
    images: p.images.slice(0, 1),
  }));

  const compareRows: CategoryCompareRow[] = fullProducts.map((product) => {
    const detail =
      DETAILS_BY_LOCALE[locale]?.[product.id] ?? PRODUCT_DETAILS_ZH[product.id];
    return {
      id: product.id,
      name: product.name,
      brandLabel: product.brandLabel,
      keySpec: product.keySpec,
      shortDesc: product.shortDesc,
      specs: (detail?.quickSpecs.slice(0, 3) ?? []).map(({ label, value }) => ({
        label,
        value,
      })),
    };
  });

  const countByGroup = new Map<ProductGroupId, number>();
  for (const p of PRODUCT_BASES) {
    countByGroup.set(p.group, (countByGroup.get(p.group) ?? 0) + 1);
  }

  const otherGroups = PRODUCT_GROUP_BASES.filter((g) => g.id !== groupId).map(
    (g) => {
      const resolved = resolveGroup(g.id, locale);
      return {
        id: g.id,
        name: resolved.name,
        shortName: resolved.shortName,
        count: countByGroup.get(g.id) ?? 0,
      };
    },
  );

  return {
    group,
    editorial,
    products,
    compareRows,
    otherGroups,
  };
}
