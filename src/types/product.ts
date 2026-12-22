import type { OfficialReferenceItem } from "@/content/site/official-references";
import type { ApplicationCardLink } from "@/types/application";
import type { GuideCardLink } from "@/types/guide";

export type ProductGroupId =
  | "tissue-nonwoven-tapes"
  | "transfer-tapes"
  | "film-tapes"
  | "foam-tapes"
  | "vhb-tapes"
  | "nano-gel-tapes"
  | "functional-tapes"
  | "die-cut-materials";

export type DetailTemplate = "thin-tape" | "substrate" | "finished";

export type ProductBrand = "3M" | "tesa" | "DIC" | "crown" | "die-cut";

export const SUBSTRATE_IDS = [
  "eva-foam",
  "pe-foam",
  "pu-foam",
  "epdm-foam",
  "silicone-pad",
  "fish-paper",
  "mylar-pet-film",
] as const;

export type SubstrateId = (typeof SUBSTRATE_IDS)[number];

/** Language-neutral product group definition */
export type ProductGroupBase = {
  id: ProductGroupId;
  sort: number;
};

/** Language-neutral product definition */
export type ProductBase = {
  /** URL slug, e.g. "3m-9448a" */
  id: string;
  /** Catalog number in the product catalog */
  catalogNo: number;
  sort: number;
  group: ProductGroupId;
  brand: ProductBrand;
  template: DetailTemplate;
  /** Real photos in public/media/products/... — empty array if not shot yet */
  images: readonly string[];
};

export type ProductGroupCopy = {
  name: string;
  shortName: string;
  description: string;
};

export type ProductMetaCopy = {
  name: string;
  shortDesc: string;
  keySpec: string;
};

export type ProductSeoCopy = {
  /** Complete SERP <title> including concise brand suffix */
  seoTitle: string;
  /** Complete <meta name="description"> within locale budget, no ellipsis, with CTA */
  seoDescription: string;
};

/** Single-locale resolved group passed to UI components */
export type LocalizedProductGroup = ProductGroupBase & ProductGroupCopy;

/** Single-locale resolved product passed to UI components */
export type LocalizedProduct = ProductBase &
  ProductMetaCopy & {
    brandLabel: string;
  };

/** Compact summary used in navigation, sibling cards, and alt links */
export type ProductSummary = Pick<
  LocalizedProduct,
  "id" | "name" | "brand" | "brandLabel" | "shortDesc" | "keySpec" | "images"
> & {
  groupShortName: string;
};

export type CompatStatus = "compatible" | "incompatible" | "primer-required";

export type BackingFormId =
  | "single-double"
  | "single-selective"
  | "single-only";

export type MatrixCell = {
  status: CompatStatus;
  /** Short badge on the matrix/card, e.g. "5 mil 厚胶润湿" or "Silicone Primer Req." */
  tag?: string;
  /** Engineering usage (when compatible) or failure reason (when incompatible) */
  detail: string;
  /** Typical placement / application note (for Template A applicable cards) */
  placement?: string;
  /** Typical backing form (e.g. "Single / Double-Sided Backing") */
  backingForm?: string;
  /** Recommended in-site alternative product slugs (for incompatible cards) */
  altIds?: readonly string[];
};

export type ResolvedAltLink = {
  id: string;
  name: string;
};

export type ResolvedMatrixCell = Omit<MatrixCell, "altIds"> & {
  alts: readonly ResolvedAltLink[];
};

export type ResolvedSubstrateCompat = {
  substrate: ProductSummary;
  cell: ResolvedMatrixCell;
};

export type ResolvedTapeCompat = {
  tape: ProductSummary;
  cell: ResolvedMatrixCell;
};

export type QuickSpecRow = {
  label: string;
  value: string;
  sub?: string;
  full?: boolean;
};

export type MultiColumnTable = {
  caption: string;
  source?: string;
  columns: readonly string[];
  rows: ReadonlyArray<{
    cells: readonly string[];
    highlight?: boolean;
    productId?: string;
  }>;
};

export type ProductHighlight = {
  title: string;
  body: string;
};

export type ProductPitfall = {
  tag: string;
  question: string;
  answer: string;
  keyPoint: string;
  relatedProductId?: string;
  relatedProductLabel?: string;
};

export type SurfaceEnergyNote = {
  title: string;
  body: string;
};

export type ProductDetail = {
  /** Dedicated SERP <title> (overrides pageTitle(detail.title, locale)) */
  seoTitle?: string;
  /** Dedicated <meta name="description"> (overrides detail.lead) */
  seoDescription?: string;
  /** Official full name / specification title */
  officialName?: string;
  /** Hero H1 title */
  title: string;
  /** Concise positioning lead paragraph */
  lead: string;
  /** Optional per-photo alt overrides matching real image content */
  photoAlts?: readonly string[];
  /** Top badges */
  badges: readonly string[];
  /** Supply forms for Template B substrates, e.g. ["无背胶", "单面背胶", "双面背胶"] */
  supplyModes?: readonly string[];
  /** Hero right-column quick specs (4–6 items) */
  quickSpecs: readonly QuickSpecRow[];
  /** Series horizontal comparison table (Template C: VHB 4 color series / intra-family thicknesses / thermal / masking) */
  comparisonTable?: MultiColumnTable;
  /** 01 / Engineering highlights (3 cards) */
  highlightsHeading: string;
  highlights: readonly ProductHighlight[];
  /** Surface energy & bonding / die-cutting engineering notes (Template B / VHB) */
  surfaceEnergyNotes?: readonly SurfaceEnergyNote[];
  /** 02 / Selection pitfalls & Q&A */
  pitfallsHeading: string;
  pitfalls: readonly ProductPitfall[];
  /** Die-cutting & delivery forms */
  dieCutForms: readonly string[];
  /** Same-series / sibling product slugs (Template C bottom navigation) */
  siblingIds?: readonly string[];
  /** CTA copy */
  ctaHeading?: string;
  ctaSubtitle?: string;
};

/** Compact featured product item used in homepage grid & JSON-LD */
export type HomeFeaturedProduct = Pick<
  LocalizedProduct,
  "id" | "brand" | "brandLabel" | "name" | "shortDesc" | "keySpec" | "images"
>;

/** Compact product card item used on /products and /products/category/[group] */
export type ProductCatalogCard = Pick<
  LocalizedProduct,
  | "id"
  | "group"
  | "brand"
  | "brandLabel"
  | "name"
  | "shortDesc"
  | "keySpec"
  | "images"
>;

/** Minimal product link used in compact guide/application bottom reference lists */
export type CompactProductLink = {
  id: string;
  name: string;
  keySpec: string;
  coverImage?: string;
};

/** Compact single-locale homepage catalog payload injected via getStaticProps */
export type HomePageCatalogData = {
  totalProducts: number;
  featuredProducts: readonly HomeFeaturedProduct[];
  hotItems: ReadonlyArray<{ id: string; name: string; photo: string }>;
};

/** Single-locale catalog payload injected via getStaticProps for /products */
export type ProductsCatalogData = {
  groups: readonly LocalizedProductGroup[];
  products: readonly ProductCatalogCard[];
};

/** Single-locale product detail page payload injected via getStaticProps */
export type ProductPageData = {
  product: LocalizedProduct;
  group: LocalizedProductGroup;
  totalProducts: number;
  detail: ProductDetail;
  /** Template A: 7 substrates split into compatible vs incompatible/primer */
  thinTapeMatrix?: {
    compatible: readonly ResolvedSubstrateCompat[];
    incompatible: readonly ResolvedSubstrateCompat[];
  };
  /** Template B: verified backing tapes for this substrate */
  substrateTapes?: {
    tapes: readonly ResolvedTapeCompat[];
    isPrimerOnly: boolean;
  };
  /** Template C: sibling models in same series/group */
  siblingProducts?: readonly ProductSummary[];
  /** Selection & comparison guides referencing this product */
  relatedGuides?: readonly GuideCardLink[];
  /** Industry application pages featuring this product */
  relatedApplications?: readonly ApplicationCardLink[];
  /** Official manufacturer/standard reference links */
  officialReferences?: readonly OfficialReferenceItem[];
  officialRefPrefix?: string;
};

export type ProductCategoryFaq = {
  question: string;
  answer: string;
};

export type ProductCategoryEditorial = {
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  highlights: readonly string[];
  faqs: readonly ProductCategoryFaq[];
};

export type CategoryCompareRow = {
  id: string;
  name: string;
  brandLabel: string;
  keySpec: string;
  shortDesc: string;
  specs: ReadonlyArray<{ label: string; value: string }>;
};

/** Single-locale category landing page payload injected via getStaticProps */
export type CategoryPageData = {
  group: LocalizedProductGroup;
  editorial: ProductCategoryEditorial;
  products: readonly ProductCatalogCard[];
  compareRows: readonly CategoryCompareRow[];
  otherGroups: ReadonlyArray<{
    id: ProductGroupId;
    name: string;
    shortName: string;
    count: number;
  }>;
  relatedGuides?: readonly GuideCardLink[];
  relatedApplications?: readonly ApplicationCardLink[];
};
