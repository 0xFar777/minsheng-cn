import type { Locale } from "@/i18n/config";

export type OfficialReferenceItem = {
  url: string;
  label: string;
  publisher: string;
};

type OfficialRefDef = {
  url: string;
  publisher: string;
  labels: Record<Locale, string>;
};

export const officialRefUiByLocale: Record<
  Locale,
  {
    productPrefix: string;
    guidePrefix: string;
  }
> = {
  zh: {
    productPrefix: "原厂公开资料与标准参考（仅供核验）：",
    guidePrefix: "官方参考出处：",
  },
};

function brandPageLabels(
  brandName: string,
  model: string,
): Record<Locale, string> {
  return {
    zh: `${brandName} 官方产品页 — ${model}`,
  };
}

function pdfLabels(brandName: string, model: string): Record<Locale, string> {
  return {
    zh: `${brandName} 官方 TDS（PDF）— ${model}`,
  };
}

const OFFICIAL_REFS = {
  // 3M (15 models; APAC regional 3m-55236 omitted as no stable US/global page)
  "3m-467mp": {
    url: "https://www.3m.com/3M/en_US/p/d/b40071696/",
    publisher: "3M",
    labels: brandPageLabels("3M", "467MP"),
  },
  "3m-468mp": {
    url: "https://www.3m.com/3M/en_US/p/d/b40071697/",
    publisher: "3M",
    labels: brandPageLabels("3M", "468MP"),
  },
  "3m-9495le": {
    url: "https://www.3m.com/3M/en_US/p/d/b40060169/",
    publisher: "3M",
    labels: brandPageLabels("3M", "9495LE"),
  },
  "3m-9495mp": {
    url: "https://www.3m.com/3M/en_US/p/d/b00051533/",
    publisher: "3M",
    labels: brandPageLabels("3M", "9495MP"),
  },
  "3m-9471le": {
    url: "https://www.3m.com/3M/en_US/p/d/b40065864/",
    publisher: "3M",
    labels: brandPageLabels("3M", "9471LE"),
  },
  "3m-9472le": {
    url: "https://www.3m.com/3M/en_US/p/d/b40071705/",
    publisher: "3M",
    labels: brandPageLabels("3M", "9472LE"),
  },
  "3m-9448a": {
    url: "https://www.3m.com/3M/en_XW/p/d/v000081919/",
    publisher: "3M",
    labels: brandPageLabels("3M", "9448A"),
  },
  "3m-9080a": {
    url: "https://www.3m.com/3M/en_US/p/d/b5005094008/",
    publisher: "3M",
    labels: brandPageLabels("3M", "9080A"),
  },
  "3m-1600t": {
    url: "https://multimedia.3m.com/mws/media/1749674O/3m-1600t-double-coated-foam-tapes-technical-data-sheet.pdf",
    publisher: "3M",
    labels: pdfLabels("3M", "1600T"),
  },
  "3m-4026": {
    url: "https://www.3m.com/3M/en_US/p/d/b40067233/",
    publisher: "3M",
    labels: brandPageLabels("3M", "4026"),
  },
  "3m-8992": {
    url: "https://www.3m.com/3M/en_US/p/d/b40070623/",
    publisher: "3M",
    labels: brandPageLabels("3M", "8992"),
  },
  "3m-vhb-clear": {
    url: "https://www.3m.com/3M/en_US/p/d/b40072022/",
    publisher: "3M",
    labels: brandPageLabels("3M", "VHB 4910"),
  },
  "3m-vhb-white": {
    url: "https://www.3m.com/3M/en_US/p/d/b40065670/",
    publisher: "3M",
    labels: brandPageLabels("3M", "VHB 4950"),
  },
  "3m-vhb-gray": {
    url: "https://www.3m.com/3M/en_US/p/d/b40072028/",
    publisher: "3M",
    labels: brandPageLabels("3M", "VHB 4941"),
  },
  "3m-vhb-black": {
    url: "https://www.3m.com/3M/en_US/p/d/b40065688/",
    publisher: "3M",
    labels: brandPageLabels("3M", "VHB 5952"),
  },

  // tesa (5 models — HTTP 200 verified)
  "tesa-4965": {
    url: "https://www.tesa.com/en-us/industry/tesa-4965-original.html",
    publisher: "tesa",
    labels: brandPageLabels("tesa", "4965 Original Next Gen"),
  },
  "tesa-4972": {
    url: "https://www.tesa.com/en-us/industry/tesa-4972.html",
    publisher: "tesa",
    labels: brandPageLabels("tesa", "4972"),
  },
  "tesa-8853": {
    url: "https://www.tesa.com/en-us/industry/tesa-8853-2.html",
    publisher: "tesa",
    labels: brandPageLabels("tesa", "8853 PV41"),
  },
  "tesa-8854": {
    url: "https://www.tesa.com/en-us/industry/tesa-8854.html",
    publisher: "tesa",
    labels: brandPageLabels("tesa", "8854"),
  },
  "tesa-4952": {
    url: "https://www.tesa.com/en-us/industry/tesa-4952-2.html",
    publisher: "tesa",
    labels: brandPageLabels("tesa", "4952"),
  },

  // DIC (1 model — HTTP 200 official TDS PDF)
  "dic-8800ch": {
    url: "https://www.dic-global.com/pdf/products/adhesive_tapes/english/8800CH_E.pdf",
    publisher: "DIC",
    labels: pdfLabels("DIC", "DAITAC #8800CH"),
  },

  // International standards & regulatory portals (all HTTP 200 verified)
  "iec-60667": {
    url: "https://webstore.iec.ch/en/publication/63396",
    publisher: "IEC",
    labels: {
      zh: "IEC 60667-1:2020（电工硫化纤维标准）",
    },
  },
  "astm-d710": {
    url: "https://store.astm.org/d0710-19.html",
    publisher: "ASTM",
    labels: {
      zh: "ASTM D710-19（电工硫化纤维规范）",
    },
  },
  "astm-d1056": {
    url: "https://store.astm.org/d1056-20.html",
    publisher: "ASTM",
    labels: {
      zh: "ASTM D1056-20（闭孔橡胶发泡标准）",
    },
  },
  "astm-d395": {
    url: "https://store.astm.org/d0395-18.html",
    publisher: "ASTM",
    labels: {
      zh: "ASTM D395-18（压缩永久变形测试）",
    },
  },
  "ecfr-177": {
    url: "https://www.ecfr.gov/current/title-21/chapter-I/subchapter-B/part-177/subpart-C/section-177.2600",
    publisher: "eCFR / FDA",
    labels: {
      zh: "美国 FDA 21 CFR 177.2600（eCFR 法规）",
    },
  },
  "astm-d1000": {
    url: "https://store.astm.org/d1000-17.html",
    publisher: "ASTM",
    labels: {
      zh: "ASTM D1000-17（电工压敏胶带测试标准）",
    },
  },
  "astm-d149": {
    url: "https://store.astm.org/d0149-20.html",
    publisher: "ASTM",
    labels: {
      zh: "ASTM D149-20（固体绝缘材料击穿电压标准）",
    },
  },
} satisfies Record<string, OfficialRefDef>;

type OfficialRefKey = keyof typeof OFFICIAL_REFS;

const PRODUCT_REF_KEYS: Readonly<Record<string, readonly OfficialRefKey[]>> = {
  // 3M (15)
  "3m-467mp": ["3m-467mp"],
  "3m-468mp": ["3m-468mp"],
  "3m-9495le": ["3m-9495le"],
  "3m-9495mp": ["3m-9495mp"],
  "3m-9471le": ["3m-9471le"],
  "3m-9472le": ["3m-9472le"],
  "3m-9448a": ["3m-9448a"],
  "3m-9080a": ["3m-9080a"],
  "3m-1600t": ["3m-1600t"],
  "3m-4026": ["3m-4026"],
  "3m-8992": ["3m-8992"],
  "3m-vhb-clear": ["3m-vhb-clear"],
  "3m-vhb-white": ["3m-vhb-white"],
  "3m-vhb-gray": ["3m-vhb-gray"],
  "3m-vhb-black": ["3m-vhb-black"],

  // tesa (5)
  "tesa-4965": ["tesa-4965"],
  "tesa-4972": ["tesa-4972"],
  "tesa-8853": ["tesa-8853"],
  "tesa-8854": ["tesa-8854"],
  "tesa-4952": ["tesa-4952"],

  // DIC (1)
  "dic-8800ch": ["dic-8800ch"],

  // Standard-backed substrates (3)
  "fish-paper": ["iec-60667", "astm-d710"],
  "epdm-foam": ["astm-d1056"],
  "silicone-pad": ["ecfr-177", "astm-d395"],
};

const GUIDE_REF_KEYS: Readonly<Record<string, readonly OfficialRefKey[]>> = {
  "3m-467mp-vs-468mp": ["3m-467mp", "3m-468mp", "3m-9495mp"],
  "3m-9495le-vs-tesa-4965": ["3m-9495le", "tesa-4965"],
  "how-to-bond-silicone-rubber": ["ecfr-177", "astm-d395", "3m-468mp"],
  "3m-9448a-vs-9080a": ["3m-9448a", "3m-9080a", "3m-9495le"],
  "3m-vhb-selection-guide": [
    "3m-vhb-clear",
    "3m-vhb-white",
    "3m-vhb-gray",
    "3m-vhb-black",
  ],
  "eva-vs-pe-vs-pu-vs-epdm-foam": ["astm-d1056", "3m-9495le", "tesa-4965"],
  "3m-9471le-vs-9472le": ["3m-9471le", "3m-9472le", "3m-9495le"],
  "high-temp-masking-tapes-guide": ["3m-8992", "astm-d1000", "astm-d149"],
  "foam-double-sided-tapes-comparison": ["3m-1600t", "tesa-4952", "3m-4026"],
  "die-cut-cad-drawing-delivery-guide": ["3m-9448a", "3m-467mp", "iec-60667"],
  "tesa-8853-vs-8854": ["tesa-8853", "tesa-8854", "tesa-4972"],
  "fish-paper-vs-mylar-pet-insulation": ["iec-60667", "astm-d710"],
  "die-cut-masking-dots-powder-coating-pcb-guide": ["3m-8992", "astm-d1000"],
  "3m-tesa-tape-equivalents-cost-down-guide": [
    "3m-9448a",
    "tesa-4965",
    "3m-vhb-white",
    "3m-8992",
  ],
};

function resolveRefs(
  keys: readonly OfficialRefKey[] | undefined,
  locale: Locale,
): readonly OfficialReferenceItem[] {
  if (!keys || keys.length === 0) return [];
  return keys.map((key) => {
    const def = OFFICIAL_REFS[key];
    return {
      url: def.url,
      label: def.labels[locale],
      publisher: def.publisher,
    };
  });
}

export function getProductOfficialReferences(
  productId: string,
  locale: Locale,
): readonly OfficialReferenceItem[] {
  return resolveRefs(PRODUCT_REF_KEYS[productId], locale);
}

export function getGuideOfficialReferences(
  slug: string,
  locale: Locale,
): readonly OfficialReferenceItem[] {
  return resolveRefs(GUIDE_REF_KEYS[slug], locale);
}
