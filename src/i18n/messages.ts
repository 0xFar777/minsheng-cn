import en from "../../public/locales/en/common.json";
import th from "../../public/locales/th/common.json";
import vi from "../../public/locales/vi/common.json";
import zh from "../../public/locales/zh/common.json";
import zhTw from "../../public/locales/zh-tw/common.json";
import type { Locale } from "@/i18n/config";

export type Messages = typeof zh;

const catalogs: Record<Locale, Messages> = {
  en,
  vi,
  th,
  zh,
  "zh-tw": zhTw,
};

export function messagesFor(locale: Locale): Messages {
  return catalogs[locale];
}
