import type { Locale } from "@/i18n/config";
import type { SiteContent } from "@/types/site";

export const site: SiteContent = {
  companyNames: {
    zh: "深圳市闽盛科技有限公司",
  },
  contact: {
    wechat: "ShenZhenMinSheng",
    phones: ["+86-13922856837"],
    email: "boss@minsheng.tech",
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
  icpBeian: "粤ICP备2026208176号",
  gonganBeian: "",
  copyrightYear: 2026,
};

export const trustItemsByLocale: Record<
  Locale,
  readonly [string, string, string]
> = {
  zh: ["15年深圳源头模切厂", "支持免费打样", "支持开具增值税发票"],
};

export function getCompanyName(locale: Locale): string {
  return site.companyNames[locale];
}

export function getCompanyAddress(locale: Locale): string {
  return site.contact.addresses[locale];
}

// 百度地点「深圳市闽盛科技有限公司」（uid a47ce2dcdfe9a51a88db7312），BD-09
const BAIDU_LAT = 22.7513518;
const BAIDU_LNG = 113.8274524;

export function factoryMapUrl(zoom = 20): string {
  const params = new URLSearchParams({
    location: `${BAIDU_LAT},${BAIDU_LNG}`,
    title: site.companyNames.zh,
    content: site.contact.addresses.zh,
    output: "html",
    coord_type: "bd09ll",
    zoom: String(zoom),
    src: "webapp.minsheng",
  });
  return `https://api.map.baidu.com/marker?${params.toString()}`;
}
