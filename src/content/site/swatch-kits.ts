export const SWATCH_KIT_IDS = [
  "lse-comparison",
  "high-temp-masking",
  "battery-insulation",
  "200mp-transfer",
  "vhb-foam-bonding",
  "substrates-cushioning",
  "led-thermal",
  "custom-mix",
] as const;

export type SwatchKitId = (typeof SWATCH_KIT_IDS)[number];

const SWATCH_KIT_ID_SET = new Set<string>(SWATCH_KIT_IDS);

export function isSwatchKitId(value: string): value is SwatchKitId {
  return SWATCH_KIT_ID_SET.has(value);
}

export type SwatchKit = {
  id: SwatchKitId;
  title: string;
  itemsSummary: string;
  items: readonly string[];
  bestFor: string;
};

const SWATCH_KITS: Record<SwatchKitId, SwatchKit> = {
  "lse-comparison": {
    id: "lse-comparison",
    title: "低表面能与降本替代对比样卡",
    itemsSummary:
      "3M 9495LE · tesa 4965 · 皇冠 DS613（可选附 3M 9448A / 9080A）",
    items: [
      "3M 9495LE（0.17 mm PET 芯 + 300LSE）",
      "tesa 4965（0.205 mm 红膜 PET）",
      "皇冠 DS613（0.16 mm 120°C 耐温 LSE 棉纸）",
      "可选附：3M 9448A / 9080A 棉纸小样",
    ],
    bestFor: "PP/PE 塑壳、喷粉件及双供降本对比剥离实测。",
  },
  "high-temp-masking": {
    id: "high-temp-masking",
    title: "高温喷粉与烤漆遮蔽圆点样卡",
    itemsSummary:
      "绿 PET 遮蔽圆点（含 <12.7 mm 背划易撕）· 3M 8992L · 180°C 无硅美纹纸",
    items: [
      "绿色 PET 高温遮蔽圆点（含 <12.7 mm 背划易撕底纸）",
      "3M 8992L（0.082 mm 暗绿 PET 硅胶带离型膜款）",
      "180°C 无硅油工业皱纹美纹纸小样",
    ],
    bestFor: "喷粉烤漆、阳极氧化、PCB/SMT 过炉遮蔽与撕除无残胶实测。",
  },
  "battery-insulation": {
    id: "battery-insulation",
    title: "锂电与电源绝缘片对比样卡",
    itemsSummary:
      "青稞纸（0.13 / 0.25 / 0.38 mm）· 麦拉片（透明/哑黑/FR-PET）· 3M 9495LE",
    items: [
      "硫化纤维青稞纸（0.13 / 0.25 / 0.38 mm）",
      "麦拉 BOPET 薄膜（透明 / 哑黑 / 阻燃 FR-PET VTM-0）",
      "3M 9495LE（0.17 mm PET 芯 + 300LSE 绝缘复胶）",
    ],
    bestFor: "18650/21700 电池包、开关电源绝缘隔离与 PP 支架粘接评估。",
  },
  "200mp-transfer": {
    id: "200mp-transfer",
    title: "3M 200MP 转移胶与 PET 薄膜样卡",
    itemsSummary: "3M 467MP（2 mil）· 3M 468MP（5 mil）· 3M 9495MP（PET 芯）",
    items: [
      "3M 467MP（0.06 mm / 2 mil 纯 200MP 转移胶）",
      "3M 468MP（0.13 mm / 5 mil 加厚 200MP 转移胶）",
      "3M 9495MP（0.14 mm PET 芯 200MP，7.8 kV）",
    ],
    bestFor: "金属铭牌、拉丝/磨砂铝壳、薄膜开关与高温高绝缘粘接对比。",
  },
  "vhb-foam-bonding": {
    id: "vhb-foam-bonding",
    title: "VHB 结构胶与泡棉双面胶样卡",
    itemsSummary:
      "3M VHB（4910 / 4950 / 4941 / 5952）· 3M 1600T · tesa 4952",
    items: [
      "3M VHB 系列小样（4910 透明 / 4950 白 / 4941 灰 / 5952 黑）",
      "3M 1600T（1.1 mm 闭孔 PE 泡棉双面胶）",
      "tesa 4952（1.15 mm 耐 80°C 户外 PE 泡棉胶）",
    ],
    bestFor: "户外密封、结构承重、软质 PVC 抗增塑剂及轻载饰条对比评估。",
  },
  "substrates-cushioning": {
    id: "substrates-cushioning",
    title: "泡棉、硅胶与 FPC 缓冲样卡",
    itemsSummary:
      "EVA · IXPE · 开孔 PU · EPDM · 处理剂背胶硅胶 · tesa 8853/8854",
    items: [
      "四大泡棉手感小样：EVA / IXPE / 开孔 PU / EPDM",
      "硅胶垫 + 专用处理剂预处理背胶样片",
      "tesa 8853（50 μm）/ 8854（100 μm）260°C 回流焊胶",
    ],
    bestFor: "压缩回弹手感、防尘吸音、硅胶背胶牢度与 FPC 过炉验证。",
  },
  "led-thermal": {
    id: "led-thermal",
    title: "LED 照明与导热绝缘样卡",
    itemsSummary:
      "玻纤导热双面胶（0.25 mm）· 3M VHB 4905/4910 透明 · 麦拉片",
    items: [
      "无硅玻纤增强导热双面胶（0.25 mm，0.8–1.5 W/m·K）",
      "3M VHB 4905（0.5 mm）/ 4910（1.0 mm）透明实心胶",
      "麦拉 BOPET 绝缘隔离小样",
    ],
    bestFor: "LED 灯条铝基板贴合、光学透镜隐形粘接与密闭灯具防起雾验证。",
  },
  "custom-mix": {
    id: "custom-mix",
    title: "自选常备原材测试样卡",
    itemsSummary: "自选 2–4 款常备胶带、泡棉、硅胶垫或绝缘片小样",
    items: [
      "可选 3M / tesa / DIC / 皇冠常备原厂母卷",
      "或 EVA / IXPE / PU / EPDM / 硅胶 / 青稞纸 / 麦拉片",
      "在下方注明想对比的型号或待粘接工况",
    ],
    bestFor: "多材质复合结构，或 CAD 定型前的初期选材验证。",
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

export function getGuideSwatchKitId(slug: string): SwatchKitId {
  return GUIDE_SWATCH_KIT_MAP[slug] ?? "custom-mix";
}

export function getApplicationSwatchKitId(slug: string): SwatchKitId {
  return APPLICATION_SWATCH_KIT_MAP[slug] ?? "custom-mix";
}

export function getSwatchKit(id: SwatchKitId): SwatchKit {
  return SWATCH_KITS[id] ?? SWATCH_KITS["custom-mix"];
}

export function getAllSwatchKits(): SwatchKit[] {
  return SWATCH_KIT_IDS.map((id) => SWATCH_KITS[id]);
}
