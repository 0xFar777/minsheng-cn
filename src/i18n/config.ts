import i18NConfig from "../../next-i18next.config.mjs";

export const locales = i18NConfig.i18n.locales as unknown as readonly [
  "en",
  "vi",
  "th",
  "zh",
  "zh-tw",
];

export type Locale = (typeof locales)[number];

const htmlLang: Record<Locale, string> = {
  en: "en",
  vi: "vi",
  th: "th",
  zh: "zh-CN",
  "zh-tw": "zh-TW",
};

const openGraphLocale: Record<Locale, string> = {
  en: "en_US",
  vi: "vi_VN",
  th: "th_TH",
  zh: "zh_CN",
  "zh-tw": "zh_TW",
};

export const localeNativeName: Record<Locale, string> = {
  en: "English",
  vi: "Tiếng Việt",
  th: "ภาษาไทย",
  zh: "简体中文",
  "zh-tw": "繁體中文",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function defaultLocale(): Locale {
  const configured = i18NConfig.i18n.defaultLocale;
  return isLocale(configured) ? configured : "en";
}

export function translatedLocales(): Locale[] {
  return locales.filter((locale) => locale !== defaultLocale());
}

export function localeHtmlLang(locale: Locale): string {
  return htmlLang[locale];
}

export function localeOpenGraph(locale: Locale): string {
  return openGraphLocale[locale];
}

function normalizePathname(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  if (!trimmed || trimmed === "/") {
    return "/";
  }
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return `${withLeading}/`;
}

export function unlocalizedPath(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  const first = parts[0];
  if (!first || !isLocale(first) || first === defaultLocale()) {
    return normalizePathname(pathname || "/");
  }
  const rest = parts.slice(1).join("/");
  return rest ? normalizePathname(`/${rest}`) : "/";
}

export function localizeHref(locale: Locale, href: string): string {
  const hashIndex = href.indexOf("#");
  const hash = hashIndex >= 0 ? href.slice(hashIndex) : "";
  const beforeHash = hashIndex >= 0 ? href.slice(0, hashIndex) : href;
  const queryIndex = beforeHash.indexOf("?");
  const query = queryIndex >= 0 ? beforeHash.slice(queryIndex) : "";
  const rawPath = queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash;
  const normalizedPath = normalizePathname(rawPath || "/");
  const prefix = locale === defaultLocale() ? "" : `/${locale}`;

  const localizedPath =
    normalizedPath === "/"
      ? prefix
        ? `${prefix}/`
        : "/"
      : `${prefix}${normalizedPath}`;

  return `${localizedPath}${query}${hash}`;
}
