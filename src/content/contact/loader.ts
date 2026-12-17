import { CONTACT_EN } from "@/content/contact/locales/en";
import { CONTACT_TH } from "@/content/contact/locales/th";
import { CONTACT_VI } from "@/content/contact/locales/vi";
import { CONTACT_ZH } from "@/content/contact/locales/zh";
import { CONTACT_ZH_TW } from "@/content/contact/locales/zh-tw";
import type { Locale } from "@/i18n/config";
import type { ContactPageContent } from "@/types/site-pages";

const CONTACT_BY_LOCALE: Record<Locale, ContactPageContent> = {
  en: CONTACT_EN,
  zh: CONTACT_ZH,
  "zh-tw": CONTACT_ZH_TW,
  vi: CONTACT_VI,
  th: CONTACT_TH,
};

export function loadContactContent(locale: Locale): ContactPageContent {
  return CONTACT_BY_LOCALE[locale] ?? CONTACT_EN;
}
