import zh from "../../public/locales/zh/common.json";
import type { Locale } from "@/i18n/config";

export type Messages = typeof zh;

const catalogs: Record<Locale, Messages> = {
  zh,
};

export function messagesFor(locale: Locale): Messages {
  return catalogs[locale];
}
