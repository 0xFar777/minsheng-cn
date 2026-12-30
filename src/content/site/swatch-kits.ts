type SwatchKitId =
  | "lse-comparison"
  | "high-temp-masking"
  | "battery-insulation"
  | "200mp-transfer"
  | "vhb-foam-bonding"
  | "substrates-cushioning"
  | "led-thermal"
  | "custom-mix";

export type SwatchKit = {
  title: string;
  itemsSummary: string;
};

const SWATCH_KITS: Record<SwatchKitId, SwatchKit> = {
  "lse-comparison": {
    title: "低表面能与降本替代对比样卡",
    itemsSummary:
      "3M 9495LE · tesa 4965 · 皇冠 DS613（可选附 3M 9448A / 9080A）",
  },
  "high-temp-masking": {
    title: "高温喷粉与烤漆遮蔽圆点样卡",
    itemsSummary:
      "绿 PET 遮蔽圆点（含小圆点背划易撕）· 3M 8992L · 180°C 无硅美纹纸",
  },
  "battery-insulation": {
    title: "锂电与电源绝缘片对比样卡",
    itemsSummary:
      "青稞纸（0.13 / 0.25 / 0.38 mm）· 麦拉片（透明/哑黑/FR-PET）· 3M 9495LE",
  },
  "200mp-transfer": {
    title: "3M 200MP 转移胶与 PET 薄膜样卡",
    itemsSummary:
      "3M 467MP（0.058 mm）· 3M 468MP（0.132 mm）· 3M 9495MP（0.145 mm PET 芯）",
  },
  "vhb-foam-bonding": {
    title: "VHB 结构胶与泡棉双面胶样卡",
    itemsSummary:
      "3M VHB（4910 / 4950 / 4941 / 5952）· 3M 1600T · tesa 4952",
  },
  "substrates-cushioning": {
    title: "泡棉、硅胶与 FPC 缓冲样卡",
    itemsSummary:
      "EVA · IXPE · 开孔 PU · EPDM · 处理剂背胶硅胶 · tesa 8853/8854",
  },
  "led-thermal": {
    title: "LED 照明与导热绝缘样卡",
    itemsSummary:
      "玻纤导热双面胶（0.25 mm）· 3M VHB 4905/4910 透明 · 麦拉片",
  },
  "custom-mix": {
    title: "自选常备原材测试样卡",
    itemsSummary: "按工况自选 2–4 款常备胶带、泡棉、硅胶垫或绝缘片小样",
  },
};

const GUIDE_SWATCH_KIT_MAP: Record<string, SwatchKitId> = {
  "3m-467mp-vs-468mp": "200mp-transfer",
  "3m-9495le-vs-tesa-4965": "lse-comparison",
  "how-to-bond-silicone-rubber": "substrates-cushioning",
  "3m-9448a-vs-9080a": "lse-comparison",
  "3m-vhb-selection-guide": "vhb-foam-bonding",
  "eva-vs-pe-vs-pu-vs-epdm-foam": "substrates-cushioning",
  "3m-9471le-vs-9472le": "lse-comparison",
  "high-temp-masking-tapes-guide": "high-temp-masking",
  "foam-double-sided-tapes-comparison": "vhb-foam-bonding",
  "die-cut-cad-drawing-delivery-guide": "custom-mix",
  "tesa-8853-vs-8854": "substrates-cushioning",
  "fish-paper-vs-mylar-pet-insulation": "battery-insulation",
  "die-cut-masking-dots-powder-coating-pcb-guide": "high-temp-masking",
  "3m-tesa-tape-equivalents-cost-down-guide": "lse-comparison",
};

const APPLICATION_SWATCH_KIT_MAP: Record<string, SwatchKitId> = {
  "battery-pack-insulation": "battery-insulation",
  "electronics-cushioning-fpc": "substrates-cushioning",
  "automotive-outdoor-sealing": "vhb-foam-bonding",
  "led-thermal-management": "led-thermal",
  "nameplate-bonding-coating-masking": "high-temp-masking",
};

export function getSwatchKitForGuide(slug: string): SwatchKit {
  const id = GUIDE_SWATCH_KIT_MAP[slug] ?? "custom-mix";
  return SWATCH_KITS[id];
}

export function getSwatchKitForApplication(slug: string): SwatchKit {
  const id = APPLICATION_SWATCH_KIT_MAP[slug] ?? "custom-mix";
  return SWATCH_KITS[id];
}
