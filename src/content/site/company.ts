import type { Locale } from "@/i18n/config";
import type { SiteContent } from "@/types/site";

const EN_COMPANY_NAME = "Shenzhen Minsheng Technology Co., Ltd.";
const EN_FACTORY_ADDRESS =
  "Units B3 & B5, Buildings B1 & B2, No. 45 Gangtou Road (Zone A - Hall B, Zhongya Silicon Valley Coast), Bogang Community, Shajing Subdistrict, Bao'an District, Shenzhen, Guangdong, China";

export const site: SiteContent = {
  companyNames: {
    zh: "深圳市闽盛科技有限公司",
    "zh-tw": "深圳市閩盛科技有限公司",
    en: EN_COMPANY_NAME,
    vi: EN_COMPANY_NAME,
    th: EN_COMPANY_NAME,
  },
  contact: {
    wechat: "ShenZhenMinSheng",
    phones: ["+86-13922856837", "+852-44908846"],
    email: "boss@minsheng.tech",
    whatsapp: "+852-44908846",
    addresses: {
      zh: "深圳市宝安区沙井街道壆岗社区岗头路45号B1、B2栋B3、B5（中亚硅谷海岸A区-B馆片区）",
      "zh-tw":
        "深圳市寶安區沙井街道壆崗社區崗頭路45號B1、B2棟B3、B5（中亞矽谷海岸A區-B館片區）",
      en: EN_FACTORY_ADDRESS,
      vi: EN_FACTORY_ADDRESS,
      th: EN_FACTORY_ADDRESS,
    },
  },
  // 工厂 WGS-84 坐标（已由原 GCJ-02 坐标换算）
  geo: {
    latitude: 22.7486042,
    longitude: 113.8158442,
  },
  // 外部权威档案链接（如 LinkedIn、Alibaba、1688、Google Business Profile）；填写有效 https:// 地址后将自动写入 Organization JSON-LD 的 sameAs
  sameAs: [],
  copyrightYear: 2026,
};

export const trustItemsByLocale: Record<
  Locale,
  readonly [string, string, string]
> = {
  zh: ["15年源头模切厂", "样品免费", "支持出口报关与原产地证"],
  "zh-tw": ["15年源頭模切廠", "樣品免費", "支援出口報關與原產地證明"],
  en: ["15-year die-cut factory", "Free samples", "Export customs & Form E"],
  vi: ["Xưởng bế 15 năm", "Mẫu miễn phí", "Hỗ trợ xuất khẩu & C/O Form E"],
  th: ["โรงงานไดคัท 15 ปี", "ตัวอย่างฟรี", "รองรับส่งออกและเอกสาร Form E"],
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
