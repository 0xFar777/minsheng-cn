import type { Locale } from "@/i18n/config";

export type SiteContact = {
  wechat: string;
  phones: readonly [string, ...string[]];
  email: string;
  addresses: Record<Locale, string>;
};

export type SiteGeo = {
  latitude: number;
  longitude: number;
};

export type SiteContent = {
  companyNames: Record<Locale, string>;
  contact: SiteContact;
  geo: SiteGeo;
  sameAs: readonly string[];
  foundingDate?: string;
  areaServed?: string | readonly string[];
  knowsAbout?: readonly string[];
  icpBeian: string;
  gonganBeian: string;
  copyrightYear: number;
};
