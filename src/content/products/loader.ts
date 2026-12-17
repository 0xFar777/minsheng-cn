import {
  getProductBase,
  getProductGroupBase,
  HERO_HOT_PRODUCT_SPECS,
  isProductGroupId,
  PRODUCT_BASES,
  PRODUCT_GROUP_BASES,
} from "@/content/products/catalog";
import { CATEGORY_EDITORIAL_EN } from "@/content/products/categories/en";
import { CATEGORY_EDITORIAL_TH } from "@/content/products/categories/th";
import { CATEGORY_EDITORIAL_VI } from "@/content/products/categories/vi";
import { CATEGORY_EDITORIAL_ZH } from "@/content/products/categories/zh";
import { CATEGORY_EDITORIAL_ZH_TW } from "@/content/products/categories/zh-tw";
import { CATALOG_LOCALE_EN } from "@/content/products/locales/en/catalog";
import { PRODUCT_DETAILS_EN } from "@/content/products/locales/en/details";
import { MATRIX_LOCALE_EN } from "@/content/products/locales/en/matrix";
import { PRODUCT_SEO_EN } from "@/content/products/locales/en/seo";
import { CATALOG_LOCALE_TH } from "@/content/products/locales/th/catalog";
import { PRODUCT_DETAILS_TH } from "@/content/products/locales/th/details";
import { MATRIX_LOCALE_TH } from "@/content/products/locales/th/matrix";
import { PRODUCT_SEO_TH } from "@/content/products/locales/th/seo";
import { CATALOG_LOCALE_VI } from "@/content/products/locales/vi/catalog";
import { PRODUCT_DETAILS_VI } from "@/content/products/locales/vi/details";
import { MATRIX_LOCALE_VI } from "@/content/products/locales/vi/matrix";
import { PRODUCT_SEO_VI } from "@/content/products/locales/vi/seo";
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
import { CATALOG_LOCALE_ZH_TW } from "@/content/products/locales/zh-tw/catalog";
import { PRODUCT_DETAILS_ZH_TW } from "@/content/products/locales/zh-tw/details";
import { MATRIX_LOCALE_ZH_TW } from "@/content/products/locales/zh-tw/matrix";
import { PRODUCT_SEO_ZH_TW } from "@/content/products/locales/zh-tw/seo";
import {
  COMPATIBILITY_MATRIX_RELATIONS,
  type MatrixRelationCell,
} from "@/content/products/matrix";
import type { Locale } from "@/i18n/config";
import {
  SUBSTRATE_IDS,
  type CategoryCompareRow,
  type CategoryPageData,
  type HomeCatalogData,
  type LocalizedProduct,
  type LocalizedProductGroup,
  type ProductBase,
  type ProductCategoryEditorial,
  type ProductDetail,
  type ProductGroupId,
  type ProductPageData,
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
  en: CATALOG_LOCALE_EN,
  "zh-tw": CATALOG_LOCALE_ZH_TW,
  vi: CATALOG_LOCALE_VI,
  th: CATALOG_LOCALE_TH,
};

const MATRIX_BY_LOCALE: Record<Locale, MatrixLocaleCopy> = {
  zh: MATRIX_LOCALE_ZH,
  en: MATRIX_LOCALE_EN,
  "zh-tw": MATRIX_LOCALE_ZH_TW,
  vi: MATRIX_LOCALE_VI,
  th: MATRIX_LOCALE_TH,
};

const DETAILS_BY_LOCALE: Record<Locale, Record<string, ProductDetail>> = {
  zh: PRODUCT_DETAILS_ZH,
  en: PRODUCT_DETAILS_EN,
  "zh-tw": PRODUCT_DETAILS_ZH_TW,
  vi: PRODUCT_DETAILS_VI,
  th: PRODUCT_DETAILS_TH,
};

const SEO_BY_LOCALE: Record<Locale, Record<string, ProductSeoCopy>> = {
  zh: PRODUCT_SEO_ZH,
  en: PRODUCT_SEO_EN,
  "zh-tw": PRODUCT_SEO_ZH_TW,
  vi: PRODUCT_SEO_VI,
  th: PRODUCT_SEO_TH,
};

const CATEGORY_EDITORIAL_BY_LOCALE: Record<
  Locale,
  Record<ProductGroupId, ProductCategoryEditorial>
> = {
  zh: CATEGORY_EDITORIAL_ZH,
  en: CATEGORY_EDITORIAL_EN,
  "zh-tw": CATEGORY_EDITORIAL_ZH_TW,
  vi: CATEGORY_EDITORIAL_VI,
  th: CATEGORY_EDITORIAL_TH,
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
    images: [...product.images],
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
  const override = matrixLoc.cellDetails?.[tapeId]?.[substrateId];
  const fallbackTpl = matrixLoc.defaultDetails[substrateId];

  const detail =
    override?.detail ??
    (rel.status === "compatible"
      ? fallbackTpl.compatible
      : rel.status === "primer-required"
        ? fallbackTpl.primer
        : fallbackTpl.incompatible);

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

/** Single-locale catalog payload for HomePage (Hero + FeaturedProductsGrid + JSON-LD) */
export function loadHomeCatalog(locale: Locale): HomeCatalogData {
  const groups = PRODUCT_GROUP_BASES.map((g) => resolveGroup(g.id, locale));
  const products = PRODUCT_BASES.map((p) => resolveProduct(p, locale));
  const productMap = new Map(products.map((p) => [p.id, p]));

  const hotItems = HERO_HOT_PRODUCT_SPECS.flatMap((spec) => {
    const product = productMap.get(spec.id);
    if (!product) return [];
    const photo = product.images[spec.photoIndex] ?? product.images[0];
    if (!photo) return [];
    return [{ id: product.id, name: product.name, photo }];
  });

  return { groups, products, hotItems };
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

  const payload: ProductPageData = {
    product,
    group,
    totalProducts,
    detail: resolvedDetail,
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

    for (const [tapeId, row] of Object.entries(COMPATIBILITY_MATRIX_RELATIONS)) {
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
    CATEGORY_EDITORIAL_EN[groupId];

  const groupBases = PRODUCT_BASES.filter((p) => p.group === groupId);
  const products = groupBases.map((p) => resolveProduct(p, locale));

  const compareRows: CategoryCompareRow[] = products.map((product) => {
    const detail =
      DETAILS_BY_LOCALE[locale]?.[product.id] ?? PRODUCT_DETAILS_ZH[product.id];
    return {
      id: product.id,
      name: product.name,
      brandLabel: product.brandLabel,
      keySpec: product.keySpec,
      shortDesc: product.shortDesc,
      specs: detail?.quickSpecs.slice(0, 3) ?? [],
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
