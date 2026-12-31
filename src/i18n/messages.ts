import zh from "@/i18n/locales/zh/common.json";
import type { Locale } from "@/i18n/config";

export type Messages = typeof zh;

export type BaseShellMessages = Pick<Messages, "nav" | "footer"> & {
  site: Pick<Messages["site"], "slogan">;
  productsSection: Pick<Messages["productsSection"], "close">;
};

export type ContactModalFields = Pick<
  Messages["contact"],
  "address" | "email" | "openMap" | "phone" | "wechat"
>;

export type HomeMessages = Pick<
  Messages,
  "site" | "nav" | "footer" | "hero" | "workshop" | "contact"
> & {
  productsSection: Omit<Messages["productsSection"], "photo" | "pages">;
};

export type NotFoundMessages = BaseShellMessages &
  Pick<Messages, "notFound"> & {
    productsPage: Pick<Messages["productsPage"], "heading">;
  };

export type ProductsIndexMessages = Omit<BaseShellMessages, "productsSection"> &
  Pick<Messages, "productsPage"> & {
    productsSection: Pick<
      Messages["productsSection"],
      "close" | "cardPhotoAlt"
    >;
    categoryPage: Pick<Messages["categoryPage"], "viewCategory">;
    productDetail: Pick<Messages["productDetail"], "productCenter">;
  };

export type CategoryPageMessages = Omit<BaseShellMessages, "productsSection"> & {
  categoryPage: Omit<Messages["categoryPage"], "viewCategory">;
  productsSection: Pick<Messages["productsSection"], "close" | "cardPhotoAlt">;
  productsPage: Pick<Messages["productsPage"], "heading">;
  productDetail: Pick<Messages["productDetail"], "breadcrumbAria">;
  guides: Pick<Messages["guides"], "readGuide">;
  applications: Pick<Messages["applications"], "exploreIndustry">;
  contact: ContactModalFields;
};

export type ProductDetailMessages = Omit<
  BaseShellMessages,
  "productsSection"
> & {
  productsSection: Pick<
    Messages["productsSection"],
    "close" | "photo" | "prev" | "next" | "pages"
  >;
  productDetail: Partial<Messages["productDetail"]>;
  productsPage: Pick<Messages["productsPage"], "heading">;
  guides: Pick<
    Messages["guides"],
    "readGuide" | "productDetailSectionLabel" | "productDetailHeading"
  >;
  applications: Pick<
    Messages["applications"],
    "exploreIndustry" | "productDetailSectionLabel" | "productDetailHeading"
  >;
  contact: ContactModalFields;
};

export type GuidesIndexMessages = BaseShellMessages & {
  guides: Pick<
    Messages["guides"],
    "eyebrow" | "heading" | "intro" | "readGuide" | "readingTime" | "summary"
  >;
};

export type GuideDetailMessages = Omit<
  BaseShellMessages,
  "productsSection"
> & {
  productsSection: Pick<Messages["productsSection"], "close" | "cardPhotoAlt">;
  guides: Pick<
    Messages["guides"],
    | "analysisLabel"
    | "authorBylinePrefix"
    | "authorTeamName"
    | "backToGuides"
    | "compareLabel"
    | "ctaLabel"
    | "faqLabel"
    | "furtherReadingLabel"
    | "methodologyAboutLink"
    | "methodologyBody"
    | "methodologyCapabilitiesLink"
    | "methodologyLabel"
    | "moreGuidesHeading"
    | "productCount"
    | "readingTime"
    | "relatedApplicationsLabel"
    | "relatedProductsHeading"
    | "updatedLabel"
    | "verdictLabel"
    | "verdictProductCta"
    | "video"
  >;
  dualCta: Messages["dualCta"];
  productDetail: Pick<
    Messages["productDetail"],
    "breadcrumbAria" | "tableScrollHint" | "viewAltFallback"
  >;
  contact: ContactModalFields;
};

export type ApplicationsIndexMessages = BaseShellMessages & {
  applications: Pick<
    Messages["applications"],
    | "ctaButton"
    | "ctaCapabilities"
    | "exploreIndustry"
    | "eyebrow"
    | "heading"
    | "indexCtaHeading"
    | "indexCtaLabel"
    | "indexCtaSubtitle"
    | "intro"
    | "productCount"
    | "summary"
  >;
};

export type ApplicationDetailMessages = Omit<
  BaseShellMessages,
  "productsSection"
> & {
  productsSection: Pick<Messages["productsSection"], "close" | "cardPhotoAlt">;
  applications: Pick<
    Messages["applications"],
    | "backToApplications"
    | "boundariesLabel"
    | "caseBoundaryLabel"
    | "caseChallengeLabel"
    | "caseDeliveryLabel"
    | "caseRfqCta"
    | "caseSolutionLabel"
    | "caseStudyLabel"
    | "ctaCapabilities"
    | "ctaLabel"
    | "faqLabel"
    | "matrixLabel"
    | "otherApplicationsHeading"
    | "pitfallsLabel"
    | "productCount"
    | "relatedGuidesHeading"
    | "relatedProductsHeading"
  >;
  dualCta: Messages["dualCta"];
  productDetail: Pick<
    Messages["productDetail"],
    "breadcrumbAria" | "tableScrollHint"
  >;
  contact: ContactModalFields;
};

export type CapabilitiesMessages = Omit<BaseShellMessages, "productsSection"> & {
  productsSection: Pick<Messages["productsSection"], "close" | "prev" | "next">;
  workshop: Pick<
    Messages["workshop"],
    "stats" | "photos" | "groups" | "groupDescs" | "captions"
  >;
  applications: Pick<
    Messages["applications"],
    | "capabilitiesCaseLink"
    | "capabilitiesCasesHeading"
    | "capabilitiesCasesLabel"
    | "capabilitiesCasesLead"
  >;
  productDetail: Pick<
    Messages["productDetail"],
    "breadcrumbAria" | "ctaOpenContact"
  >;
  contact: ContactModalFields;
};

export type AboutMessages = BaseShellMessages & {
  contact: Pick<Messages["contact"], "address" | "email" | "openMap" | "phone">;
  productDetail: Pick<Messages["productDetail"], "breadcrumbAria">;
  workshop: {
    captions: Pick<
      Messages["workshop"]["captions"],
      "overview2" | "line2" | "pack1" | "warehouse1"
    >;
    stats: Messages["workshop"]["stats"];
  };
};

export type ContactPageMessages = BaseShellMessages & {
  contact: Pick<
    Messages["contact"],
    "address" | "copied" | "copy" | "email" | "openMap" | "phone" | "wechat"
  >;
  productDetail: Pick<Messages["productDetail"], "breadcrumbAria">;
};

export type PrivacyMessages = BaseShellMessages &
  Pick<Messages, "privacy"> & {
    contact: Pick<
      Messages["contact"],
      "address" | "email" | "phone" | "wechat"
    >;
  };

export type I18nMessages =
  | Messages
  | HomeMessages
  | NotFoundMessages
  | ProductsIndexMessages
  | CategoryPageMessages
  | ProductDetailMessages
  | GuidesIndexMessages
  | GuideDetailMessages
  | ApplicationsIndexMessages
  | ApplicationDetailMessages
  | CapabilitiesMessages
  | AboutMessages
  | ContactPageMessages
  | PrivacyMessages;

const catalogs: Record<Locale, Messages> = {
  zh,
};

export function messagesFor(locale: Locale): Messages {
  return catalogs[locale];
}
