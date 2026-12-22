import type { CompactGuideLink, ResolvedGuideCoverQuad } from "@/types/guide";
import type { CompactProductLink } from "@/types/product";

export type ApplicationIconKey =
  | "battery"
  | "electronics"
  | "automotive"
  | "thermal"
  | "masking";

export type ApplicationBase = {
  slug: string;
  sort: number;
  iconKey: ApplicationIconKey;
  publishedAt: string;
  updatedAt: string;
  coverImage: string;
  coverQuadProductIds: readonly [string, string, string, string];
  relatedProductIds: readonly string[];
  relatedGuideSlugs: readonly string[];
};

export type ApplicationBoundaryItem = {
  label: string;
  value: string;
  note: string;
};

export type ApplicationMatrixRow = {
  position: string;
  requirement: string;
  recommendedModel: string;
  productId?: string;
  backingOrForm: string;
};

export type ApplicationPitfall = {
  title: string;
  detail: string;
};

export type ApplicationCaseStudy = {
  statusBadge: string;
  marketTag: string;
  title: string;
  summary: string;
  challenge: string;
  stackSolution: string;
  convertingDelivery: string;
  qcAndBoundary: string;
  primaryProductId: string;
  photo?: string;
  photoAlt?: string;
};

export type ApplicationFaq = {
  question: string;
  answer: string;
};

export type ApplicationDetail = {
  seoTitle: string;
  seoDescription: string;
  shortLabel: string;
  title: string;
  lead: string;
  badges: readonly string[];
  boundariesHeading: string;
  boundaries: readonly ApplicationBoundaryItem[];
  matrixHeading: string;
  matrixLead: string;
  matrixColumns: readonly [string, string, string, string];
  matrixRows: readonly ApplicationMatrixRow[];
  pitfallsHeading: string;
  pitfalls: readonly ApplicationPitfall[];
  caseStudy?: ApplicationCaseStudy;
  faqsHeading: string;
  faqs: readonly ApplicationFaq[];
  ctaHeading: string;
  ctaSubtitle: string;
};

export type CompactApplicationLink = {
  slug: string;
  iconKey: ApplicationIconKey;
  shortLabel: string;
  title: string;
};

export type ApplicationCardLink = {
  slug: string;
  iconKey: ApplicationIconKey;
  shortLabel: string;
  title: string;
  lead: string;
};

export type CapabilitiesCasePreview = {
  slug: string;
  iconKey: ApplicationIconKey;
  shortLabel: string;
  marketTag: string;
  title: string;
  summary: string;
};

export type LocalizedApplicationSummary = {
  slug: string;
  iconKey: ApplicationIconKey;
  shortLabel: string;
  title: string;
  lead: string;
  coverImage: string;
  coverQuad?: ResolvedGuideCoverQuad;
  badges: readonly string[];
  productCount: number;
};

export type ApplicationIndexData = {
  applications: readonly LocalizedApplicationSummary[];
};

export type ApplicationPageData = {
  application: Pick<
    ApplicationBase,
    "slug" | "iconKey" | "publishedAt" | "updatedAt" | "coverImage"
  > & {
    shortLabel: string;
  };
  detail: ApplicationDetail;
  coverQuad?: ResolvedGuideCoverQuad;
  relatedProducts: readonly CompactProductLink[];
  relatedGuides: readonly CompactGuideLink[];
  otherApplications: readonly CompactApplicationLink[];
};
