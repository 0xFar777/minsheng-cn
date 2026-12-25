import { loadAboutContent } from "@/content/about/loader";
import { getApplicationIds } from "@/content/applications/catalog";
import {
  loadApplicationCasePreviews,
  loadApplicationPageData,
  loadApplicationsForProduct,
  loadApplicationsForProducts,
  loadApplicationsIndex,
  loadCompactApplicationsForGuide,
} from "@/content/applications/loader";
import { loadCapabilitiesContent } from "@/content/capabilities/loader";
import { loadContactContent } from "@/content/contact/loader";
import { deliveryMatrixByLocale } from "@/content/site/delivery-matrix";
import { getGuideIds } from "@/content/guides/catalog";
import {
  loadGuidePageData,
  loadGuidesForProduct,
  loadGuidesForProducts,
  loadGuidesIndex,
} from "@/content/guides/loader";
import { getProductGroupIds, getProductIds } from "@/content/products/catalog";
import {
  loadCategoryPageData,
  loadHomePageCatalog,
  loadProductPageData,
  loadProductsCatalog,
} from "@/content/products/loader";
import { defaultLocale } from "@/i18n/config";
import {
  messagesFor,
  type AboutMessages,
  type ApplicationDetailMessages,
  type ApplicationsIndexMessages,
  type BaseShellMessages,
  type CapabilitiesMessages,
  type CategoryPageMessages,
  type ContactModalFields,
  type ContactPageMessages,
  type GuideDetailMessages,
  type GuidesIndexMessages,
  type HomeMessages,
  type Messages,
  type NotFoundMessages,
  type PrivacyMessages,
  type ProductDetailMessages,
  type ProductsIndexMessages,
} from "@/i18n/messages";
import type { LocalizedProduct } from "@/types/product";

function pickBaseShell(m: Messages): BaseShellMessages {
  return {
    site: { slogan: m.site.slogan },
    nav: m.nav,
    footer: m.footer,
    productsSection: { close: m.productsSection.close },
  };
}

function pickContactModal(m: Messages): ContactModalFields {
  return {
    address: m.contact.address,
    email: m.contact.email,
    openMap: m.contact.openMap,
    phone: m.contact.phone,
    wechat: m.contact.wechat,
  };
}

function pickHomeMessages(m: Messages): HomeMessages {
  const { photo: _photo, pages: _pages, ...productsSection } = m.productsSection;
  void _photo;
  void _pages;
  return {
    site: m.site,
    nav: m.nav,
    footer: m.footer,
    hero: m.hero,
    productsSection,
    workshop: m.workshop,
    contact: m.contact,
  };
}

function pickNotFoundMessages(m: Messages): NotFoundMessages {
  return {
    ...pickBaseShell(m),
    notFound: m.notFound,
    productsPage: { heading: m.productsPage.heading },
  };
}

function pickPrivacyMessages(m: Messages): PrivacyMessages {
  return {
    ...pickBaseShell(m),
    privacy: m.privacy,
    contact: {
      address: m.contact.address,
      email: m.contact.email,
      phone: m.contact.phone,
      wechat: m.contact.wechat,
    },
  };
}

function pickProductsIndexMessages(m: Messages): ProductsIndexMessages {
  return {
    ...pickBaseShell(m),
    productsSection: {
      close: m.productsSection.close,
      cardPhotoAlt: m.productsSection.cardPhotoAlt,
    },
    productsPage: m.productsPage,
    categoryPage: { viewCategory: m.categoryPage.viewCategory },
    productDetail: { productCenter: m.productDetail.productCenter },
  };
}

function pickCategoryMessages(m: Messages): CategoryPageMessages {
  const { viewCategory: _viewCategory, ...categoryPage } = m.categoryPage;
  void _viewCategory;
  return {
    ...pickBaseShell(m),
    productsSection: {
      close: m.productsSection.close,
      cardPhotoAlt: m.productsSection.cardPhotoAlt,
    },
    categoryPage,
    productsPage: { heading: m.productsPage.heading },
    productDetail: { breadcrumbAria: m.productDetail.breadcrumbAria },
    guides: { readGuide: m.guides.readGuide },
    applications: { exploreIndustry: m.applications.exploreIndustry },
    contact: pickContactModal(m),
  };
}

function pickProductDetailMessages(
  m: Messages,
  product: LocalizedProduct,
): ProductDetailMessages {
  const pd = m.productDetail;
  const bindingBody =
    product.template === "thin-tape"
      ? {
          heroConverterLineThinTape: pd.heroConverterLineThinTape,
          factoryBindingBodyThinTape: pd.factoryBindingBodyThinTape,
        }
      : product.id === "silicone-pad"
        ? {
            heroConverterLineSilicone: pd.heroConverterLineSilicone,
            factoryBindingBodySilicone: pd.factoryBindingBodySilicone,
          }
        : product.template === "substrate"
          ? {
              heroConverterLineSubstrate: pd.heroConverterLineSubstrate,
              factoryBindingBodySubstrate: pd.factoryBindingBodySubstrate,
            }
          : product.brand !== "die-cut"
            ? {
                heroConverterLineFinishedOem: pd.heroConverterLineFinishedOem,
                factoryBindingBodyFinishedOem: pd.factoryBindingBodyFinishedOem,
              }
            : {
                heroConverterLineFinishedCustom:
                  pd.heroConverterLineFinishedCustom,
                factoryBindingBodyFinishedCustom:
                  pd.factoryBindingBodyFinishedCustom,
              };

  const templateKeys: Partial<Messages["productDetail"]> =
    product.template === "thin-tape"
      ? {
          compatibleSubstratesLabel: pd.compatibleSubstratesLabel,
          incompatibleSubstratesLabel: pd.incompatibleSubstratesLabel,
          navSubstrates: pd.navSubstrates,
          badgeCompatible: pd.badgeCompatible,
          badgeIncompatible: pd.badgeIncompatible,
          badgePrimerOk: pd.badgePrimerOk,
          commonPlacementLabel: pd.commonPlacementLabel,
          compatibleGroupBadge: pd.compatibleGroupBadge,
          compatibleGroupHint: pd.compatibleGroupHint,
          compatibleGroupTitle: pd.compatibleGroupTitle,
          incompatibleGroupBadge: pd.incompatibleGroupBadge,
          incompatibleGroupHint: pd.incompatibleGroupHint,
          incompatibleGroupTitle: pd.incompatibleGroupTitle,
          matrixHeading: pd.matrixHeading,
          matrixLead: pd.matrixLead,
          matrixSectionLabel: pd.matrixSectionLabel,
          recommendedAltsLabel: pd.recommendedAltsLabel,
          substratePaginationAria: pd.substratePaginationAria,
          substratePaginationSummary: pd.substratePaginationSummary,
          viewAllTapesForSubstrate: pd.viewAllTapesForSubstrate,
          viewSubstrateDetail: pd.viewSubstrateDetail,
          prevPage: pd.prevPage,
          nextPage: pd.nextPage,
          paginationPage: pd.paginationPage,
        }
      : product.template === "substrate"
        ? {
            supplyModesLabel: pd.supplyModesLabel,
            allCountLink: pd.allCountLink,
            navAdhesives: pd.navAdhesives,
            adhesivesSectionLabel: pd.adhesivesSectionLabel,
            brandAll: pd.brandAll,
            brandFilterAria: pd.brandFilterAria,
            paginationAria: pd.paginationAria,
            paginationSummary: pd.paginationSummary,
            viewTapeTds: pd.viewTapeTds,
            prevPage: pd.prevPage,
            nextPage: pd.nextPage,
            paginationPage: pd.paginationPage,
            ...(product.id === "silicone-pad"
              ? {
                  primerSubstratesLabel: pd.primerSubstratesLabel,
                  adhesivesTitlePrimer: pd.adhesivesTitlePrimer,
                  adhesivesLeadPrimer: pd.adhesivesLeadPrimer,
                  siliconeWarningTitle: pd.siliconeWarningTitle,
                  siliconeWarningBodyPrefix: pd.siliconeWarningBodyPrefix,
                  siliconeWarningBodyBold: pd.siliconeWarningBodyBold,
                  siliconeWarningBodySuffix: pd.siliconeWarningBodySuffix,
                  badgeNeedsSiliconePrimer: pd.badgeNeedsSiliconePrimer,
                }
              : {
                  applicableTapesLabel: pd.applicableTapesLabel,
                  adhesivesTitleDirect: pd.adhesivesTitleDirect,
                  adhesivesLeadDirect: pd.adhesivesLeadDirect,
                }),
          }
        : {
            navCompare: pd.navCompare,
            compareFallbackTitle: pd.compareFallbackTitle,
            compareSectionLabel: pd.compareSectionLabel,
            paginationSummary: pd.paginationSummary,
            siblingsHeading: pd.siblingsHeading,
            siblingsPaginationAria: pd.siblingsPaginationAria,
            tableScrollHint: pd.tableScrollHint,
            prevPage: pd.prevPage,
            nextPage: pd.nextPage,
            paginationPage: pd.paginationPage,
          };

  return {
    ...pickBaseShell(m),
    productsSection: {
      close: m.productsSection.close,
      photo: m.productsSection.photo,
      prev: m.productsSection.prev,
      next: m.productsSection.next,
      pages: m.productsSection.pages,
    },
    productDetail: {
      productCenter: pd.productCenter,
      breadcrumbAria: pd.breadcrumbAria,
      photoAltLead: pd.photoAltLead,
      photoAlt: pd.photoAlt,
      prevPhoto: pd.prevPhoto,
      nextPhoto: pd.nextPhoto,
      switchPhoto: pd.switchPhoto,
      quickSpecsTitle: pd.quickSpecsTitle,
      heroCtaButton: pd.heroCtaButton,
      quickNavAria: pd.quickNavAria,
      navHighlights: pd.navHighlights,
      navPitfalls: pd.navPitfalls,
      navCta: pd.navCta,
      highlightsSectionLabel: pd.highlightsSectionLabel,
      surfaceEnergyTitle: pd.surfaceEnergyTitle,
      dieCutFormsLabel: pd.dieCutFormsLabel,
      viewCapabilitiesLink: pd.viewCapabilitiesLink,
      pitfallsSectionLabel: pd.pitfallsSectionLabel,
      viewAltFallback: pd.viewAltFallback,
      oemHeadingFormat: pd.oemHeadingFormat,
      factoryBindingHeading: pd.factoryBindingHeading,
      ...bindingBody,
      ctaSectionLabel: pd.ctaSectionLabel,
      ctaDefaultHeading: pd.ctaDefaultHeading,
      ctaDefaultSubtitle: pd.ctaDefaultSubtitle,
      ctaDefaultSteps: pd.ctaDefaultSteps,
      ctaDirectFactory: pd.ctaDirectFactory,
      ctaOpenContact: pd.ctaOpenContact,
      ctaWechatLabel: pd.ctaWechatLabel,
      ctaPhoneLabel: pd.ctaPhoneLabel,
      ctaEmailLabel: pd.ctaEmailLabel,
      ctaEmailSubject: pd.ctaEmailSubject,
      copyWechat: pd.copyWechat,
      copied: pd.copied,
      ...templateKeys,
    },
    productsPage: { heading: m.productsPage.heading },
    guides: {
      readGuide: m.guides.readGuide,
      productDetailSectionLabel: m.guides.productDetailSectionLabel,
      productDetailHeading: m.guides.productDetailHeading,
    },
    applications: {
      exploreIndustry: m.applications.exploreIndustry,
      productDetailSectionLabel: m.applications.productDetailSectionLabel,
      productDetailHeading: m.applications.productDetailHeading,
    },
    contact: pickContactModal(m),
  };
}

function pickGuidesIndexMessages(m: Messages): GuidesIndexMessages {
  return {
    ...pickBaseShell(m),
    guides: {
      eyebrow: m.guides.eyebrow,
      heading: m.guides.heading,
      intro: m.guides.intro,
      readGuide: m.guides.readGuide,
      readingTime: m.guides.readingTime,
      summary: m.guides.summary,
    },
  };
}

function pickGuideDetailMessages(m: Messages): GuideDetailMessages {
  return {
    ...pickBaseShell(m),
    productsSection: {
      close: m.productsSection.close,
      cardPhotoAlt: m.productsSection.cardPhotoAlt,
    },
    guides: {
      analysisLabel: m.guides.analysisLabel,
      authorBylinePrefix: m.guides.authorBylinePrefix,
      authorTeamName: m.guides.authorTeamName,
      backToGuides: m.guides.backToGuides,
      compareLabel: m.guides.compareLabel,
      ctaButton: m.guides.ctaButton,
      ctaLabel: m.guides.ctaLabel,
      faqLabel: m.guides.faqLabel,
      furtherReadingLabel: m.guides.furtherReadingLabel,
      methodologyAboutLink: m.guides.methodologyAboutLink,
      methodologyBody: m.guides.methodologyBody,
      methodologyCapabilitiesLink: m.guides.methodologyCapabilitiesLink,
      methodologyLabel: m.guides.methodologyLabel,
      moreGuidesHeading: m.guides.moreGuidesHeading,
      productCount: m.guides.productCount,
      readingTime: m.guides.readingTime,
      relatedApplicationsLabel: m.guides.relatedApplicationsLabel,
      relatedProductsHeading: m.guides.relatedProductsHeading,
      updatedLabel: m.guides.updatedLabel,
      verdictLabel: m.guides.verdictLabel,
      verdictProductCta: m.guides.verdictProductCta,
    },
    productDetail: {
      breadcrumbAria: m.productDetail.breadcrumbAria,
      tableScrollHint: m.productDetail.tableScrollHint,
      viewAltFallback: m.productDetail.viewAltFallback,
    },
    contact: pickContactModal(m),
  };
}

function pickApplicationsIndexMessages(m: Messages): ApplicationsIndexMessages {
  return {
    ...pickBaseShell(m),
    applications: {
      ctaButton: m.applications.ctaButton,
      ctaCapabilities: m.applications.ctaCapabilities,
      exploreIndustry: m.applications.exploreIndustry,
      eyebrow: m.applications.eyebrow,
      heading: m.applications.heading,
      indexCtaHeading: m.applications.indexCtaHeading,
      indexCtaLabel: m.applications.indexCtaLabel,
      indexCtaSubtitle: m.applications.indexCtaSubtitle,
      intro: m.applications.intro,
      productCount: m.applications.productCount,
      summary: m.applications.summary,
    },
  };
}

function pickApplicationDetailMessages(m: Messages): ApplicationDetailMessages {
  return {
    ...pickBaseShell(m),
    productsSection: {
      close: m.productsSection.close,
      cardPhotoAlt: m.productsSection.cardPhotoAlt,
    },
    applications: {
      backToApplications: m.applications.backToApplications,
      boundariesLabel: m.applications.boundariesLabel,
      caseBoundaryLabel: m.applications.caseBoundaryLabel,
      caseChallengeLabel: m.applications.caseChallengeLabel,
      caseDeliveryLabel: m.applications.caseDeliveryLabel,
      caseRfqCta: m.applications.caseRfqCta,
      caseSolutionLabel: m.applications.caseSolutionLabel,
      caseStudyLabel: m.applications.caseStudyLabel,
      ctaButton: m.applications.ctaButton,
      ctaCapabilities: m.applications.ctaCapabilities,
      ctaLabel: m.applications.ctaLabel,
      faqLabel: m.applications.faqLabel,
      matrixLabel: m.applications.matrixLabel,
      otherApplicationsHeading: m.applications.otherApplicationsHeading,
      pitfallsLabel: m.applications.pitfallsLabel,
      productCount: m.applications.productCount,
      relatedGuidesHeading: m.applications.relatedGuidesHeading,
      relatedProductsHeading: m.applications.relatedProductsHeading,
    },
    productDetail: {
      breadcrumbAria: m.productDetail.breadcrumbAria,
      tableScrollHint: m.productDetail.tableScrollHint,
    },
    contact: pickContactModal(m),
  };
}

function pickCapabilitiesMessages(m: Messages): CapabilitiesMessages {
  return {
    ...pickBaseShell(m),
    productsSection: {
      close: m.productsSection.close,
      prev: m.productsSection.prev,
      next: m.productsSection.next,
    },
    workshop: {
      stats: m.workshop.stats,
      photos: m.workshop.photos,
      groups: m.workshop.groups,
      groupDescs: m.workshop.groupDescs,
      captions: m.workshop.captions,
    },
    applications: {
      capabilitiesCaseLink: m.applications.capabilitiesCaseLink,
      capabilitiesCasesHeading: m.applications.capabilitiesCasesHeading,
      capabilitiesCasesLabel: m.applications.capabilitiesCasesLabel,
      capabilitiesCasesLead: m.applications.capabilitiesCasesLead,
    },
    productDetail: {
      breadcrumbAria: m.productDetail.breadcrumbAria,
      ctaOpenContact: m.productDetail.ctaOpenContact,
    },
    contact: pickContactModal(m),
  };
}

function pickAboutMessages(m: Messages): AboutMessages {
  return {
    ...pickBaseShell(m),
    contact: {
      address: m.contact.address,
      email: m.contact.email,
      openMap: m.contact.openMap,
      phone: m.contact.phone,
    },
    productDetail: { breadcrumbAria: m.productDetail.breadcrumbAria },
    workshop: {
      stats: m.workshop.stats,
      captions: {
        overview2: m.workshop.captions.overview2,
        line2: m.workshop.captions.line2,
        pack1: m.workshop.captions.pack1,
        warehouse1: m.workshop.captions.warehouse1,
      },
    },
  };
}

function pickContactPageMessages(m: Messages): ContactPageMessages {
  return {
    ...pickBaseShell(m),
    contact: {
      address: m.contact.address,
      copied: m.contact.copied,
      copy: m.contact.copy,
      email: m.contact.email,
      openMap: m.contact.openMap,
      phone: m.contact.phone,
      wechat: m.contact.wechat,
    },
    productDetail: { breadcrumbAria: m.productDetail.breadcrumbAria },
  };
}

export function notFoundDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: { locale, messages: pickNotFoundMessages(messagesFor(locale)) },
  };
}

export function privacyDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: { locale, messages: pickPrivacyMessages(messagesFor(locale)) },
  };
}

export function homeDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: pickHomeMessages(messagesFor(locale)),
      catalog: loadHomePageCatalog(locale),
    },
  };
}

export function productsIndexDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: pickProductsIndexMessages(messagesFor(locale)),
      catalog: loadProductsCatalog(locale),
    },
  };
}

export function aboutDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: pickAboutMessages(messagesFor(locale)),
      content: loadAboutContent(locale),
    },
  };
}

export function capabilitiesDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: pickCapabilitiesMessages(messagesFor(locale)),
      content: loadCapabilitiesContent(locale),
      deliveryMatrix: deliveryMatrixByLocale[locale],
      casePreviews: loadApplicationCasePreviews(locale),
    },
  };
}

export function contactDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: pickContactPageMessages(messagesFor(locale)),
      content: loadContactContent(locale),
    },
  };
}

export function productStaticPaths() {
  return {
    paths: getProductIds().map((slug) => ({
      params: { slug },
    })),
    fallback: false as const,
  };
}

export function productStaticProps(slug: string) {
  const locale = defaultLocale();
  const pageData = loadProductPageData(slug, locale);
  if (!pageData) {
    return { notFound: true as const };
  }
  const relatedGuides = loadGuidesForProduct(slug, locale);
  const relatedApplications = loadApplicationsForProduct(slug, locale);
  return {
    props: {
      locale,
      messages: pickProductDetailMessages(
        messagesFor(locale),
        pageData.product,
      ),
      pageData: {
        ...pageData,
        ...(relatedGuides.length > 0 ? { relatedGuides } : {}),
        ...(relatedApplications.length > 0 ? { relatedApplications } : {}),
      },
    },
  };
}

export function guidesIndexDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: pickGuidesIndexMessages(messagesFor(locale)),
      indexData: loadGuidesIndex(locale),
    },
  };
}

export function guideStaticPaths() {
  return {
    paths: getGuideIds().map((slug) => ({
      params: { slug },
    })),
    fallback: false as const,
  };
}

export function guideStaticProps(slug: string) {
  const locale = defaultLocale();
  const pageData = loadGuidePageData(slug, locale);
  if (!pageData) {
    return { notFound: true as const };
  }
  const relatedApplications = loadCompactApplicationsForGuide(slug, locale);
  return {
    props: {
      locale,
      messages: pickGuideDetailMessages(messagesFor(locale)),
      pageData: {
        ...pageData,
        ...(relatedApplications.length > 0 ? { relatedApplications } : {}),
      },
    },
  };
}

export function applicationsIndexDefaultStaticProps() {
  const locale = defaultLocale();
  return {
    props: {
      locale,
      messages: pickApplicationsIndexMessages(messagesFor(locale)),
      indexData: loadApplicationsIndex(locale),
    },
  };
}

export function applicationStaticPaths() {
  return {
    paths: getApplicationIds().map((slug) => ({
      params: { slug },
    })),
    fallback: false as const,
  };
}

export function applicationStaticProps(slug: string) {
  const locale = defaultLocale();
  const pageData = loadApplicationPageData(slug, locale);
  if (!pageData) {
    return { notFound: true as const };
  }
  return {
    props: {
      locale,
      messages: pickApplicationDetailMessages(messagesFor(locale)),
      pageData,
    },
  };
}

export function categoryStaticPaths() {
  return {
    paths: getProductGroupIds().map((group) => ({
      params: { group },
    })),
    fallback: false as const,
  };
}

export function categoryStaticProps(group: string) {
  const locale = defaultLocale();
  const pageData = loadCategoryPageData(group, locale);
  if (!pageData) {
    return { notFound: true as const };
  }
  const productIds = pageData.products.map((p) => p.id);
  const relatedGuides = loadGuidesForProducts(productIds, locale);
  const relatedApplications = loadApplicationsForProducts(productIds, locale);
  return {
    props: {
      locale,
      messages: pickCategoryMessages(messagesFor(locale)),
      pageData: {
        ...pageData,
        ...(relatedGuides.length > 0 ? { relatedGuides } : {}),
        ...(relatedApplications.length > 0 ? { relatedApplications } : {}),
      },
    },
  };
}
