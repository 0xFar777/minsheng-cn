import type { Locale } from "@/i18n/config";
import type { SiteContent } from "@/types/site";

export const site: SiteContent = {
  companyNames: {
    zh: "深圳市闽盛科技有限公司",
  },
  contact: {
    wechat: "ShenZhenMinSheng",
    phones: ["+86-13922856837", "+852-44908846"],
    email: "boss@minsheng.tech",
    whatsapp: "+852-44908846",
    addresses: {
      zh: "深圳市宝安区沙井街道壆岗社区岗头路45号B1、B2栋B3、B5（中亚硅谷海岸A区-B馆片区）",
    },
  },
  // 工厂 WGS-84 坐标（已由原 GCJ-02 坐标换算）
  geo: {
    latitude: 22.7486042,
    longitude: 113.8158442,
  },
  // 外部权威档案链接（如 1688、百度商家档案等）；填写有效 https:// 地址后将自动写入 Organization JSON-LD 的 sameAs
  sameAs: [],
  copyrightYear: 2026,
};

export const trustItemsByLocale: Record<
  Locale,
  readonly [string, string, string]
> = {
  zh: ["15年源头模切厂", "样品免费", "支持出口报关与原产地证"],
};

export function getCompanyName(locale: Locale): string {
  return site.companyNames[locale];
}

export function getCompanyAddress(locale: Locale): string {
  return site.contact.addresses[locale];
}

export function factoryMapUrl(zoom = 18): string {
  return `https://www.openstreetmap.org/?mlat=${site.geo.latitude}&mlon=${site.geo.longitude}#map=${zoom}/${site.geo.latitude}/${site.geo.longitude}`;
}
