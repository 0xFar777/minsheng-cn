import type { ApplicationLocaleBundle } from "@/content/applications/locales/en";

export const APPLICATIONS_LOCALE_ZH_TW: ApplicationLocaleBundle = {
  "battery-pack-insulation": {
    seoTitle: "鋰電池模組與電源絕緣模切方案 - 閩盛科技",
    seoDescription:
      "提供青稞紙電芯墊片、13kV麥拉絕緣片、琥珀PET高溫膠帶、EVA/PE泡棉緩衝墊及PP支架300LSE背膠方案，支援捲裝自動貼片與免費打樣。",
    shortLabel: "電池與電源",
    title: "鋰電池 Pack 與交換式電源絕緣隔離模切方案",
    lead: "圍繞 18650/21700 圓柱電芯、軟包/方殼模組及交換式電源，廠內自主模切耐電焊飛濺青稞紙面墊、13 kV 3D 折彎麥拉絕緣片、PP 塑膠支架專用 300LSE 背膠及電芯緩衝隔墊。",
    badges: [
      "青稞紙 4–6 kV · 麥拉 ~13 kV",
      "可選 UL 94 V-0 / VTM-0 阻燃",
      "PP 支架專用 300LSE 背膠",
      "18650/21700 捲裝自動貼片",
    ],
    boundariesHeading: "電池與電源絕緣選型的 4 個核心工況邊界",
    boundaries: [
      {
        label: "擊穿耐壓邊界",
        value: "4–6 kV / ~13 kV",
        note: "0.25 mm 青稞紙乾態擊穿 4–6 kV；0.125 mm 麥拉（BOPET）擊穿約 13 kV。",
      },
      {
        label: "耐溫與防潮等級",
        value: "105°C / 130°C",
        note: "青稞紙屬 UL A 級 105°C；麥拉達 IEC B 級 130°C 且吸水率 <0.6%，高濕首選。",
      },
      {
        label: "電池級低氯離子",
        value: "≤500 mg/kg",
        note: "低氯電池級青稞紙嚴格控管氯離子含量，防止腐蝕鎳片與銅鋁極耳。",
      },
      {
        label: "PP 支架防翹邊",
        value: "300LSE 低能膠系",
        note: "PP 塑膠電芯支架表面能低，須搭 3M 9495LE（耐壓 7.1 kV）或皇冠 DS613。",
      },
    ],
    matrixHeading: "各部位絕緣、固定與緩衝選型矩陣",
    matrixLead:
      "依電擊穿耐壓、點焊毛刺防護、PP/金屬貼合材質與溫濕度邊界搭配具體型號與交付型態。",
    matrixColumns: [
      "應用部位",
      "核心工程需求",
      "推薦模切型號",
      "供貨型態與背膠說明",
    ],
    matrixRows: [
      {
        position: "18650 / 21700 電芯正極面墊",
        requirement: "抗點焊毛刺刺穿，耐電弧 75–125 s，高速自動貼片",
        recommendedModel: "青稞紙絕緣墊片",
        productId: "fish-paper",
        backingOrForm: "0.20–0.25 mm 單面背膠，≥80 g 格拉辛底紙捲裝自動供料",
      },
      {
        position: "青稞紙 / 絕緣片貼 PP 塑膠支架",
        requirement: "防止在低表面能 PP/PE 支架上彈脫翹邊，兼顧 7.1 kV 耐壓",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm: "0.17 mm PET 基材（300LSE 膠系）整版複合模切",
      },
      {
        position: "交換式電源 / 轉接器 3D 隔離罩",
        requirement: "~13 kV 高壓絕緣、吸水率 <0.6%、B 級 130°C 耐溫",
        recommendedModel: "麥拉片（BOPET 絕緣膜）",
        productId: "mylar-pet-film",
        backingOrForm: "0.125–0.25 mm 阻燃 FR-PET（VTM-0 / V-0），圓角壓痕 3D 折彎",
      },
      {
        position: "電芯捆紮固定與線圈層間絕緣",
        requirement: "≤200°C 烘烤潔淨撕除、≥4.5–8.0 kV 絕緣耐壓、性價比高",
        recommendedModel: "琥珀色 PET 高溫膠帶",
        productId: "pet-amber-high-temp-tape",
        backingOrForm: "0.05–0.08 mm 氟素 PET 離型膜模切圓點/條貼或分條捲",
      },
      {
        position: "電芯側向緩衝與防震隔墊",
        requirement: "閉孔防震壓縮回彈，可選 UL 94 V-0 阻燃等級",
        recommendedModel: "EVA 泡棉 / PE 泡棉",
        productId: "eva-foam",
        backingOrForm: "全斷散片（EVA 配 3M 9448A；閉孔 PE 泡棉配低表面能專用 3M 9495LE）",
      },
      {
        position: "金屬散熱板 / 電源外殼高溫固定",
        requirement: "長期 149°C（短時 204°C）純丙烯酸穩固黏接，耐壓 2,200 V",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "0.06 mm 200MP 純膠膜複合麥拉或金屬銘板沖型",
      },
    ],
    pitfallsHeading: "電池與電源絕緣選型常見 3 個避坑點",
    pitfalls: [
      {
        title: "青稞紙好貼，但另一面貼在 PP 支架上會翹邊",
        detail:
          "青稞紙表面能高（>45 mN/m）幾乎能搭配所有薄膠，但 PP 電池支架屬低表面能難黏材質，若仍用一般棉紙膠極易脫膠。貼 PP/PE 支架務必指定 3M 9495LE 或 120°C 皇冠 DS613。",
      },
      {
        title: "忽略青稞紙溫濕度儲存與耐水紅線",
        detail:
          "青稞紙環境濕度 >70% RH 易吸濕翹曲且電阻率大幅下降，<25% RH 折彎易脆裂，應密封保存於 40–60% RH。高濕悶熱或 >10 kV 工況請直接升級為麥拉片（BOPET）。",
      },
      {
        title: "把 200°C 琥珀 PET 膠帶當成 260°C 聚醯亞胺（PI）使用",
        detail:
          "琥珀色 PET 高溫膠帶成本比 PI 低 65–75%，非常適合電芯固定與 ≤200°C 烘烤線圈絕緣，但 BOPET 基材在 250–260°C 會熔融縮邊，嚴禁直接進 260°C 波峰焊或回焊爐。",
      },
    ],
    faqsHeading: "電池與電源絕緣模切常見問答",
    faqs: [
      {
        question: "18650 / 21700 電芯青稞紙面墊能做捲裝適配自動貼墊機嗎？",
        answer:
          "可以。我們使用耐磨鋼刀模或五金連續模加工，搭配 ≥80 g 不斷裂格拉辛底紙或 PET 離型膜依指定步距排廢收捲，直接適配客戶產線自動貼青稞紙機。",
      },
      {
        question: "是否可以提供符合 UL 94 V-0 或 VTM-0 的阻燃絕緣片？",
        answer:
          "可以。廠內常備可選 UL 94 V-0 青稞紙（≥0.20 mm）、無鹵阻燃 FR-PET 麥拉（0.05–0.20 mm 達 VTM-0 / ≥0.25 mm 達 V-0）以及阻燃 EVA/PE 泡棉。",
      },
      {
        question: "L 型或 U 型 3D 折彎麥拉絕緣片如何保證折痕處耐壓不擊穿？",
        answer:
          "厚度 0.188–0.35 mm 的麥拉片嚴禁用鋒利刀線劃傷表層，我們採用 0.7–1.0 mm 圓角壓痕線（R 刀）成型，避免表面微小劃痕，保持 90°–180° 折彎處絕緣完整不斷裂。",
      },
    ],
    ctaHeading: "傳送電芯或電源絕緣圖檔，3–5 天免費出樣",
    ctaSubtitle:
      "請告知擊穿電壓要求、電芯規格、貼合支架材質（PP/金屬）與自動機步距，快速搭配膠材並寄樣實測。",
  },

  "electronics-cushioning-fpc": {
    seoTitle: "消費電子緩衝泡棉、矽膠墊與FPC回焊模切 - 閩盛科技",
    seoDescription:
      "客製精密EVA/PU泡棉墊、防滑矽膠腳墊（專用處理劑/矽膠AB膠）、tesa 8853/8854 260°C回焊FPC膠帶及PET保護膜。免費打樣。",
    shortLabel: "消費電子與 FPC",
    title: "消費電子緩衝防塵、FPC 回焊與表面保護膜方案",
    lead: "針對手機、聲學喇叭、鏡頭模組與智慧硬體內部極窄間隙，提供高回彈泡棉墊片、防滑矽膠腳墊（預處理不掉膠）、260°C 無鉛回焊 FPC 膠帶及 1–150 g 分級 PET 表面保護膜。",
    badges: [
      "tesa 8853/8854 過 260°C 回焊",
      "48 μm tesa 4972 超薄 PET",
      "矽膠處理劑 / 矽膠 AB 膠方案",
      "1–150 g 分級 PET 保護膜",
    ],
    boundariesHeading: "消費電子與 FPC 模切的 4 個關鍵工藝邊界",
    boundaries: [
      {
        label: "FPC 回焊耐溫",
        value: "260°C 無鉛回焊",
        note: "tesa 8853（50 μm）與 8854（100 μm）搭耐高溫格拉辛底紙，於額定 260°C 短期回焊窗口內潔淨剝離不易殘膠。",
      },
      {
        label: "超薄緊湊間隙",
        value: "48–50 μm",
        note: "tesa 4972（48 μm 超薄透明 PET）與 tesa 8853 適合微隙 LCD 反射膜與補強片。",
      },
      {
        label: "硫化矽膠表面能",
        value: "20–24 mN/m",
        note: "一般丙烯酸膠直貼未處理矽膠難以有效黏接、容易脫落，必須經矽膠專用處理劑預處理或用矽膠 AB 膠。",
      },
      {
        label: "保護膜精密黏力",
        value: "1–150 g/25mm",
        note: "矽膠/丙烯酸/PU 三大膠系 4 檔黏力梯度，涵蓋防指紋 AF 玻璃到金屬外觀件製程防護。",
      },
    ],
    matrixHeading: "消費電子關鍵工位與模切選型對照表",
    matrixLead:
      "依間隙厚度、是否過 SMT 回焊爐、壓縮應力與表面光學防殘膠需求精準搭配。",
    matrixColumns: [
      "電子元件與工位",
      "核心性能與工藝要求",
      "推薦模切型號",
      "加工細節與背膠建議",
    ],
    matrixRows: [
      {
        position: "FPC 補強片與 SMT 耐高溫貼裝",
        requirement: "過 260°C 回焊爐，50 μm 超薄微孔模切低溢膠",
        recommendedModel: "tesa 8853",
        productId: "tesa-8853",
        backingOrForm: "50 μm 無紡布基材 + PV41 耐高溫白色格拉辛底紙",
      },
      {
        position: "高剝離力回焊 / 細孔泡棉貼合",
        requirement: "260°C 回焊耐受且需 9.4–10.0 N/cm 更高黏接強度",
        recommendedModel: "tesa 8854",
        productId: "tesa-8854",
        backingOrForm: "100 μm 無紡布基材 + 71 μm 耐高溫格拉辛底紙",
      },
      {
        position: "喇叭防塵網與聲學吸音墊（透氣防塵）",
        requirement: "10–80 PPI 透氣過濾與聲學吸音防塵（密度 18–80 kg/m³）",
        recommendedModel: "PU 泡棉墊片",
        productId: "pu-foam",
        backingOrForm: "嚴禁無基材純膠膜，僅搭 3M 9448A / DIC 8800CH 等帶基材雙面膠",
      },
      {
        position: "電池與中框防震緩衝隔墊",
        requirement: "閉孔高回彈吸能（38°–70° Shore C，可選永久抗靜電 / HF-1 阻燃）",
        recommendedModel: "EVA 泡棉墊片",
        productId: "eva-foam",
        backingOrForm: "裸片或複背膠模切（抗靜電須選永久高分子型，禁用遷移型粉紅 EVA）",
      },
      {
        position: "電子底座防滑矽膠腳墊",
        requirement: "高摩擦防滑、持久不變形且背膠長期不脫落",
        recommendedModel: "矽膠腳墊 / 墊片",
        productId: "silicone-pad",
        backingOrForm: "矽膠處理劑預處理複合 3M 9448A / 9495LE / 468MP，或用矽膠 AB 膠",
      },
      {
        position: "LCD 背光反射片與窄邊框固定",
        requirement: "48 μm 超薄 PET 抗拉伸不變形，9.6 N/cm 高剝離與 UL 969",
        recommendedModel: "tesa 4972",
        productId: "tesa-4972",
        backingOrForm: "0.048 mm 透明 PET 雙面膠整版片裝或捲裝半斷",
      },
      {
        position: "蓋板玻璃、螢幕本體與外觀件保護膜",
        requirement: "85°C/85%RH 測試下防重影低殘膠，可選雙面抗靜電 <500 V",
        recommendedModel: "PET 表面保護膜",
        productId: "pet-protective-film",
        backingOrForm: "2 層製程防護或 3 層附 1/2 撕膜標出貨保護（附易撕拉耳）",
      },
      {
        position: "一般電子墊片、泡棉與遮光固定",
        requirement: "初黏佳、潤濕快、棉紙基材模切防牽絲",
        recommendedModel: "3M 9448A",
        productId: "3m-9448a",
        backingOrForm: "0.15 mm 通用型棉紙雙面膠（遮光可選黑色 9448AB）",
      },
    ],
    pitfallsHeading: "消費電子與 FPC 模切 3 大常見失誤",
    pitfalls: [
      {
        title: "用 3M Primer 94 或 K520 當作矽膠背膠底塗",
        detail:
          "Primer 94 與 K520 是針對塑膠和 EPDM 橡膠的底塗，塗在硫化矽膠上無法形成有效結合，仍會成片掉落。矽膠必須使用矽膠專用處理劑預處理，或直接客製真矽膠膠系的矽膠 AB 膠。",
      },
      {
        title: "把 48 μm tesa 4972 貼在粗糙泡棉上或送進 260°C 回焊爐",
        detail:
          "tesa 4972 總厚僅 48 μm，單面膠層很薄，無法填平開孔海綿或粗面泡棉，且短時耐溫上限為 200°C。過 260°C 回焊請用 tesa 8853/8854，泡棉貼合請換 3M 9448A 或 tesa 4965。",
      },
      {
        title: "AF 防指紋玻璃用高黏矽膠膜，或終端出貨錯用 2 層保護膜",
        detail:
          "帶防指紋鍍膜的蓋板玻璃建議用低黏 PU 保護膜防重影；僅車間周轉用 2 層膜即可，若要隨成品螢幕帶給消費者撕膜，則應選帶表層防護的 3 層結構並附 1/2 步驟撕膜標籤。",
      },
    ],
    faqsHeading: "消費電子與 FPC 模切常見問答",
    faqs: [
      {
        question: "微小泡棉件與保護膜能加做產線方便撕取的易撕拉耳嗎？",
        answer:
          "可以。我們常規在模切件上預留無膠折彎拉耳、異形手柄，或做底紙背劃切口及 3 層保護膜 1/2 標貼，便於作業員戴手套快速揭膜。",
      },
      {
        question: "螢幕背光與 LED 遮光需要黑色不透光雙面膠，有現貨嗎？",
        answer:
          "有的。3M 9448AB 即為 9448A 的黑色遮光版本，此外也可搭配黑色啞光麥拉片或黑色 EVA/PU 泡棉進行遮光墊片一體沖型。",
      },
      {
        question: "矽膠墊片與高透 PET 保護膜如何防止靜電吸附灰塵？",
        answer:
          "可依需求於模切前為矽膠外觀面預先覆防靜電保護膜，高潔淨要求的雙面防靜電 PET 保護膜可採密封防靜電包裝出貨。",
      },
    ],
    ctaHeading: "提交消費電子圖檔或元件清單，快速試樣搭配",
    ctaSubtitle:
      "告訴我們間隙厚度、是否經過 260°C 回焊爐及塑膠/玻璃鍍膜類型，工程師免費協助選膠並在 3–5 天內寄樣。",
  },

  "automotive-outdoor-sealing": {
    seoTitle: "汽車內飾與戶外機櫃防水密封模切方案 - 閩盛科技",
    seoDescription:
      "客製耐候耐臭氧EPDM泡棉、IXPE/XPE閉孔PE泡棉、低VOC tesa 4965、PP/PE強黏3M 9495LE及3M VHB黑灰結構泡棉膠。免費打樣。",
    shortLabel: "汽車與戶外",
    title: "汽車內飾、車載結構固定與戶外防水耐候密封方案",
    lead: "針對戶外通訊機櫃、充電樁、車載密封及高低表面能異種材質黏接，提供耐 UV 臭氧的閉孔 EPDM / IXPE 泡棉墊片、低 VOC 認證的 tesa 4965、專為 PP/PE 設計的 3M 9495LE 及 3M VHB 結構膠系列。",
    badges: [
      "EPDM 耐候臭氧 / IXPE 閉孔防水",
      "tesa 4965 VDA 278 低 VOC",
      "3M 9495LE 強黏 PP/PE/EPDM",
      "3M VHB 黑 / 灰 / 透明結構膠",
    ],
    boundariesHeading: "戶外防水與車載工況的 4 大材料邊界",
    boundaries: [
      {
        label: "戶外耐 UV 與臭氧",
        value: "-40 至 +120°C",
        note: "真 EPDM 閉孔發泡長期耐日曬、臭氧與雨水達 120°C（短時耐溫 130–150°C）不粉化。",
      },
      {
        label: "車載低 VOC 與阻燃",
        value: "VDA 278 / EN 45545-2",
        note: "tesa 4965 具備 VDA 278 低散發與軌道 EN 45545-2 認證，兼具良好耐增塑劑性能。",
      },
      {
        label: "LSE 塑膠高剝離力",
        value: "PP 面 13.7 N/cm",
        note: "3M 9495LE（300LSE 膠系）在未處理 PP、PE 與粉末噴塗上具備高剝離力（低油 EPDM 適用；常規含油 EPDM 優選 tesa 4965）。",
      },
      {
        label: "異種材料結構抗震",
        value: "全閉孔丙烯酸 VHB",
        note: "3M VHB 黑色與灰色系兼顧高韌性抗衝擊與熱脹冷縮形變緩衝，替代鉚釘與打膠。",
      },
    ],
    matrixHeading: "汽車與戶外設備模切選型對照矩陣",
    matrixLead:
      "圍繞防雨防塵密封、橡膠防遷油及 PP/ABS/噴粉金屬黏接，搭配長壽命膠材與發泡體。",
    matrixColumns: [
      "密封 / 結構部位",
      "環境與受力挑戰",
      "推薦模切型號",
      "背膠與沖型方案說明",
    ],
    matrixRows: [
      {
        position: "戶外機櫃、燈具與充電樁門框密封",
        requirement: "長期淋雨、耐紫外線臭氧與多次開合壓縮恢復",
        recommendedModel: "EPDM 泡棉密封條/框",
        productId: "epdm-foam",
        backingOrForm: "複合 tesa 4965（低油配方 EPDM 可選 3M 9495LE）PET 帶膜膠防拉伸模切",
      },
      {
        position: "防水緩衝隔墊與車載防潮隔音",
        requirement: "獨立閉孔 XPE/IXPE 阻水防潮、模切尺寸穩定性高",
        recommendedModel: "PE 泡棉（IXPE/XPE）",
        productId: "pe-foam",
        backingOrForm: "複合低表面能專用 3M 9495LE 或 tesa 4965，整框散片或分區拼接",
      },
      {
        position: "EPDM 膠條背膠與車內低散發裝飾條",
        requirement: "VDA 278 低 VOC、耐增塑劑與短時 200°C 工藝耐受",
        recommendedModel: "tesa 4965",
        productId: "tesa-4965",
        backingOrForm: "205 μm 紅膜 PV0 便於撕膜，圓刀精細件可選紙底 PV1/PV4",
      },
      {
        position: "未處理 PP/PE 塑殼、保險桿配件與噴粉面",
        requirement: "高黏 300LSE 膠系於 PP 面達 13.7 N/cm，長期耐溫 93°C",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm: "0.17 mm PET 基材防拉伸，可直切窄捲或背膠模切",
      },
      {
        position: "噴粉金屬框架、烤漆飾板與支架固定",
        requirement: "高服貼 5952 系列黑色泡棉膠專治磨砂噴粉面與烤漆塑膠",
        recommendedModel: "3M VHB 黑色系",
        productId: "3m-vhb-black",
        backingOrForm: "5952 系列閉孔丙烯酸泡棉（短時 149°C / 長期 93°C），可附易撕拉耳",
      },
      {
        position: "軟質 PVC 密封、軌道交通與金屬加強筋",
        requirement: "4941 系列抗增塑劑遷移，通過 EN 45545 軌道防火認證",
        recommendedModel: "3M VHB 灰色系",
        productId: "3m-vhb-gray",
        backingOrForm: "4941 系列灰色 VHB 沖型條貼或墊圈",
      },
      {
        position: "衛浴/家具防潮鏡面、輕載飾條（≤70–80°C）",
        requirement: "閉孔聚乙烯泡棉載體，適配防潮鏡面與輕載微弧面裝飾條（非結構重載）",
        recommendedModel: "tesa 4952 / 3M 1600T",
        productId: "tesa-4952",
        backingOrForm: "閉孔 PE 泡棉雙面膠依圖形定尺沖型（tesa 4952 具 LGA 鏡面認證）",
      },
    ],
    pitfallsHeading: "戶外與汽車密封黏接 3 大常見踩坑",
    pitfalls: [
      {
        title: "戶外淋雨與曝曬場景錯用一般 EVA 或開孔 PU 泡棉",
        detail:
          "一般 EVA 在戶外紫外線下容易老化變硬開裂，開孔 PU 則會像海綿一樣吸水。戶外防水耐候密封務必選用閉孔 EPDM 泡棉或高密度 IXPE/XPE 交聯 PE 泡棉。",
      },
      {
        title: "EPDM 橡膠搭一般無紡布棉紙膠，幾個月後軟化脫膠",
        detail:
          "橡膠中的增塑劑與小分子油份會向膠層遷移。一般棉紙無紡布膠無法阻隔遷油，必須選用帶 PET 聚酯薄膜阻隔層的 tesa 4965 或 3M 9495LE。",
      },
      {
        title: "未處理 PP 塑件與磨砂噴粉金屬直接貼常規高黏丙烯酸膠",
        detail:
          "常規 200MP 純丙烯酸或一般膠系在表面能極低的 PP 上極易翹起。薄黏請選用 3M 9495LE，存在裝配間隙或需抗震結構黏接請上 3M VHB 系列。",
      },
    ],
    faqsHeading: "汽車與戶外密封模切常見問答",
    faqs: [
      {
        question: "EPDM 密封條與車用內飾在 tesa 4965 和 3M 9495LE 之間怎麼選？",
        answer:
          "需要 VDA 278 低 VOC、軌道防火或重點防橡膠增塑劑遷移時，優選 tesa 4965（205 μm）；若黏接面是未處理的 PP/PE 塑殼且需 PET 基材防拉伸高剝離，優選 3M 9495LE。",
      },
      {
        question: "尺寸較大的 EPDM 門框墊片模切後容易拉長變形怎麼辦？",
        answer:
          "我們在沖型前先為軟質 EPDM 複合帶 PET 薄膜支撐層的背膠（如 tesa 4965 / 9495LE），在保證黏性的同時大幅提升尺寸穩定性，避免裝配時對位偏移。",
      },
      {
        question: "客製 3M VHB 結構膠貼片和大型密封墊片的打樣與交期多久？",
        answer:
          "常規規格 3–5 天內免費完成打樣寄出，標準批量訂單於深圳寶安工廠 7 天內交貨。",
      },
    ],
    ctaHeading: "傳送戶外密封框圖或材質資訊，免費搭配試樣",
    ctaSubtitle:
      "提供工作溫度、戶外/車內環境與塑膠/噴粉底材說明，快速搭配 EPDM、VHB 或 LSE 膠帶樣片。",
  },

  "led-thermal-nameplate-masking": {
    seoTitle: "LED導熱膠、銘牌背膠與高溫噴塗遮蔽模切 - 閩盛科技",
    seoDescription:
      "客製0.8–1.5 W/m·K玻纖導熱雙面膠、3M 467MP/468MP銘牌膠、3M 8992與綠PET烤漆陽極遮蔽圓點、無矽美紋紙。3–5天免費打樣。",
    shortLabel: "LED 與塗裝遮蔽",
    title: "LED 導熱貼裝、金屬銘牌背膠與高溫噴塗遮蔽方案",
    lead: "聚焦 LED 燈條/鋁散熱器導熱固定、金屬與塑膠銘牌標牌沖型背膠，以及粉末噴塗、陽極氧化與無矽液體噴漆遮蔽，提供從 5 mm 精密分條捲到易撕小拉耳圓點的完整工廠交付。",
    badges: [
      "0.8–1.5 W/m·K 玻纖導熱",
      "3M 467MP / 468MP（149°C）",
      "綠 PET 與 3M 8992 陽極遮蔽",
      "無矽配方美紋紙圓點",
    ],
    boundariesHeading: "導熱固定、銘牌與塗裝遮蔽的 4 個工藝邊界",
    boundaries: [
      {
        label: "玻纖導熱邊界",
        value: "0.8–1.5 W/m·K",
        note: "玻纖網格防撕裂返工，0.25 mm 耐壓 ≥3–5 kV，可選 UL 94 V-0 且無矽氧烷防LED起霧。",
      },
      {
        label: "200MP 厚度分界",
        value: "0.06 vs 0.13 mm",
        note: "3M 467MP 適合光滑陽極鋁銘牌；拉絲、壓花或粗糙金屬面須升級至 3M 468MP。",
      },
      {
        label: "烤漆與酸鹼槽耐受",
        value: "200–220°C / 204°C",
        note: "綠 PET（0.06–0.10 mm）與 3M 8992L 耐粉末烤爐及酸鹼陽極槽液，額定溫區內潔淨剝離不易殘膠。",
      },
      {
        label: "噴漆無矽防縮孔",
        value: "無矽配方膠系",
        note: "美紋紙依 80/120/180°C 分級，皺紋紙背鎖多層濕漆不飛屑且降低漆面縮孔風險。",
      },
    ],
    matrixHeading: "LED 導熱、銘牌與高溫遮蔽選型矩陣",
    matrixLead:
      "依導熱絕緣需求、金屬表面粗糙度、烘烤溫區及酸鹼化學槽浸泡情況快速選型。",
    matrixColumns: [
      "應用工位與工藝",
      "關鍵技術限制",
      "推薦模切型號",
      "出貨型態與工藝備註",
    ],
    matrixRows: [
      {
        position: "LED 燈條與鋁基板/散熱片黏接",
        requirement: "導熱傳熱 + ≥3–5 kV 電氣絕緣 + 無矽揮發防燈珠起霧",
        recommendedModel: "導熱雙面膠帶",
        productId: "thermal-tape",
        backingOrForm: "5–25 mm LED 窄條分切捲，或雙面 PET 離型膜片裝附拉耳",
      },
      {
        position: "光滑陽極氧化鋁 / 不鏽鋼銘牌",
        requirement: "長期 149°C / 短時 204°C 耐溫，沖型邊緣乾淨不溢膠",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "0.06 mm 200MP 純膠膜搭 58# 牛皮紙底整版複合沖型",
      },
      {
        position: "拉絲、噴砂及壓花凹凸金屬銘牌",
        requirement: "加厚一倍膠層填平微紋理空隙，耐壓升至 4,500 V",
        recommendedModel: "3M 468MP",
        productId: "3m-468mp",
        backingOrForm: "0.13 mm 200MP 純膠膜預貼金屬板後沖切成型",
      },
      {
        position: "常規面板、薄膜開關與高性價比標牌",
        requirement: "初黏高、潤濕快且無紡布棉紙支撐防變形",
        recommendedModel: "3M 9448A",
        productId: "3m-9448a",
        backingOrForm: "0.15 mm 棉紙雙面膠依圖形整版或捲裝排廢",
      },
      {
        position: "五金粉體烤漆、電鍍及陽極氧化遮蔽",
        requirement: "200–220°C 高溫烘烤 + 抗酸鹼槽液 + 亮綠防漏撕識別",
        recommendedModel: "綠色 PET 高溫遮蔽膠帶",
        productId: "pet-green-high-temp-tape",
        backingOrForm: "0.08–0.10 mm 氟素 PET 膜圓點（附折邊無膠拉耳，便於快速揭撕）",
      },
      {
        position: "超厚環氧粉末噴塗 / OEM 規範陽極氧化",
        requirement: "99.8 N/cm（249.5 N/25mm）超高拉伸強度拉斷厚漆層不斷裂",
        recommendedModel: "3M 8992 / 8992L",
        productId: "3m-8992",
        backingOrForm: "0.082 mm 原廠帶底紙 8992L 精密模切異形遮蔽片",
      },
      {
        position: "多層濕漆噴塗烤房遮蔽（≤180°C）",
        requirement: "無矽配方防縮孔魚眼，曲面服貼鎖漆不掉粉",
        recommendedModel: "美紋紙遮蔽圓點/異形貼",
        productId: "masking-tape",
        backingOrForm: "Ø3–Ø100 mm 多排自動供料機捲裝（分 80/120/180°C 三檔）",
      },
      {
        position: "凹凸紋路 PP/PE 塑膠外殼標牌",
        requirement: "0.132 mm 300LSE 低表面能厚膠膜克服塑殼紋路",
        recommendedModel: "3M 9472LE",
        productId: "3m-9472le",
        backingOrForm: "0.132 mm 無基材 300LSE 純膠膜整版複合沖型",
      },
    ],
    pitfallsHeading: "導熱、銘牌與噴塗遮蔽 3 個常見誤區",
    pitfalls: [
      {
        title: "迷信虛標 2.5–3.0 W/m·K 低價導熱膠，或垂直吊重不用機械卡扣",
        detail:
          "過量填充陶瓷粉會使膠面乾澀失黏、裹入微小空氣（空氣導熱僅 0.026 W/m·K），實際散熱更差。請以 ASTM D5470 熱阻實測為準，超過 50–100 g 的垂直重型散熱器務必加裝卡扣或螺絲。",
      },
      {
        title: "矽膠高溫綠膠帶錯用一般矽油底紙，或把美紋紙泡進電鍍酸鹼槽",
        detail:
          "綠 PET 與 3M 8992 均屬矽酮壓敏膠，必須模切在氟素離型膜上，否則數天內便會與一般底紙永久黏死；而紙基美紋紙只能做 ≤180°C 非浸泡噴漆，嚴禁泡酸鹼電鍍槽或 260°C 波峰焊。",
      },
      {
        title: "噴粉冷卻透了才強撕，或超高溫帶熱強撕導致邊緣鋸齒與殘膠",
        detail:
          "綠色 PET 粉末烤漆建議在出爐後 50–80°C 餘溫期撕除，此時塗層尚有微量韌性、刀線最俐落；超過 150°C 熱撕易殘膠，徹底涼透的厚環氧粉則易撕出崩邊。",
      },
    ],
    faqsHeading: "LED 導熱、銘牌與遮蔽模切常見問答",
    faqs: [
      {
        question: "一般五金粉體烤漆與陽極遮蔽，用工業綠 PET 還是必須上 3M 8992？",
        answer:
          "若無終端客戶指定 3M 品牌或超厚環氧粉層拉斷要求，我們的 0.08 / 0.10 mm 工業綠 PET 高溫膠帶即可涵蓋多數常規烤漆與酸鹼鍍槽工況，單件耗材成本顯著低於 3M 8992。",
      },
      {
        question: "LED 導熱雙面膠可以依燈條寬度分條，或加做易撕拉耳片裝嗎？",
        answer:
          "可以。廠內自主分條 5–25 mm 窄幅 LED 燈條捲裝，並可採用硬質蝕刻模沖切雙層 PET 離型膜片裝，預留 3–5 mm 易撕拉耳。",
      },
      {
        question: "貼在磨砂 PP 塑膠或噴粉機箱上的銘牌應該選 3M 467MP 還是 468MP？",
        answer:
          "467MP/468MP 均屬高能金屬專用的 200MP 膠系，貼在 PP/PE 低表面能塑殼或噴粉面上應改選 0.132 mm 300LSE 膠系的 3M 9472LE 或 3M 9495LE。",
      },
    ],
    ctaHeading: "傳送燈條規格、銘牌圖檔或遮蔽孔徑，免費寄樣",
    ctaSubtitle:
      "說明導熱/耐溫需求、塗裝烘烤溫區及貼合表面狀態，工程師免費配型並在 3–5 天內寄出實物試樣。",
  },
};
