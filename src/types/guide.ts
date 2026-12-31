import type { OfficialReferenceItem } from "@/content/site/official-references";
import type { CompactProductLink, MultiColumnTable } from "@/types/product";

export type GuideTopic = "comparison" | "bonding" | "converting";

export type GuideCoverBadge = "VS" | "+";

export type GuideCoverPairDef = {
  leftProductId: string;
  rightProductId: string;
  badge: GuideCoverBadge;
};

export type GuideCoverQuadDef = {
  productIds: readonly [string, string, string, string];
  badge?: GuideCoverBadge;
};

export type GuideCoverSide = {
  name: string;
  image: string;
};

export type ResolvedGuideCoverPair = {
  left: GuideCoverSide;
  right: GuideCoverSide;
  badge: GuideCoverBadge;
};

export type ResolvedGuideCoverQuad = {
  items: readonly [
    GuideCoverSide,
    GuideCoverSide,
    GuideCoverSide,
    GuideCoverSide,
  ];
  badge?: GuideCoverBadge;
};

export type GuideBase = {
  slug: string;
  sort: number;
  topic: GuideTopic;
  publishedAt: string;
  updatedAt: string;
  coverImage: string;
  coverPair?: GuideCoverPairDef;
  coverQuad?: GuideCoverQuadDef;
  relatedProductIds: readonly string[];
  relatedGuideSlugs?: readonly string[];
};

export type GuideFurtherReadingLink = {
  slug: string;
  title: string;
};

export type GuideVerdictItem = {
  scenario: string;
  recommendation: string;
  reason: string;
  productId?: string;
};

export type GuideSection = {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
};

export type GuideFaq = {
  question: string;
  answer: string;
};

export type GuideDetail = {
  seoTitle: string;
  seoDescription: string;
  title: string;
  lead: string;
  readingMinutes: number;
  badges: readonly string[];
  verdictHeading: string;
  verdictItems: readonly GuideVerdictItem[];
  comparisonTable?: MultiColumnTable;
  sections: readonly GuideSection[];
  faqs: readonly GuideFaq[];
  ctaHeading: string;
  ctaSubtitle: string;
};

export type CompactGuideLink = {
  slug: string;
  topicLabel: string;
  title: string;
};

export type GuideCardLink = {
  slug: string;
  topicLabel: string;
  title: string;
  lead: string;
};

export type LocalizedGuideSummary = {
  slug: string;
  topicLabel: string;
  title: string;
  lead: string;
  readingMinutes: number;
  updatedAt: string;
  coverImage: string;
  coverPair?: ResolvedGuideCoverPair;
  coverQuad?: ResolvedGuideCoverQuad;
  badges: readonly string[];
};

export type GuideIndexData = {
  guides: readonly LocalizedGuideSummary[];
};

export type GuideVideoChapter = {
  startSeconds: number;
  endSeconds?: number;
  label: string;
};

export type ResolvedGuideVideo = {
  id: string;
  videoPath: string;
  posterImage: string;
  durationIso: string;
  durationLabel: string;
  uploadDate: string;
  inLanguage: "zh-CN";
  title: string;
  summary: string;
  chapters: readonly GuideVideoChapter[];
};

export type GuidePageData = {
  guide: Pick<
    GuideBase,
    "slug" | "topic" | "publishedAt" | "updatedAt" | "coverImage"
  > & { topicLabel: string };
  detail: GuideDetail;
  coverPair?: ResolvedGuideCoverPair;
  coverQuad?: ResolvedGuideCoverQuad;
  relatedProducts: readonly CompactProductLink[];
  furtherReading: readonly GuideFurtherReadingLink[];
  relatedApplications?: readonly GuideFurtherReadingLink[];
  otherGuides: readonly CompactGuideLink[];
  video?: ResolvedGuideVideo;
  officialReferences?: readonly OfficialReferenceItem[];
  officialRefPrefix?: string;
};
