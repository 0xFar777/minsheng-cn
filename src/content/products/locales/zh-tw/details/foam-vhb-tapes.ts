import type { MultiColumnTable, ProductDetail } from "@/types/product";

const COMPARE_VHB_CLEAR: MultiColumnTable = {
  caption: "3M VHB 透明系列型號與厚度對照（4905 vs 4910 · 實心透明丙烯酸）",
  source: "3M VHB Specialty Master TDS（2020）& 4910 US TDS（Oct 2025 2366536O）",
  columns: ["型號", "總厚度", "90° SUS 剝離 / 正拉 / 動剪", "離型層", "耐溫 / 認證", "適用裝配間隙與定位"],
  rows: [
    {
      cells: [
        "3M VHB 4905",
        "0.5 mm (20 mil)",
        "21 N/cm / 690 kPa / 480 kPa",
        "0.13 mm 紅 PE 膜（白字）",
        "短 149°C / 長 93°C · UL 746C",
        "超窄間隙透明面板、小型光學件與手機/工控蓋板",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4910（主力推薦）",
        "1.0 mm (40 mil)",
        "26 N/cm / 690 kPa / 480 kPa",
        "0.13 mm 紅 PE 膜（白字）",
        "短 149°C / 長 93°C · UL 746C",
        "通用玻璃帷幕、PMMA 展示架與燈箱隱形承重主力",
      ],
    },
  ],
};

const COMPARE_VHB_WHITE: MultiColumnTable = {
  caption: "3M VHB 白色硬質系列型號與厚度對照（4920 / 4930 / 4950 · 800 kg/m³）",
  source: "3M VHB Specialty Master TDS（2020）& 4930/4950 TDS（2024）",
  columns: ["型號", "總厚度", "90° SUS 剝離 / 正拉 / 動剪", "離型層", "耐溫 / 認證", "適用裝配間隙與定位"],
  rows: [
    {
      cells: [
        "3M VHB 4920",
        "0.4 mm (15 mil)",
        "26 N/cm / 1,100 kPa / —",
        "0.08 mm 白 DK 紙",
        "短 149°C / 長 93°C · UL 746C",
        "極薄緊湊間隙金屬銘板、精密零件低 profile 黏接",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4930（薄款高強）",
        "0.6 mm (25 mil)",
        "35 N/cm / 1,100 kPa / 690 kPa",
        "DK 紙 / F 紅膜",
        "短 149°C / 長 93°C · NASA 低釋氣",
        "窄縫顯示邊框與光學儀表剛性首選（非 0.4 mm）",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4950（通用旗艦）",
        "1.1 mm (45 mil)",
        "44 N/cm / 970 kPa / 550 kPa",
        "0.08 mm 白 DK 紙",
        "短 149°C / 長 93°C · WVTR 14",
        "金屬加強筋/戶外標牌替代鉚焊與防水密封旗艦",
      ],
    },
  ],
};

const COMPARE_VHB_GRAY: MultiColumnTable = {
  caption: "3M VHB 灰色服貼抗增塑劑系列厚度對照（4926 / 4936 / 4941 / 4956 · 720 kg/m³）",
  source: "3M 4941 家族 US TDS（Sep 2024 2366460O & 4941F Oct 2022）",
  columns: ["型號", "總厚度", "90° SUS 剝離 / 正拉 / 動剪", "離型層", "耐溫 / 認證", "適用裝配間隙與定位"],
  rows: [
    {
      cells: [
        "3M VHB 4926",
        "0.4 mm (15 mil)",
        "25 N/cm / 660 kPa / 480 kPa",
        "DK 紙 / F 紅膜",
        "短 149°C / 長 93°C · 施工 ≥15°C",
        "薄型軟質 PVC 飾條與低間隙型材共擠背膠",
      ],
    },
    {
      cells: [
        "3M VHB 4936",
        "0.6 mm (25 mil)",
        "30 N/cm / 620 kPa / 480 kPa",
        "DK 紙 / F 紅膜",
        "短 149°C / 長 93°C · 施工 ≥15°C",
        "中薄間隙鋁型材/烤漆面/軟 PVC 彈性襯條固定",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 4941（主力旗艦）",
        "1.1 mm (45 mil)",
        "39 N/cm / 590 kPa / 480 kPa",
        "DK 紙 / 4941F 紅膜",
        "UL 746C/879 · EN 45545 · GREENGUARD",
        "門窗/軌道交通/軟質 PVC 抗增塑劑遷移除膠隱患",
      ],
    },
    {
      cells: [
        "3M VHB 4956",
        "1.6 mm (62 mil)",
        "39 N/cm / 585 kPa / 480 kPa",
        "DK 紙 / F 紅膜",
        "短 149°C / 長 93°C · 施工 ≥15°C",
        "大公差凹凸型材與深槽軟質 PVC 密封填縫",
      ],
    },
  ],
};

const COMPARE_VHB_BLACK: MultiColumnTable = {
  caption: "3M VHB 黑色極服貼粉體塗裝系列厚度對照（5915 / 5925 / 5952 / 5962 · 590 kg/m³）",
  source: "3M 5952 家族 US TDS（Sep 2024 2366487O / Oct 2022 2369604O）",
  columns: ["型號", "總厚度", "90° SUS 剝離 / 正拉 / 動剪", "離型層", "耐溫 / 認證", "適用裝配間隙與定位"],
  rows: [
    {
      cells: [
        "3M VHB 5915",
        "0.4 mm (16 mil)",
        "25 N/cm / 620 kPa / 620 kPa",
        "紅 PE 膜 / 5915P 紙襯",
        "短 149°C / 長 93°C · 施工 ≥10°C",
        "緊湊型噴粉金屬蓋板、手機/鏡頭裝飾黑框",
      ],
    },
    {
      cells: [
        "3M VHB 5925",
        "0.6 mm (25 mil)",
        "30 N/cm / 620 kPa / 620 kPa",
        "紅 PE 膜 / 5925P 紙襯",
        "短 149°C / 長 93°C · 施工 ≥10°C",
        "中薄間隙粉體烤漆銘板、中控黑框與中低表面能塑膠",
      ],
    },
    {
      highlight: true,
      cells: [
        "3M VHB 5952（主力旗艦）",
        "1.1 mm (45 mil)",
        "39 N/cm / 480 kPa / 550 kPa",
        "紅 PE 膜 / 5952P 白 PCK 紙",
        "UL 746C/879 · EN 45545 · 長期 93°C",
        "粉體塗裝外殼、車用雷達支架與黑縫結構標準主力",
      ],
    },
    {
      cells: [
        "3M VHB 5962",
        "1.6 mm (62 mil)",
        "39 N/cm / 480 kPa / 550 kPa",
        "紅 PE 膜 / 5962P 紙襯",
        "短 149°C / 長 93°C · 施工 ≥10°C",
        "粗糙砂紋粉體烤漆、異形鈑金焊縫與大公差填縫",
      ],
    },
  ],
};

const buildFoamTapesCompareTable = (currentId: string): MultiColumnTable => ({
  caption: "三款成品泡棉雙面膠帶橫向對照",
  source: "tesa 4952 / 3M 1600T / 3M 4026 TDS",
  columns: ["型號", "泡棉芯類型", "總厚度", "短期 / 長期耐溫", "適用環境", "核心定位"],
  rows: [
    {
      productId: "tesa-4952",
      highlight: currentId === "tesa-4952",
      cells: [
        currentId === "tesa-4952" ? "tesa 4952（目前）" : "tesa 4952",
        "閉孔 PE 泡棉（白）",
        "1.15 mm",
        "80°C / 80°C",
        "全戶外耐水/UV",
        "LGA 鏡面安裝、戶外建築飾條",
      ],
    },
    {
      productId: "3m-1600t",
      highlight: currentId === "3m-1600t",
      cells: [
        currentId === "3m-1600t" ? "3M 1600T（目前）" : "3M 1600T",
        "閉孔 PE 泡棉（白/灰）",
        "1.1 mm / 0.8 mm",
        "82°C / 70°C",
        "室內外通用",
        "高性價比掛鉤、銘板與減震填充",
      ],
    },
    {
      productId: "3m-4026",
      highlight: currentId === "3m-4026",
      cells: [
        currentId === "3m-4026" ? "3M 4026（目前）" : "3M 4026",
        "開孔 PU 泡棉（本白）",
        "1.6 mm",
        "193°C / 104°C",
        "限室內或遮蔽環境",
        "高溫高剪切重荷垂直掛裝",
      ],
    },
  ],
});

const VHB_PROCESS_NOTES = [
  {
    title: "標準表面清潔與滾壓（3M VHB Design Guide）",
    body: "50:50（或 70:30）異丙醇/水擦拭除油；貼合後須施加 ≥15 psi（100 kPa）壓力滾壓確保充分潤濕。",
  },
  {
    title: "室溫停放強度成長曲線",
    body: "20 分鐘達 ~50% → 1 小時 ~74%（若 ≥66°C 烘烤 1 小時可達 ~100%）→ 24 小時 ~90% → 72 小時 100%。",
  },
  {
    title: "靜載經驗值與熱膨脹位移吸收",
    body: "靜態承載參考約 57 cm²/kg（4 in²/lb）；動態參考 85 kPa；剪切方向可吸收高達膠帶厚度 3 倍的熱脹冷縮位移。",
  },
] as const;

export const FOAM_VHB_TAPES_DETAILS_ZH_TW: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #11 tesa 4952
  // -------------------------------------------------------------------------
  "tesa-4952": {
    officialName: "tesa® 4952 — 1150 µm / 45.3 mils double sided PE foam tape",
    title: "tesa 4952 1.15 mm 白色閉孔 PE 泡棉雙面膠帶",
    lead: "德莎戶外級鏡面與飾條固定主力閉孔 PE 泡棉雙面膠，通過 LGA 家具鏡安裝與 ISO 10993 皮膚接觸認證，對金屬、玻璃、ABS、PC 貼合即達泡棉內聚撕裂強度。",
    badges: ["1.15 mm 閉孔 PE 泡棉", "長/短期均 80°C", "LGA 鏡面安裝認證", "戶外耐水耐 UV"],
    quickSpecs: [
      { label: "結構與厚度", value: "1.15 mm（1150 μm）白色閉孔 PE 泡棉", sub: "增黏抗剪切改性丙烯酸膠黏劑" },
      { label: "離型紙", value: "棕色格拉辛紙（70 μm / 80 g/m²）" },
      { label: "耐溫性能", value: "短期 80°C / 長期 80°C", sub: "高於 3M 1600T 的 70°C 長期耐溫" },
      { label: "14 天剝離（N/cm）", value: "SUS / Al / ABS / PC / PVC 均 8.0", sub: "金屬與硬塑基材均達泡棉內聚撕裂" },
      { label: "力學與耐候", value: "拉伸 10 N/cm · 伸長 200% · 耐濕 Very Good", sub: "靜剪 23°C & 40°C Good · 耐 UV Good" },
      { label: "權威認證", value: "LGA 家具鏡安裝認證 · ISO 10993-5/-10 皮膚接觸" },
    ],
    comparisonTable: buildFoamTapesCompareTable("tesa-4952"),
    highlightsHeading: "為什麼衛浴鏡、建築飾條與戶外銘板選用 tesa 4952",
    highlights: [
      {
        title: "通過德國 LGA 家具鏡安裝認證，高濕衛浴穩固承重",
        body: "耐濕評級 Very Good，對玻璃、不鏽鋼、鋁材與硬質塑膠均在初始及 14 天測試中直接拉至泡棉內聚撕裂。",
      },
      {
        title: "1.15 mm 柔順閉孔 PE 芯，補償不同材質熱脹冷縮",
        body: "200% 高斷裂伸長率緩衝金屬/玻璃/塑膠之間的公差與震動，長期耐溫 80°C 覆蓋多數戶外飾條工況。",
      },
      {
        title: "兼備 ISO 10993 皮膚接觸安全認證，拓展穿戴與家具場景",
        body: "70 μm 棕色格拉辛離型紙適合模切加工異形墊片、安裝長條及帶易撕拉耳單片。",
      },
    ],
    pitfallsHeading: "tesa 4952 選型避坑與對照",
    pitfalls: [
      {
        tag: "4952 vs 3M 1600T",
        question: "tesa 4952 和 3M 1600T 都是 1.1 mm 級白 PE 泡棉膠，怎麼選？",
        answer:
          "4952 長期耐溫 80°C（高於 1600T 的 70°C）且帶有 LGA 鏡面與 ISO 10993 認證，適合出口衛浴鏡與德系稽核專案；1600T 性價比更高且有 0.8 mm 薄款和灰色 1600TG 可選。",
        keyPoint: "鏡面認證/80°C 選 tesa 4952；通用降本/0.8 mm 或灰色選 3M 1600T",
        relatedProductId: "3m-1600t",
        relatedProductLabel: "對比 3M 1600T",
      },
      {
        tag: "重載與 PE 表面限制",
        question: "tesa 4952 能用於 >80°C 結構重載或黏未處理 PE 塑殼嗎？",
        answer:
          "不能。4952 耐溫上限為 80°C 且實測對 PE 僅 2.7–2.8 N/cm。戶外結構重載或 >80°C 請升級 3M VHB 白色 4950 或黑色 5952。",
        keyPoint: "結構重載/>80°C → 升級 3M VHB 白色 / 黑色系列",
        relatedProductId: "3m-vhb-white",
        relatedProductLabel: "查看 3M VHB 白色系列（4950）",
      },
    ],
    dieCutForms: ["鏡面安裝條材", "異形緩衝密封墊片", "精密分條捲裝", "帶易撕拉耳單片模切"],
    siblingIds: ["3m-1600t", "3m-4026"],
  },

  // -------------------------------------------------------------------------
  // #30 3M 1600T
  // -------------------------------------------------------------------------
  "3m-1600t": {
    officialName: "3M™ Double Coated Polyethylene Foam Tape 1600T / 1600TG（灰）/ 1600T-08",
    title: "3M 1600T 閉孔 PE 泡棉雙面膠帶（白 1600T / 灰 1600TG）",
    lead: "工廠走量最廣的室內外通用閉孔 PE 泡棉雙面膠，標稱 1.1 mm（另有薄款 0.8 mm 1600T-08），閉孔防水減震、高性價比因應銘板、掛鉤、家具裝飾條與家電防震黏貼。",
    badges: ["1.1 mm / 0.8 mm 閉孔 PE", "白 1600T / 灰 1600TG", "短期 82°C / 長期 70°C", "RoHS / 無刻意添加 PFAS"],
    quickSpecs: [
      { label: "標稱厚度與顏色", value: "1.1 mm（白 1600T / 灰 1600TG）", sub: "薄款 1600T-08 為 0.8 mm（白）" },
      { label: "泡棉芯與密度", value: "閉孔 PE 泡棉 · 112 kg/m³", sub: "亞太修訂版 1600T-10 為 128 kg/m³" },
      { label: "離型紙", value: "0.07 mm 白色格拉辛紙", sub: "淺藍印字 3M PE FOAM（08 款綠字）" },
      { label: "短期 / 長期耐溫", value: "短期 82°C / 長期 70°C", sub: "最低施工 10°C（理想 21–38°C）" },
      { label: "剝離與拉剪", value: "90° SUS 4–5 kg/in · 正拉 32 kg/in²", sub: "動剪 30 kg/in² · 建議靜載 ≤2 kg/in²" },
      { label: "合規與保存期限", value: "EU RoHS 2 · 無刻意添加 PFAS · 保存期限 12 個月" },
    ],
    comparisonTable: buildFoamTapesCompareTable("3m-1600t"),
    highlightsHeading: "為什麼銘板、掛鉤與家電裝飾條大量選用 3M 1600T",
    highlights: [
      {
        title: "閉孔防水 PE 泡棉芯，兼顧填縫減震與成本優勢",
        body: "相比全丙烯酸 VHB 價格大幅降低，同時具備閉孔防潮特性，對不平整表面提供柔順補償與減震緩衝。",
      },
      {
        title: "白 / 灰雙色 + 1.1 / 0.8 mm 雙厚常備",
        body: "淺色家電面板配白色 1600T，深色機身縫隙配灰色 1600TG，緊湊間隙切 0.8 mm 1600T-08。",
      },
      {
        title: "寬幅 1200 mm 母捲，彈性分切沖型",
        body: "從 5 mm 細條捲裝到異形圓點/方片整版排廢均可快速交付，支援單雙面加貼易撕手。",
      },
    ],
    pitfallsHeading: "3M 1600T 選型避坑與對照",
    pitfalls: [
      {
        tag: "1600T vs VHB",
        question: "1600T 可以用來替代螺絲做戶外重型金屬結構固定嗎？",
        answer:
          "不可以！1600T 是 PE 泡棉芯，長期耐溫限 70°C 且 70°C 靜剪僅 200 g（原廠建議靜載 ≤2 kg/in²），適合輕中載飾條、掛鉤與銘板。戶外結構承重、>80°C 或粉體塗裝件請升級 3M VHB 白色 4950 或黑色 5952。",
        keyPoint: "重型結構承重/>80°C → 升級 3M VHB 白色 / 黑色系列",
        relatedProductId: "3m-vhb-white",
        relatedProductLabel: "查看 3M VHB 白色系列（4950）",
      },
      {
        tag: "12 個月保存期限",
        question: "1600T 倉儲保存期限是 24 個月嗎？",
        answer:
          "不是。3M 原廠 TDS 明確標註 1600T 保存期限為收貨起 12 個月（短於 VHB 的 24 個月），建議依需求備庫並先進先出。",
        keyPoint: "1600T 原廠保存期限為 12 個月，須先進先出管理",
      },
    ],
    dieCutForms: ["異形墊片/圓點/方片沖型", "任意寬幅捲裝分切", "整版半斷排廢", "帶易撕手單片"],
    siblingIds: ["tesa-4952", "3m-4026"],
  },

  // -------------------------------------------------------------------------
  // #31 3M 4026
  // -------------------------------------------------------------------------
  "3m-4026": {
    officialName: "3M™ Double Coated Urethane Foam Tape 4026",
    title: "3M 4026 1.6 mm 高溫高剪切開孔聚氨酯泡棉雙面膠",
    lead: "搭載 3M 100 號高溫高剪切丙烯酸膠，短期耐 193°C / 長期 104°C，23°C 靜剪 2,000 g、93°C 高溫靜剪仍達 750 g，專為室內熱環境垂直掛裝與金屬標牌打造。",
    badges: ["1.6 mm 開孔 PU 泡棉", "短期 193°C / 長期 104°C", "93°C 靜剪 750 g", "限室內或遮蔽環境"],
    quickSpecs: [
      { label: "結構與厚度", value: "1.6 mm（1/16 in）開孔 PU 泡棉", sub: "密度 290 kg/m³ · 3M 100 號高溫丙烯酸膠" },
      { label: "離型紙", value: "0.08 mm 綠格子印字 DK 牛皮紙" },
      { label: "短期 / 長期耐溫", value: "短期 193°C / 長期 104°C", sub: "低溫彎折 -30°C 無開裂；施工 ≥10°C" },
      { label: "高剪切性能", value: "23°C 2,000 g · 66°C 1,000 g · 93°C 750 g", sub: "0.5 in² 100 h 靜剪；T 型正拉 275 kPa" },
      { label: "電學與導熱", value: "介電 8–12 V/μm · 導熱 0.062 W/m·K" },
      { label: "環境紅線", value: "開孔結構不防水 · 嚴禁戶外直曬淋雨", sub: "日曬自然微泛黃但不降機械黏力" },
    ],
    comparisonTable: buildFoamTapesCompareTable("3m-4026"),
    highlightsHeading: "為什麼室內高溫垂直掛裝與金屬銘板首選 3M 4026",
    highlights: [
      {
        title: "短期 193°C / 長期 104°C，超越普通 PE 泡棉膠",
        body: "PE 泡棉膠（1600T/4952）耐溫止步 70–82°C，而 4026 憑藉 3M 100 號膠輕鬆因應近 200°C 短期熱源與 104°C 長期運行。",
      },
      {
        title: "23°C 靜剪 2,000 g / 93°C 750 g，垂直掛裝不下滑",
        body: "290 kg/m³ 高密開孔聚氨酯芯剛性十足，適合室內金屬標牌、吸音板、配電線夾與壁掛器具重荷固定。",
      },
      {
        title: "綠格子 DK 高密離型紙，模切排廢平整好撕",
        body: "支援標準方塊/長條分切及雙面延伸易撕離型紙單片掛裝貼，滿足終端免釘快裝需求。",
      },
    ],
    pitfallsHeading: "3M 4026 選型避坑與對照",
    pitfalls: [
      {
        tag: "防水密封誤區",
        question: "4026 看起來厚實，可以用來做戶外燈具或機櫃防水密封嗎？",
        answer:
          "絕對不行！4026 是開孔泡棉，遇水會吸水滲透。戶外防水密封與承重請直接換閉孔 3M VHB 白色 4950（水氣透過率低至 14 g/m²·24h）或黑色 5952。",
        keyPoint: "戶外防水承重 → 切換閉孔 3M VHB 白色 / 黑色系列",
        relatedProductId: "3m-vhb-white",
        relatedProductLabel: "查看 3M VHB 白色系列（4950）",
      },
    ],
    dieCutForms: ["標準方塊/長條模切", "帶延伸離型紙單片掛裝貼", "異形高溫減震墊沖型"],
    siblingIds: ["tesa-4952", "3m-1600t"],
  },

  // -------------------------------------------------------------------------
  // #32 3M VHB 透明系列（4905 / 4910）
  // -------------------------------------------------------------------------
  "3m-vhb-clear": {
    officialName: "3M™ VHB™ Clear Series — 4905（0.5 mm）/ 4910（1.0 mm）實心透明丙烯酸結構膠帶",
    title: "3M VHB 透明系列（4905 / 4910 · 0.5 / 1.0 mm 實心隱形結構雙面膠）",
    lead: "全透明無氣泡實心丙烯酸結構膠帶家族，覆蓋 0.5 mm（4905）與 1.0 mm（4910）雙厚規格，長期耐 93°C、短期 149°C、UL 746C 認證，專為玻璃、透明壓克力（PMMA）、PC 燈箱與高階透明結構件隱形永久黏接打造。",
    badges: ["4905 (0.5 mm) / 4910 (1.0 mm)", "960 kg/m³ 無氣泡高透", "正拉 690 kPa / 動剪 480 kPa", "UL 746C / 耐 UV"],
    quickSpecs: [
      { label: "常備厚度與型號", value: "0.5 mm（4905） / 1.0 mm（4910）±10%", sub: "0.5 mm 適超窄邊框，1.0 mm 為通用承重主力" },
      { label: "芯層與密度", value: "實心透明丙烯酸（無泡孔）", sub: "密度 960 kg/m³ · 光學級高透明" },
      { label: "離型膜", value: "0.13 mm（5 mil）紅色印字 PE 膜", sub: "紅膜白字印刷 3M VHB；模切可複防塵隔紙" },
      { label: "耐溫與施工溫", value: "短期 149°C / 長期 93°C · 施工 ≥10°C", sub: "耐戶外紫外線曝曬不黃變粉化" },
      { label: "72h 力學性能", value: "正拉 690 kPa · 動剪 480 kPa · 剝離 21 / 26 N/cm", sub: "4905 剝離 21 N/cm · 4910 剝離 26 N/cm · 靜剪 1,000 g" },
      { label: "電學與認證", value: "介電 25 V/μm · 導熱 0.16 W/m·K · UL 746C", sub: "捲長 32.9 m · 保存期限 24 個月" },
    ],
    comparisonTable: COMPARE_VHB_CLEAR,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading: "為什麼玻璃帷幕、透明壓克力與導光結構選 VHB 透明系列（4905 / 4910）",
    highlights: [
      {
        title: "960 kg/m³ 實心透明丙烯酸，徹底隱形無氣泡發白",
        body: "沒有傳統泡棉芯的白色縫線，黏接透明玻璃、壓克力展示架與導光板時視覺完全通透，並具備戶外耐 UV 抗黃變能力。",
      },
      {
        title: "0.5 mm（4905）與 1.0 mm（4910）雙厚可選，覆蓋極窄與標準縫隙",
        body: "緊湊觸控玻璃與超薄燈具邊框選 0.5 mm 4905，標準玻璃帷幕與 PMMA 結構支撐選 1.0 mm 4910，同享 690 kPa 正拉與 UL 746C 認證。",
      },
      {
        title: "25 V/μm 高介電強度，兼顧透明結構絕緣密封",
        body: "可模切精密透明口字膠框與異形片，出貨配防塵 PET 隔紙保護光學膠面，杜絕奈米膠高溫潛變掉落風險。",
      },
    ],
    pitfallsHeading: "3M VHB 透明系列選型避坑與對照",
    pitfalls: [
      {
        tag: "VHB 透明 vs 奈米膠",
        question: "透明的 VHB 4905/4910 和普通透明奈米膠有什麼區別？",
        answer:
          "VHB 透明系列是工業級永久結構膠（長期 93°C、戶外耐 UV 防水、不可水洗重複貼）；奈米膠是室內可水洗可移凝膠（長期限 60–80°C、不承戶外重載）。永久結構件務必選 VHB 4905/4910。",
        keyPoint: "永久戶外結構選 VHB 透明；室內可移複貼選奈米膠",
        relatedProductId: "nano-gel-tape",
        relatedProductLabel: "對比奈米膠",
      },
      {
        tag: "透明趕氣施工",
        question: "貼玻璃/壓克力時怎麼避免中間留氣泡？",
        answer:
          "透明實心膠對氣泡極其敏感。貼合前用 50:50 異丙醇/水除油，貼合時從一端向另一端用硬質膠輥單向趕氣並施加 ≥15 psi 壓力，可顯著消除微氣泡。",
        keyPoint: "單向膠輥趕氣 + ≥15 psi 滾壓保壓",
      },
    ],
    dieCutForms: ["4905/4910 透明邊框口字膠", "壓克力/燈具異形結構片", "精密分條捲裝", "透明防塵 PET 隔紙包裝"],
    siblingIds: ["3m-vhb-white", "3m-vhb-gray", "3m-vhb-black"],
  },

  // -------------------------------------------------------------------------
  // #33 3M VHB 白色系列（4920 / 4930 / 4950）
  // -------------------------------------------------------------------------
  "3m-vhb-white": {
    officialName: "3M™ VHB™ White Series — 4920（0.4 mm）/ 4930（0.6 mm）/ 4950（1.1 mm）白色硬質泡棉結構膠帶",
    title: "3M VHB 白色系列（4920 / 4930 / 4950 · 0.4–1.1 mm 硬質高強結構膠）",
    lead: "800 kg/m³ 閉孔硬質白色丙烯酸泡棉系列，覆蓋 0.4 mm（4920）、0.6 mm（4930）與 1.1 mm（4950）三檔厚度。輸出最高 44 N/cm 剝離力、1,100 kPa 正拉與 14 g/m²·24h 超低水氣透過率，兼備 NASA 航太低釋氣與 UL 746C / UL 879 認證。",
    badges: ["4920 (0.4) / 4930 (0.6) / 4950 (1.1)", "800 kg/m³ 硬質白泡棉", "剝離最高 44 N/cm / 正拉 1,100 kPa", "NASA 低釋氣 / UL 746C"],
    quickSpecs: [
      { label: "三檔厚度與型號", value: "0.4 mm（4920）/ 0.6 mm（4930）/ 1.1 mm（4950）", sub: "4920 為 0.4 mm（15 mil），4930 為 0.6 mm（25 mil）" },
      { label: "芯層與密度", value: "白色硬質閉孔丙烯酸泡棉 · 800 kg/m³", sub: "通用型高能丙烯酸，專攻金屬、玻璃與 HSE 硬塑" },
      { label: "離型層", value: "0.08 mm 白色印字 DK 紙（F 版為 0.13 mm 紅膜）", sub: "高密牛皮紙利於精密模切與排廢" },
      { label: "耐溫與施工溫", value: "短期 149°C / 長期 93°C · 施工 ≥10°C", sub: "UL 746C 玻璃/鋁/鍍鋅鋼認證最高至 120°C" },
      { label: "72h 最高力學", value: "剝離 26–44 N/cm · 正拉 970–1,100 kPa · 動剪 550–690 kPa", sub: "4930 正拉 1,100 kPa 最高 · 4950 剝離 44 N/cm 最高" },
      { label: "低釋氣與防潮", value: "NASA %VCM 0.01%（4930）· WVTR 14 g/m²·24h（4950）", sub: "保存期限 24 個月" },
    ],
    comparisonTable: COMPARE_VHB_WHITE,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading: "為什麼金屬加強筋、戶外標牌、顯示邊框與光學儀器選 VHB 白色系列",
    highlights: [
      {
        title: "0.4 / 0.6 / 1.1 mm 三檔精準覆蓋從窄縫到重載填縫",
        body: "緊湊電子螢幕邊框選 4920/4930（1,100 kPa 超高正拉），金屬機箱加強筋與戶外標牌替代鉚焊選 1.1 mm 4950（44 N/cm 最高剝離）。",
      },
      {
        title: "14 g/m²·24h 低水氣透過率 + NASA 航太低釋氣（%VCM 僅 0.01%）",
        body: "4950 同步實現結構承重與戶外防水防塵密封；4930 通過 NASA 低釋氣實測，貼於密閉光學鏡頭與精密儀表腔體不生霧氣。",
      },
      {
        title: "白色 DK 高密牛皮紙襯，俐落支撐精密框膠模切排廢",
        body: "0.08 mm 紙襯挺度高（4930 標準捲長 65.8 m），可高效率交付狹窄框膠、加強筋長條及帶易撕拉耳單片沖型。",
      },
    ],
    pitfallsHeading: "3M VHB 白色系列選型避坑與對照",
    pitfalls: [
      {
        tag: "粉體烤漆與平整度限制",
        question: "白色 4920/4930/4950 可以直接黏已粉體塗裝金屬件或大起伏鈑金嗎？",
        answer:
          "風險較高。白色系列屬 800 kg/m³ 硬質高能膠系，面對霧面/砂紋粉體烤漆潤濕不足，薄款 4920/4930 也難以吃平 0.2–0.3 mm 起伏。已粉體塗裝或大公差件請切換極服貼黑色 5952 系列；不帶漆裸金屬平整結構再選白色系列。",
        keyPoint: "粉體烤漆面或大起伏 → 切換 3M VHB 黑色系列（5952）",
        relatedProductId: "3m-vhb-black",
        relatedProductLabel: "對比 3M VHB 黑色系列（5952）",
      },
      {
        tag: "軟質 PVC 警示",
        question: "白色 VHB 可以貼軟質 PVC 擠出飾條或密封條嗎？",
        answer:
          "不建議。白色系列通用丙烯酸不抗增塑劑遷移，長期接觸軟質 PVC 會變軟脫黏。凡涉及軟質 PVC 黏接，必須改選灰色 3M VHB 4941 系列。",
        keyPoint: "軟質 PVC → 必須改用 3M VHB 灰色系列（4941）",
        relatedProductId: "3m-vhb-gray",
        relatedProductLabel: "查看 3M VHB 灰色系列（4941）",
      },
    ],
    dieCutForms: ["4920/4930 窄邊框精密模切", "4950 結構加強筋分條", "防水密封膠框沖型", "帶易撕拉耳片裝排廢"],
    siblingIds: ["3m-vhb-clear", "3m-vhb-gray", "3m-vhb-black"],
  },

  // -------------------------------------------------------------------------
  // #34 3M VHB 灰色系列（4926 / 4936 / 4941 / 4956）
  // -------------------------------------------------------------------------
  "3m-vhb-gray": {
    officialName: "3M™ VHB™ Gray Series — 4926（0.4 mm）/ 4936（0.6 mm）/ 4941（1.1 mm）/ 4956（1.6 mm）灰色服貼抗增塑劑結構膠帶",
    title: "3M VHB 灰色系列（4926 / 4936 / 4941 / 4956 · 0.4–1.6 mm 抗軟 PVC 結構膠）",
    lead: "四大 VHB 色系中唯一明確具備抗軟質 PVC 增塑劑遷移能力的 720 kg/m³ 灰色服貼結構膠帶家族，覆蓋 0.4 / 0.6 / 1.1 / 1.6 mm 四檔全厚，持有 UL 746C、UL 879、GREENGUARD Gold 環保與軌道交通 EN 45545 測試報告。",
    badges: ["4926 / 4936 / 4941 / 4956 (0.4–1.6 mm)", "專治軟質 PVC 增塑劑", "最低施工溫 15°C", "GREENGUARD Gold / EN 45545"],
    quickSpecs: [
      { label: "四檔厚度與型號", value: "0.4 (4926) / 0.6 (4936) / 1.1 (4941) / 1.6 mm (4956)", sub: "同一多用途抗增塑劑膠系，按間隙公差選厚度" },
      { label: "芯層與密度", value: "720 kg/m³ 灰色服貼閉孔丙烯酸泡棉", sub: "比白色 800 kg/m³ 更柔軟服貼，彌補輕微公差錯配" },
      { label: "核心專長", value: "多用途丙烯酸 · 抗軟質 PVC 增塑劑遷移", sub: "四大 VHB 系列中唯一明確抗增塑劑系列" },
      { label: "離型層", value: "白 DK 紙襯（4941 等）/ F 版為 0.13 mm 紅 PE 膜", sub: "捲長 32.9 m · 保存期限 24 個月" },
      { label: "耐溫與施工紅線", value: "短期 149°C / 長期 93°C · 最低施工 15°C", sub: "注意：施工門檻 15°C 高於其餘 3 個色系的 10°C" },
      { label: "72h 力學與認證", value: "4941 剝離 39 N/cm · 正拉 590 kPa · 動剪 480 kPa", sub: "UL 746C · UL 879 · GREENGUARD Gold · EN 45545" },
    ],
    comparisonTable: COMPARE_VHB_GRAY,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading: "為什麼軟質 PVC 擠出件、門窗型材與軌道交通專案選用 VHB 灰色系列",
    highlights: [
      {
        title: "抗軟質 PVC 增塑劑遷移，杜絕後期發黏脫膠",
        body: "普通 VHB（含白色 4950 與黑色 5952）接觸軟質 PVC 均會被析出的增塑劑軟化失效，灰色 4926–4956 家族則是專為軟質 PVC 封邊條、擠出飾條與柔性門封設計的解決方案。",
      },
      {
        title: "0.4–1.6 mm 四厚全齊 + 720 kg/m³ 服貼灰泡棉",
        body: "窄縫擠出飾條切 0.4/0.6 mm（4926/4936），常規型材選 1.1 mm（4941），深槽大公差鈑金切換 1.6 mm（4956），多材質混黏不挑輕微公差。",
      },
      {
        title: "持有 UL GREENGUARD Gold 低釋放與軌道交通 EN 45545 報告",
        body: "輕鬆滿足室內綠建築、醫療設備與軌道交通內飾環保及防火煙毒規範。",
      },
    ],
    pitfallsHeading: "3M VHB 灰色系列選型避坑與對照",
    pitfalls: [
      {
        tag: "灰色 vs 黑色系列",
        question: "黏軟質 PVC 可以用更服貼的黑色 5952 系列替代灰色系列嗎？",
        answer:
          "絕對不行！黑色 5952 家族不適用於含增塑劑軟質 PVC。凡涉及軟質 PVC 黏接必須用灰色 4926/4936/4941/4956；如果是已粉體烤漆或中低表面能硬塑，才選黑色 5915–5962。",
        keyPoint: "軟質 PVC 必選灰色（4941）；粉體烤漆與黑縫選黑色（5952）",
        relatedProductId: "3m-vhb-black",
        relatedProductLabel: "對比 3M VHB 黑色系列（5952）",
      },
    ],
    dieCutForms: ["4926/4936/4941/4956 型材貼合條", "門窗與軌道交通密封結構模切件", "白紙襯排廢切片", "紅 PE 膜捲裝（4941F 等）"],
    siblingIds: ["3m-vhb-clear", "3m-vhb-white", "3m-vhb-black"],
  },

  // -------------------------------------------------------------------------
  // #35 3M VHB 黑色系列（5915 / 5925 / 5952 / 5962）
  // -------------------------------------------------------------------------
  "3m-vhb-black": {
    officialName: "3M™ VHB™ Black Series — 5915（0.4 mm）/ 5925（0.6 mm）/ 5952（1.1 mm）/ 5962（1.6 mm）黑色極服貼粉體塗裝結構膠帶",
    title: "3M VHB 黑色系列（5915 / 5925 / 5952 / 5962 · 0.4–1.6 mm 粉體烤漆專用結構膠）",
    lead: "專為已粉體塗裝外殼、汽車飾件、中低表面能塑膠（ABS/PC/尼龍）與深色隱蔽縫隙打造的極服貼改性丙烯酸 VHB 家族。590 kg/m³ 柔軟泡棉芯覆蓋 0.4–1.6 mm 四檔厚度，免底塗劑即可牢固潤濕多數粉體烤漆紋理。",
    badges: ["5915 / 5925 / 5952 / 5962 (0.4–1.6 mm)", "粉體烤漆 & 中低能塑膠首選", "長期耐溫 93°C", "UL 746C / EN 45545"],
    quickSpecs: [
      { label: "四檔厚度與型號", value: "0.4 (5915) / 0.6 (5925) / 1.1 (5952) / 1.6 mm (5962)", sub: "按噴粉紋理深淺與鈑金公差選擇厚度" },
      { label: "芯層與密度", value: "590 kg/m³ 黑色極服貼改性丙烯酸泡棉", sub: "5915 為 690 kg/m³ · 四大系列中最柔軟服貼，填充凹凸紋理" },
      { label: "核心專長", value: "已粉體塗裝件 / 烤漆件 / 中低表面能塑膠", sub: "不適用於含增塑劑軟質 PVC" },
      { label: "離型層", value: "0.13 mm 紅 PE 膜（模切可選 P 版白 PCK 紙襯）", sub: "5915P/5925P/5952P/5962P 支援半斷排廢" },
      { label: "耐溫與施工溫", value: "短期 149°C / 長期 93°C · 施工 ≥10°C", sub: "符合 3M 最新 5952 家族工業耐溫規範" },
      { label: "72h 力學（5952 指標）", value: "剝離 39 N/cm · 正拉 480 kPa · 動剪 550 kPa", sub: "靜剪 23°C 1,000 g / 93°C 250 g · EN 45545 / UL 746C" },
    ],
    comparisonTable: COMPARE_VHB_BLACK,
    surfaceEnergyNotes: VHB_PROCESS_NOTES,
    highlightsHeading: "為什麼粉體塗裝鈑金、汽車黑框與中低表面能塑膠首選 VHB 黑色系列",
    highlights: [
      {
        title: "免底塗劑攻克霧面/細砂粉體塗裝烤漆面",
        body: "590 kg/m³ 極服貼泡棉芯配改性丙烯酸膠層，深入潤濕粉體烤漆細砂紋理與 ABS/PC/尼龍表面，省去高成本底塗劑人工。",
      },
      {
        title: "0.4–1.6 mm 四檔厚薄齊全，匹配超薄邊框與粗紋焊縫",
        body: "鏡頭/顯示超薄黑框選 0.4/0.6 mm（5915/5925），通用機櫃選 1.1 mm（5952），重度粗糙粉體砂紋與大公差鈑金升級 1.6 mm（5962）。",
      },
      {
        title: "全黑隱蔽膠縫 + 5952P 白紙襯模切方案",
        body: "消除白色膠帶側面露白瑕疵，兼具 EN 45545 軌道交通背書；大批量異形框膠半斷排廢可切換 P 版白 PCK 紙襯解決紅 PE 膜半斷難題。",
      },
    ],
    pitfallsHeading: "3M VHB 黑色系列選型避坑與對照",
    pitfalls: [
      {
        tag: "粉體塗裝後貼 ≠ 進烤粉爐",
        question: "黑色 5952 系列可以先黏好金屬件再送進 200°C 粉體烤爐嗎？",
        answer:
          "不可以！5915–5962 面向的是已經烤好漆的粉體塗層外殼（短期上限 149°C），並非先貼後進 200°C 烤爐的高溫粉體塗裝製程膠帶。",
        keyPoint: "黑色 VHB 適用於已粉體烤漆固化後的金屬件黏接",
      },
      {
        tag: "軟質 PVC 禁區",
        question: "黑色軟質 PVC 密封條可以用黑色 5952 系列貼嗎？",
        answer:
          "不可以。5952 家族不抗軟質 PVC 增塑劑遷移，黏軟質 PVC 必須改用灰色 3M VHB 4941 系列。",
        keyPoint: "軟質 PVC 必須換 3M VHB 灰色系列（4941）",
        relatedProductId: "3m-vhb-gray",
        relatedProductLabel: "查看 3M VHB 灰色系列（4941）",
      },
    ],
    dieCutForms: ["黑色邊框結構密封圈（5915–5962）", "車用鏡頭/雷達支架背膠", "粉體塗裝鈑金件安裝條", "P 版紙襯片裝排廢模切"],
    siblingIds: ["3m-vhb-clear", "3m-vhb-white", "3m-vhb-gray"],
  },

  // -------------------------------------------------------------------------
  // #37 奈米膠
  // -------------------------------------------------------------------------
  "nano-gel-tape": {
    officialName: "透明可水洗無痕凝膠雙面膠（實心壓克力 / 軟質 PU / 帶 PET 抗拉芯）",
    title: "透明奈米膠模切貼片（可水洗無痕凝膠雙面膠）",
    lead: "0.5–3.0 mm 高透可移凝膠雙面膠，透光率 ≥90%，清水沖洗晾乾可恢復 75–95% 黏力重複使用，光滑室內玻璃、壓克力、金屬與磁磚面移除不留殘膠。",
    badges: ["0.5 / 1.0 / 2.0 / 3.0 mm", "透光率 ≥90–92%", "可水洗複貼無殘膠", "可選 PET 抗拉芯防變形"],
    quickSpecs: [
      { label: "三大材質檔位", value: "實心壓克力（主力）/ 軟質 PU / 帶 PET 芯", sub: "窄條/小環模切建議加 12–25 μm PET 芯防拉伸" },
      { label: "常規厚度", value: "0.5 / 1.0 / 2.0 / 3.0 mm（±0.05–0.12）" },
      { label: "透光與霧度", value: "透光率 ≥90–92% · 霧度 ≤2.0–3.5%（1.0 mm）" },
      { label: "180° 剝離力", value: "壓克力 15–30 N/25mm · 軟 PU 6–12 N/25mm" },
      { label: "連續使用溫度", value: "壓克力 -10 ~ +80°C · 軟 PU -10 ~ +60°C", sub: "高溫或戶外重載易冷流潛變" },
      { label: "水洗複貼次數", value: "壓克力 3–10+ 次 · 軟 PU 10–30+ 次" },
    ],
    highlightsHeading: "為什麼展示陳列、防滑治具與家居無痕貼片選客製奈米膠模切",
    highlights: [
      {
        title: "雙面差力 PET 離型膜 + 超大易撕拉耳，告別難撕自黏",
        body: "針對 ≥1.0 mm 奈米膠極易溢膠黏連的痛點，標配 50 μm 輕離型 + 75–100 μm 重離型差力 PET 膜與 2–5 mm 延伸拉耳，終端一撕即用。",
      },
      {
        title: "可選內置 12–25 μm PET 抗拉芯，窄條異形沖切不變形",
        body: "純凝膠沖切細框與小環易拉長回縮，加入透明 PET 骨架後保持高透觀感同時鎖死模切公差。",
      },
      {
        title: "壓克力高黏固定與軟質 PU 多次水洗雙軌客製",
        body: "重物展示與貼片固定選實心壓克力，手機中控防滑與玻璃光學治具選低黏高複貼軟質 PU 凝膠。",
      },
    ],
    pitfallsHeading: "奈米膠選型與模切避坑指南",
    pitfalls: [
      {
        tag: "戶外耐候替代",
        question: "戶外招牌或車外飾件能用透明奈米膠嗎？",
        answer:
          "不能。奈米膠在戶外紫外線、淋雨及 >60°C 曝曬下會發生冷流潛變掉落。戶外永久透明結構黏接請升級 3M VHB 透明系列（4905 / 4910）。",
        keyPoint: "戶外透明永久結構 → 升級 3M VHB 透明系列（4910）",
        relatedProductId: "3m-vhb-clear",
        relatedProductLabel: "查看 3M VHB 透明系列",
      },
    ],
    dieCutForms: ["單張片裝排廢（差力 PET 膜）", "單顆雙面覆超大易撕耳", "0.5–1.0 mm 捲裝大間距模切", "防黏隔板防塵包裝"],
    siblingIds: ["3m-vhb-clear", "3m-1600t"],
  },
};
