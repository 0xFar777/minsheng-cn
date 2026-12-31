import Head from "next/head";
import { brandNameByLocale, shortBrandByLocale } from "@/content/site/seo";
import {
  factoryMapUrl,
  getCompanyAddress,
  getCompanyName,
  site,
} from "@/content/site/company";
import { env } from "@/env.mjs";
import {
  localeHtmlLang,
  localeOpenGraph,
  localizeHref,
  unlocalizedPath,
  type Locale,
} from "@/i18n/config";
import { useLocale } from "@/i18n";
import type {
  LocalizedProduct,
  LocalizedProductGroup,
  ProductDetail,
} from "@/types/product";
import { mediaUrl } from "@/utils/media-url";

const DEFAULT_OG_IMAGE = "/media/og-default.jpg";
const DEFAULT_OG_IMAGE_WIDTH = 1200;
const DEFAULT_OG_IMAGE_HEIGHT = 630;
const DEFAULT_BAIDU_VERIFICATION = "codeva-KI6oMIChSW";

type JsonLdBlock = Record<string, unknown>;

type PageMetaProps = {
  title: string;
  description?: string;
  keywords?: string;
  path?: string;
  image?: string;
  preloadImage?: string;
  ogType?: "website" | "article";
  jsonLd?: JsonLdBlock | Array<JsonLdBlock | undefined>;
  index?: boolean;
};

function normalizeOrigin(value?: string): string | undefined {
  const origin = value?.replace(/\/+$/, "");
  return origin || undefined;
}

function configuredOrigin(): string | undefined {
  return normalizeOrigin(env.NEXT_PUBLIC_SITE_URL);
}

function descriptionLimit(): number {
  return 110;
}

function trimTrailingPunctuation(text: string): string {
  return text.replace(/[\s,.;:、，。；：-]+$/, "");
}

function clip(text: string): string {
  const flat = text.replace(/\s+/g, " ").trim();
  const max = descriptionLimit();
  if (flat.length <= max) {
    return flat;
  }
  const sliced = flat.slice(0, max - 1);
  return `${trimTrailingPunctuation(sliced)}…`;
}

function absoluteMediaUrl(path: string, origin?: string): string | undefined {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const resolved = mediaUrl(path);
  if (/^https?:\/\//i.test(resolved)) {
    return resolved;
  }
  if (!origin) {
    return undefined;
  }
  return `${origin}${resolved.startsWith("/") ? resolved : `/${resolved}`}`;
}

export function pageTitle(label: string, locale: Locale): string {
  return `${label} - ${shortBrandByLocale[locale]}`;
}

function buildOrganizationEntity(
  description?: string,
  locale?: Locale,
): JsonLdBlock {
  const origin = configuredOrigin();
  const resolvedLocale: Locale = locale ?? "zh";
  const localizedName = getCompanyName(resolvedLocale);
  const localizedAddress = getCompanyAddress(resolvedLocale);
  const registeredName = site.companyNames.zh;
  const address: Record<string, string> = {
    "@type": "PostalAddress",
    addressLocality: "Shenzhen",
    addressRegion: "Guangdong",
    addressCountry: "CN",
  };
  if (localizedAddress) {
    address.streetAddress = localizedAddress;
  }

  const data: JsonLdBlock = {
    "@type": ["Organization", "LocalBusiness"],
    name: localizedName,
    legalName: registeredName,
    address,
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.geo.latitude,
      longitude: site.geo.longitude,
    },
    hasMap: factoryMapUrl(),
  };
  if (origin) {
    data["@id"] = `${origin}/#organization`;
    data.url = `${origin}/`;
    data.logo = `${origin}/mark.png`;
    data.image = absoluteMediaUrl(DEFAULT_OG_IMAGE, origin);
  }
  const sameAs = site.sameAs
    .map((url) => url.trim())
    .filter((url) => /^https?:\/\//i.test(url));
  if (sameAs.length > 0) {
    data.sameAs = sameAs;
  }
  if (site.areaServed) {
    data.areaServed = Array.isArray(site.areaServed)
      ? [...site.areaServed]
      : site.areaServed;
  }
  if (site.knowsAbout && site.knowsAbout.length > 0) {
    data.knowsAbout = [...site.knowsAbout];
  }
  if (description) {
    data.description = description;
  }
  if (site.contact.phones[0]) {
    data.telephone = site.contact.phones[0];
  }
  if (site.contact.email) {
    data.email = site.contact.email;
  }
  if (site.contact.phones.length > 0) {
    data.contactPoint = site.contact.phones.map((telephone) => ({
      "@type": "ContactPoint",
      telephone,
      contactType: "sales",
      availableLanguage: ["zh-CN"],
    }));
  }
  return data;
}

export function organizationJsonLd(
  description?: string,
  locale?: Locale,
): JsonLdBlock {
  return {
    "@context": "https://schema.org",
    ...buildOrganizationEntity(description, locale),
  };
}

export function websiteJsonLd(
  name: string,
  description?: string,
  inLanguage?: string,
  path = "/",
): JsonLdBlock | undefined {
  const origin = configuredOrigin();
  if (!origin) {
    return undefined;
  }
  const data: JsonLdBlock = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${origin}/#website`,
    name,
    url: `${origin}${path}`,
  };
  if (description) {
    data.description = description;
  }
  if (inLanguage) {
    data.inLanguage = inLanguage;
  }
  return data;
}

export function breadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>,
): JsonLdBlock | undefined {
  const origin = configuredOrigin();
  if (!origin || items.length === 0) {
    return undefined;
  }
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}

export function itemListJsonLd(
  name: string,
  items: ReadonlyArray<{ name: string; path: string; image?: string }>,
): JsonLdBlock | undefined {
  const origin = configuredOrigin();
  if (!origin || items.length === 0) {
    return undefined;
  }
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, idx) => {
      const entry: JsonLdBlock = {
        "@type": "ListItem",
        position: idx + 1,
        name: item.name,
        url: `${origin}${item.path}`,
      };
      const imageUrl = item.image
        ? absoluteMediaUrl(item.image, origin)
        : undefined;
      if (imageUrl) {
        entry.image = imageUrl;
      }
      return entry;
    }),
  };
}

export function faqJsonLd(
  items: ReadonlyArray<{ question: string; answer: string }>,
): JsonLdBlock | undefined {
  if (items.length === 0) {
    return undefined;
  }
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function collectionPageJsonLd({
  name,
  description,
  path,
  locale,
  items,
  datePublished,
  dateModified,
  aboutService,
}: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
  items: ReadonlyArray<{ name: string; path: string; image?: string }>;
  datePublished?: string;
  dateModified?: string;
  aboutService?: {
    name: string;
    description?: string;
    serviceType?: string;
  };
}): JsonLdBlock | undefined {
  const origin = configuredOrigin();
  if (!origin) {
    return undefined;
  }
  const canonicalPath = localizeHref(
    locale,
    unlocalizedPath(path.split("#")[0] || "/"),
  );
  const canonicalUrl = `${origin}${canonicalPath}`;
  const orgRef: JsonLdBlock = {
    "@type": "Organization",
    "@id": `${origin}/#organization`,
  };

  const data: JsonLdBlock = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${canonicalUrl}#collection`,
    name,
    description,
    url: canonicalUrl,
    inLanguage: localeHtmlLang(locale),
    publisher: orgRef,
    isPartOf: {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
    },
  };

  if (datePublished) {
    data.datePublished = normalizeIsoDateTime(datePublished);
  }
  if (dateModified) {
    data.dateModified = normalizeIsoDateTime(dateModified);
  }
  if (aboutService) {
    const serviceNode: JsonLdBlock = {
      "@type": "Service",
      "@id": `${canonicalUrl}#converting-service`,
      name: aboutService.name,
      provider: orgRef,
    };
    if (aboutService.description) {
      serviceNode.description = aboutService.description;
    }
    if (aboutService.serviceType) {
      serviceNode.serviceType = aboutService.serviceType;
    }
    data.about = serviceNode;
  }

  if (items.length > 0) {
    data.mainEntity = {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((item, idx) => {
        const entry: JsonLdBlock = {
          "@type": "ListItem",
          position: idx + 1,
          name: item.name,
          url: `${origin}${item.path}`,
        };
        const imageUrl = item.image
          ? absoluteMediaUrl(item.image, origin)
          : undefined;
        if (imageUrl) {
          entry.image = imageUrl;
        }
        return entry;
      }),
    };
  }

  return data;
}

function deriveProductMpn(product: LocalizedProduct): string {
  const upperId = product.id.toUpperCase();
  if (product.brand === "die-cut" || product.id.startsWith("3m-vhb-")) {
    return upperId;
  }
  const brandPrefix = `${product.brand.toLowerCase()}-`;
  if (product.id.toLowerCase().startsWith(brandPrefix)) {
    return product.id.slice(brandPrefix.length).toUpperCase();
  }
  return upperId;
}

export function productJsonLd({
  product,
  group,
  detail,
  locale,
  path,
  citations,
  serviceName,
  converterSummary,
}: {
  product: LocalizedProduct;
  group: LocalizedProductGroup;
  detail: ProductDetail;
  locale: Locale;
  path: string;
  citations?: readonly string[];
  serviceName?: string;
  converterSummary?: string;
}): JsonLdBlock {
  const origin = configuredOrigin();
  const canonicalPath = localizeHref(
    locale,
    unlocalizedPath(path.split("#")[0] || "/"),
  );
  const canonicalUrl = origin ? `${origin}${canonicalPath}` : undefined;
  const images = product.images
    .map((src) => absoluteMediaUrl(src, origin))
    .filter((url): url is string => Boolean(url));

  const sku = product.id.toUpperCase();
  const mpn = deriveProductMpn(product);
  const identifiers: JsonLdBlock[] = [
    { "@type": "PropertyValue", propertyID: "SKU", value: sku },
    { "@type": "PropertyValue", propertyID: "MPN", value: mpn },
  ];

  const baseDescription = detail.lead || product.shortDesc || product.name;
  const resolvedName = serviceName || detail.title;
  const serviceDescription = converterSummary
    ? `${converterSummary} ${baseDescription}`
    : baseDescription;

  const mainEntity: JsonLdBlock = {
    "@type": "Service",
    name: resolvedName,
    description: serviceDescription,
    category: group.name,
    serviceType:
      detail.dieCutForms.length > 0
        ? [group.name, ...detail.dieCutForms]
        : group.name,
    identifier: identifiers,
    brand: {
      "@type": "Brand",
      name:
        product.brand === "die-cut"
          ? brandNameByLocale[locale]
          : product.brandLabel,
    },
    provider: {
      "@type": "Organization",
      name: getCompanyName(locale),
      ...(origin
        ? { "@id": `${origin}/#organization`, url: `${origin}/` }
        : {}),
    },
    areaServed: site.areaServed
      ? Array.isArray(site.areaServed)
        ? [...site.areaServed]
        : site.areaServed
      : "CN",
  };
  if (detail.officialName && detail.officialName !== mainEntity.name) {
    mainEntity.alternateName = detail.officialName;
  }
  if (images.length > 0) {
    mainEntity.image = images;
  }
  if (canonicalUrl) {
    mainEntity["@id"] = `${canonicalUrl}#converting-service`;
    mainEntity.url = canonicalUrl;
  }

  const specMentions: JsonLdBlock[] = detail.quickSpecs.map((spec) => ({
    "@type": "PropertyValue",
    name: spec.label,
    value: spec.sub ? `${spec.value} (${spec.sub})` : spec.value,
  }));

  const keywords = Array.from(
    new Set(
      [
        ...detail.badges,
        ...(detail.supplyModes ?? []),
        ...detail.dieCutForms,
      ]
        .map((item) => item.trim())
        .filter(Boolean),
    ),
  );

  const data: JsonLdBlock = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    name: resolvedName,
    description: baseDescription,
    inLanguage: localeHtmlLang(locale),
    mainEntity,
    publisher: {
      "@type": "Organization",
      name: getCompanyName(locale),
      ...(origin ? { "@id": `${origin}/#organization`, url: `${origin}/` } : {}),
    },
  };

  if (canonicalUrl) {
    data["@id"] = `${canonicalUrl}#webpage`;
    data.url = canonicalUrl;
  }
  if (origin) {
    data.isPartOf = {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
    };
  }
  if (images.length > 0) {
    data.image = images;
  }
  if (specMentions.length > 0) {
    data.mentions = specMentions;
  }
  if (keywords.length > 0) {
    data.keywords = keywords.join(", ");
  }
  if (citations && citations.length > 0) {
    data.isBasedOn = [...citations];
  }

  return data;
}

function normalizeIsoDateTime(value: string): string {
  const trimmed = value.trim();
  return /^\d{4}-\d{2}-\d{2}$/.test(trimmed)
    ? `${trimmed}T09:00:00+08:00`
    : trimmed;
}

export type ArticleProductRef = {
  id: string;
  name: string;
  description?: string;
};

function toProductEntityRef(
  item: ArticleProductRef,
  origin: string,
  locale: Locale,
): JsonLdBlock {
  const canonicalPath = localizeHref(locale, `/products/${item.id}`);
  const canonicalUrl = `${origin}${canonicalPath}`;
  return {
    "@type": "Service",
    "@id": `${canonicalUrl}#converting-service`,
    name: item.name,
    url: canonicalUrl,
    ...(item.description ? { description: item.description } : {}),
  };
}

export function articleJsonLd({
  headline,
  description,
  path,
  image,
  datePublished,
  dateModified,
  locale,
  citations,
  aboutProducts,
  mentionedProducts,
  videoId,
}: {
  headline: string;
  description: string;
  path: string;
  image?: string;
  datePublished: string;
  dateModified: string;
  locale: Locale;
  citations?: readonly string[];
  aboutProducts?: readonly ArticleProductRef[];
  mentionedProducts?: readonly ArticleProductRef[];
  videoId?: string;
}): JsonLdBlock {
  const origin = configuredOrigin();
  const canonicalPath = localizeHref(
    locale,
    unlocalizedPath(path.split("#")[0] || "/"),
  );
  const canonicalUrl = origin ? `${origin}${canonicalPath}` : undefined;
  const imageUrl = absoluteMediaUrl(image ?? DEFAULT_OG_IMAGE, origin);
  const orgRef: JsonLdBlock = {
    "@type": "Organization",
    name: getCompanyName(locale),
    ...(origin
      ? {
          "@id": `${origin}/#organization`,
          url: `${origin}/`,
          logo: {
            "@type": "ImageObject",
            url: `${origin}/mark.png`,
          },
        }
      : {}),
  };

  const data: JsonLdBlock = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline,
    description,
    inLanguage: localeHtmlLang(locale),
    datePublished: normalizeIsoDateTime(datePublished),
    dateModified: normalizeIsoDateTime(dateModified),
    author: orgRef,
    publisher: orgRef,
  };

  if (canonicalUrl) {
    data["@id"] = `${canonicalUrl}#article`;
    data.url = canonicalUrl;
    data.mainEntityOfPage = {
      "@type": "WebPage",
      "@id": canonicalUrl,
    };
  }
  if (imageUrl) {
    data.image = imageUrl;
  }
  if (citations && citations.length > 0) {
    data.citation = [...citations];
  }
  if (origin && aboutProducts && aboutProducts.length > 0) {
    data.about = aboutProducts.map((item) =>
      toProductEntityRef(item, origin, locale),
    );
  }
  if (origin && mentionedProducts && mentionedProducts.length > 0) {
    data.mentions = mentionedProducts.map((item) =>
      toProductEntityRef(item, origin, locale),
    );
  }
  if (canonicalUrl && videoId) {
    data.video = {
      "@type": "VideoObject",
      "@id": `${canonicalUrl}#video-${videoId}`,
    };
  }

  return data;
}

export function serviceJsonLd({
  name,
  description,
  path,
  locale,
  serviceTypes,
}: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
  serviceTypes: readonly string[];
}): JsonLdBlock | undefined {
  const origin = configuredOrigin();
  if (!origin) {
    return undefined;
  }
  const canonicalPath = localizeHref(
    locale,
    unlocalizedPath(path.split("#")[0] || "/"),
  );
  const canonicalUrl = `${origin}${canonicalPath}`;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${canonicalUrl}#service`,
    name,
    description,
    url: canonicalUrl,
    serviceType: [...serviceTypes],
    areaServed: site.areaServed
      ? Array.isArray(site.areaServed)
        ? [...site.areaServed]
        : site.areaServed
      : "CN",
    provider: {
      "@type": "Organization",
      "@id": `${origin}/#organization`,
      name: getCompanyName(locale),
      url: `${origin}/`,
    },
  };
}

export function webPageJsonLd({
  name,
  description,
  path,
  locale,
}: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
}): JsonLdBlock | undefined {
  const origin = configuredOrigin();
  if (!origin) {
    return undefined;
  }
  const canonicalPath = localizeHref(
    locale,
    unlocalizedPath(path.split("#")[0] || "/"),
  );
  const canonicalUrl = `${origin}${canonicalPath}`;

  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${canonicalUrl}#webpage`,
    name,
    description,
    url: canonicalUrl,
    inLanguage: localeHtmlLang(locale),
    isPartOf: {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
    },
  };
}

export function aboutPageJsonLd({
  name,
  description,
  path,
  locale,
}: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
}): JsonLdBlock | undefined {
  const origin = configuredOrigin();
  if (!origin) {
    return undefined;
  }
  const canonicalPath = localizeHref(
    locale,
    unlocalizedPath(path.split("#")[0] || "/"),
  );
  const canonicalUrl = `${origin}${canonicalPath}`;

  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "@id": `${canonicalUrl}#webpage`,
    name,
    description,
    url: canonicalUrl,
    inLanguage: localeHtmlLang(locale),
    isPartOf: {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
    },
    mainEntity: buildOrganizationEntity(description, locale),
  };
}

export function contactPageJsonLd({
  name,
  description,
  path,
  locale,
}: {
  name: string;
  description: string;
  path: string;
  locale: Locale;
}): JsonLdBlock | undefined {
  const origin = configuredOrigin();
  if (!origin) {
    return undefined;
  }
  const canonicalPath = localizeHref(
    locale,
    unlocalizedPath(path.split("#")[0] || "/"),
  );
  const canonicalUrl = `${origin}${canonicalPath}`;

  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${canonicalUrl}#webpage`,
    name,
    description,
    url: canonicalUrl,
    inLanguage: localeHtmlLang(locale),
    isPartOf: {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
    },
    mainEntity: buildOrganizationEntity(description, locale),
  };
}

export function videoObjectJsonLd({
  id,
  name,
  description,
  contentUrl,
  thumbnailUrl,
  uploadDate,
  duration,
  inLanguage,
  pagePath,
  clips,
  partOf = "webpage",
}: {
  id: string;
  name: string;
  description: string;
  contentUrl: string;
  thumbnailUrl: string;
  uploadDate: string;
  duration?: string;
  inLanguage: string;
  pagePath: string;
  clips?: readonly { name: string; startOffset: number; endOffset?: number }[];
  partOf?: "webpage" | "article";
}): JsonLdBlock | undefined {
  const origin = configuredOrigin();
  const absContent = absoluteMediaUrl(contentUrl, origin);
  const absThumb = absoluteMediaUrl(thumbnailUrl, origin);
  if (!origin || !absContent || !absThumb) {
    return undefined;
  }
  const canonicalPath = pagePath.split("#")[0] || "/";
  const canonicalUrl = `${origin}${canonicalPath}`;
  const data: JsonLdBlock = {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "@id": `${canonicalUrl}#video-${id}`,
    name,
    description,
    contentUrl: absContent,
    thumbnailUrl: [absThumb],
    uploadDate: normalizeIsoDateTime(uploadDate),
    inLanguage,
    url: `${canonicalUrl}#${id}`,
    isPartOf:
      partOf === "article"
        ? {
            "@type": "TechArticle",
            "@id": `${canonicalUrl}#article`,
          }
        : {
            "@type": "WebPage",
            "@id": canonicalUrl,
          },
    creator: {
      "@type": "Organization",
      "@id": `${origin}/#organization`,
      name: site.companyNames.zh,
    },
    publisher: {
      "@type": "Organization",
      "@id": `${origin}/#organization`,
      name: site.companyNames.zh,
    },
  };
  if (duration) {
    data.duration = duration;
  }
  if (clips && clips.length > 0) {
    data.hasPart = clips.map((clip) => ({
      "@type": "Clip",
      name: clip.name,
      startOffset: clip.startOffset,
      ...(typeof clip.endOffset === "number"
        ? { endOffset: clip.endOffset }
        : {}),
      url: `${canonicalUrl}?t=${clip.startOffset}#${id}`,
    }));
  }
  return data;
}

export function PageMeta({
  title,
  description,
  keywords,
  path = "/",
  image,
  preloadImage,
  ogType = "website",
  jsonLd,
  index = true,
}: PageMetaProps) {
  const locale = useLocale();
  const baiduVerification =
    env.NEXT_PUBLIC_BAIDU_VERIFICATION ?? DEFAULT_BAIDU_VERIFICATION;
  const summary = description ? clip(description) : undefined;
  const origin = configuredOrigin();
  const barePath = unlocalizedPath(path.split("#")[0] || "/");
  const canonicalPath = localizeHref(locale, barePath);
  const canonicalUrl = origin ? `${origin}${canonicalPath}` : undefined;
  const siteName = brandNameByLocale[locale];
  const ogImageUrl = index
    ? absoluteMediaUrl(image ?? DEFAULT_OG_IMAGE, origin)
    : undefined;
  const resolvedOgWidth =
    !image || image === DEFAULT_OG_IMAGE
      ? DEFAULT_OG_IMAGE_WIDTH
      : undefined;
  const resolvedOgHeight =
    !image || image === DEFAULT_OG_IMAGE
      ? DEFAULT_OG_IMAGE_HEIGHT
      : undefined;
  const jsonBlocks = (Array.isArray(jsonLd) ? jsonLd : [jsonLd])
    .filter((block): block is JsonLdBlock => Boolean(block))
    .map((block) => JSON.stringify(block).replace(/</g, "\\u003c"));

  return (
    <Head>
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      {preloadImage ? (
        <link
          rel="preload"
          as="image"
          href={preloadImage}
          fetchPriority="high"
        />
      ) : null}
      <title>{title}</title>
      {summary ? <meta name="description" content={summary} /> : null}
      {keywords ? <meta name="keywords" content={keywords} /> : null}
      {baiduVerification ? (
        <meta name="baidu-site-verification" content={baiduVerification} />
      ) : null}
      {env.NEXT_PUBLIC_BING_VERIFICATION ? (
        <meta
          name="msvalidate.01"
          content={env.NEXT_PUBLIC_BING_VERIFICATION}
        />
      ) : null}
      <meta property="og:site_name" content={siteName} />
      <meta property="og:title" content={title} />
      {summary ? <meta property="og:description" content={summary} /> : null}
      <meta property="og:type" content={ogType} />
      <meta property="og:locale" content={localeOpenGraph(locale)} />
      {ogImageUrl ? <meta property="og:image" content={ogImageUrl} /> : null}
      {ogImageUrl && resolvedOgWidth && resolvedOgHeight ? (
        <>
          <meta property="og:image:width" content={String(resolvedOgWidth)} />
          <meta property="og:image:height" content={String(resolvedOgHeight)} />
        </>
      ) : null}
      {ogImageUrl ? <meta property="og:image:alt" content={title} /> : null}
      {index && canonicalUrl ? (
        <meta property="og:url" content={canonicalUrl} />
      ) : null}
      <meta
        name="twitter:card"
        content={ogImageUrl ? "summary_large_image" : "summary"}
      />
      <meta name="twitter:title" content={title} />
      {summary ? <meta name="twitter:description" content={summary} /> : null}
      {ogImageUrl ? <meta name="twitter:image" content={ogImageUrl} /> : null}
      {ogImageUrl ? <meta name="twitter:image:alt" content={title} /> : null}
      {index && canonicalUrl ? (
        <link rel="canonical" href={canonicalUrl} />
      ) : null}
      {index ? null : <meta name="robots" content="noindex" />}
      {jsonBlocks.map((json, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: json }}
        />
      ))}
    </Head>
  );
}
