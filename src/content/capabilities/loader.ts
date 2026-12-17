import { CAPABILITIES_EN } from "@/content/capabilities/locales/en";
import { CAPABILITIES_TH } from "@/content/capabilities/locales/th";
import { CAPABILITIES_VI } from "@/content/capabilities/locales/vi";
import { CAPABILITIES_ZH } from "@/content/capabilities/locales/zh";
import { CAPABILITIES_ZH_TW } from "@/content/capabilities/locales/zh-tw";
import type { Locale } from "@/i18n/config";
import type { CapabilitiesPageContent } from "@/types/site-pages";

const CAPABILITIES_BY_LOCALE: Record<Locale, CapabilitiesPageContent> = {
  en: CAPABILITIES_EN,
  zh: CAPABILITIES_ZH,
  "zh-tw": CAPABILITIES_ZH_TW,
  vi: CAPABILITIES_VI,
  th: CAPABILITIES_TH,
};

const PROCESS_MEDIA_BY_ID: Record<
  string,
  { video: string; poster: string; duration: string; uploadDate: string }
> = {
  "line-01": {
    video: "/media/manufacturing/videos/line-01.mp4",
    poster: "/media/manufacturing/videos/line-01-poster.jpg",
    duration: "PT18S",
    uploadDate: "2026-12-16",
  },
  "line-02": {
    video: "/media/manufacturing/videos/line-02.mp4",
    poster: "/media/manufacturing/videos/line-02-poster.jpg",
    duration: "PT21S",
    uploadDate: "2026-12-16",
  },
  "line-03": {
    video: "/media/manufacturing/videos/line-03.mp4",
    poster: "/media/manufacturing/videos/line-03-poster.jpg",
    duration: "PT17S",
    uploadDate: "2026-12-16",
  },
  "line-04": {
    video: "/media/manufacturing/videos/line-04.mp4",
    poster: "/media/manufacturing/videos/line-04-poster.jpg",
    duration: "PT20S",
    uploadDate: "2026-12-16",
  },
};

export function loadCapabilitiesContent(
  locale: Locale,
): CapabilitiesPageContent {
  const base = CAPABILITIES_BY_LOCALE[locale] ?? CAPABILITIES_EN;
  return {
    ...base,
    processes: base.processes.map((proc) => {
      const media = PROCESS_MEDIA_BY_ID[proc.id];
      return media ? { ...media, ...proc } : proc;
    }),
  };
}
