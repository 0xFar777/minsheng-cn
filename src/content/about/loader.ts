import { ABOUT_ZH } from "@/content/about/locales/zh";
import type { Locale } from "@/i18n/config";
import type { AboutPageContent } from "@/types/site-pages";

const ABOUT_BY_LOCALE: Record<Locale, AboutPageContent> = {
  zh: ABOUT_ZH,
};

export function loadAboutContent(locale: Locale): AboutPageContent {
  return ABOUT_BY_LOCALE[locale] ?? ABOUT_ZH;
}
