import zh from "../../public/locales/zh/common.json";
import type { Locale } from "@/i18n/config";

export type Messages = typeof zh;

export type HomeMessages = Pick<
  Messages,
  | "site"
  | "nav"
  | "footer"
  | "language"
  | "hero"
  | "productsSection"
  | "workshop"
  | "contact"
>;

export type I18nMessages = Messages | HomeMessages;

const catalogs: Record<Locale, Messages> = {
  zh,
};

export function messagesFor(locale: Locale): Messages {
  return catalogs[locale];
}
