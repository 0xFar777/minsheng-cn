import { CONTACT_ZH } from "@/content/contact/locales/zh";
import type { Locale } from "@/i18n/config";
import type { ContactPageContent } from "@/types/site-pages";

const CONTACT_BY_LOCALE: Record<Locale, ContactPageContent> = {
  zh: CONTACT_ZH,
};

export function loadContactContent(locale: Locale): ContactPageContent {
  return CONTACT_BY_LOCALE[locale] ?? CONTACT_ZH;
}
