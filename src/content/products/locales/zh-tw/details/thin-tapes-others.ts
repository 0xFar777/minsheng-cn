import type { ProductDetail } from "@/types/product";

export const THIN_TAPES_OTHERS_DETAILS_ZH_TW: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #12 tesa 4965
  // -------------------------------------------------------------------------
  "tesa-4965": {
    officialName: "tesa® 4965 Original Next Gen（升級替代 4965 Original，參數一致、碳足跡降 40%）",
    title: "tesa 4965 透明 PET 高強紅膜雙面膠",
    lead: "205 μm 德莎旗艦「紅膜膠」，短期耐 200°C、長期 100°C，集 UL 969、VDA 278 低 VOC、軌道交通 EN 45545-2 與 ISO 10993 皮膚接觸認證於一體，是 EPDM 密封條、汽車 ABS 塑件與電池組件黏接標竿。",
    badges: ["205 μm 紅膜 PET", "短期 200°C / 長期 100°C", "低 VOC / EN 45545-2", "EPDM 黏接主力"],
    quickSpecs: [
      { label: "總厚度（不含膜）", value: "205 μm（0.205 mm / 8.1 mils）", sub: "90% PCR 回收透明 PET + 增黏丙烯酸" },
      { label: "標誌性離型層", value: "PV0 紅色 MOPP 薄膜（80 μm）", sub: "另可選 PV1/PV2 棕格拉辛紙、PV4 白淋膜紙" },
      { label: "耐溫範圍", value: "短期 200°C / 長期 100°C / 最低 -40°C" },
      { label: "14 天剝離（N/cm）", value: "PC 14.0 / PVC 13.0 / SUS 11.8", sub: "PP 7.9 / PE 6.9 / PET 9.5 N/cm" },
      { label: "耐候與抗增塑劑", value: "耐濕 Very Good · 耐增塑劑/UV/化學 Good", sub: "靜剪 23°C & 40°C 均 Very Good" },
      { label: "權威認證矩陣", value: "UL 969 (MH 18055) · VDA 278 低 VOC · EN 45545-2 軌道交通 · ISO 10993 皮膚接觸" },
    ],
    highlightsHeading: "為什麼 EPDM 密封條、車用低 VOC 與軌道交通專案指定 tesa 4965",
    highlights: [
      {
        title: "認證體系業界領先，直接通過汽車/軌道交通/醫療門檻",
        body: "同時持有 UL 969、VDA 278 低 VOC、軌道交通阻燃 EN 45545-2（2R1+HL3）、皮膚接觸 ISO 10993 與空中巴士認證，大客戶稽核幾乎無阻礙。",
      },
      {
        title: "205 μm 厚 PET 阻隔層 + 增黏膠，EPDM 複膠主力",
        body: "適用於橡膠/EPDM 密封條自黏複合，耐增塑劑表現良好且長期耐溫 100°C，顯著延緩析油脫黏。",
      },
      {
        title: "即貼即用高初黏，短期可扛 200°C 製程",
        body: "對 PC、PVC、ABS、PP、PE 與金屬均提供高初始剝離，紅膜 PV0 易撕拉，高速圓刀亦可切換紙襯版本 PV1 / PV4。",
      },
    ],
    pitfallsHeading: "tesa 4965 選型避坑與對照",
    pitfalls: [
      {
        tag: "4965 vs 3M 9495LE",
        question: "tesa 4965 和 3M 9495LE 應該怎麼二選一？",
        answer:
          "4965 更厚（205 vs 170 μm）、短期耐溫更高（200 vs 149°C），自帶 VDA 278 低 VOC 與軌道交通阻燃且耐增塑劑評 Good，適合 EPDM、汽車與軌道交通專案；3M 9495LE 在 PP 剝離力（13.7 N/cm）和 7.1 kV 電氣耐壓上佔優。",
        keyPoint: "EPDM/低 VOC/軌道交通選 tesa 4965；極致 PP 剝離與 7.1 kV 耐壓選 3M 9495LE",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "對比 3M 9495LE",
      },
      {
        tag: "離型層選型",
        question: "模切廠高速圓刀一定要用紅膜 PV0 嗎？",
        answer:
          "紅膜 PV0（80 μm MOPP）手撕拉耳非常醒目且抗撕裂，適合人工產線撕膜；若遇到超小異形件高速圓刀模切、擔心紅膜彈跳移位，可依訂單要求切換格拉辛紙 PV1/PV2 或白淋膜紙 PV4。",
        keyPoint: "人工手撕選紅膜 PV0；精密高速圓刀可選紙襯 PV1 / PV4",
      },
    ],
    dieCutForms: ["EPDM 密封條背膠複捲", "汽車內飾/電池件模切", "帶紅膜易撕拉耳", "片裝/捲裝排廢"],
  },

  // -------------------------------------------------------------------------
  // #13 tesa 4972
  // -------------------------------------------------------------------------
  "tesa-4972": {
    officialName: "tesa® 4972 — 48 µm double-sided transparent PET film tape",
    title: "tesa 4972 超薄 48 μm 透明 PET 薄膜雙面膠",
    lead: "48 μm（0.048 mm）超薄透明 PET 薄膜基材增黏壓克力雙面膠，鋼 9.6 / PVC 9.4 / PC 8.6 N/cm 高剝離、短期 200°C / 長期 100°C 耐溫且通過 UL 969（MH18055）認證，專為 LCD 框體反射膜固定、銘板徽標與極窄間隙精密電子模切打造。",
    badges: ["48 μm 超薄 PET 膜", "短期 200°C / 長期 100°C", "鋼 9.6 / PVC 9.4 N/cm", "UL 969 (MH18055)"],
    quickSpecs: [
      { label: "結構與厚度", value: "48 μm（0.048 mm / 1.9 mils）透明 PET 膜", sub: "超薄聚酯薄膜基材 + 增黏壓克力膠黏劑" },
      { label: "離型層", value: "PV20 棕底藍標格拉辛 (71 μm) / PV43 白底藍標 PE 紙 (122 μm)", sub: "亦可選 PV0 棕紙、PV6 紅 MOPP 膜 (80 μm) 與 PV52 透明 PET (75 μm)" },
      { label: "耐溫與靜剪", value: "短期 200°C / 長期 100°C", sub: "23°C 與 40°C 靜態剪切均評級 Good" },
      { label: "14 天剝離（N/cm）", value: "鋼 9.6 / PVC 9.4 / PC 8.6", sub: "鋁 7.7 / PS 7.1 / PET 7.0 / ABS 6.5 / PP 4.8 / PE 3.5 N/cm" },
      { label: "力學與耐候", value: "拉伸 20 N/cm · 伸長 50% · 初黏 & 耐濕 Very Good", sub: "耐 UV 老化、耐化學與耐增塑劑均評級 Good" },
      { label: "權威認證", value: "UL 969 銘板與標籤系統認證（File MH18055）" },
    ],
    highlightsHeading: "為什麼 LCD 反射膜、銘板背膠與超薄消費電子選 tesa 4972",
    highlights: [
      {
        title: "0.048 mm 超薄厚度仍具備 9.6 N/cm 高剝離與極強初黏",
        body: "在僅 48 μm 的總厚下提供 Very Good 級初黏與高剝離，固定 LCD 框體反射膜、薄麥拉與窄邊框時幾乎不增加裝配台階高度。",
      },
      {
        title: "200°C/100°C 耐溫 + 耐濕 Very Good + PET 精密排廢",
        body: "PET 薄膜骨架提供 20 N/cm 拉伸強度，高速圓刀/平刀半斷排廢不拉伸不斷帶，且耐高濕老化表現優異。",
      },
      {
        title: "UL 969（MH18055）出口合規，多款 PV 離型層適配全自動工藝",
        body: "原廠持 UL 969 認證（MH18055）助力出口金屬/塑膠銘板與設備標籤過審，覆蓋格拉辛、PE 淋膜紙、紅 MOPP 與透明 PET 離型方案。",
      },
    ],
    pitfallsHeading: "tesa 4972 選型避坑與對照",
    pitfalls: [
      {
        tag: "超薄厚度邊界",
        question: "tesa 4972 能用於開孔 PU 海綿、粗孔 EVA 或 EPDM 密封條背膠嗎？",
        answer:
          "不能。4972 總厚僅 48 μm（含 PET 芯），單面膠層很薄，無法充分潤濕粗糙或開孔表面，也扛不住 EPDM 回彈。泡棉與 EPDM 請改用 205 μm 同膠系厚款 tesa 4965 或 3M 9495LE。",
        keyPoint: "泡棉 / EPDM / 粗糙面 → 改配 tesa 4965 或 3M 9495LE",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "查看 tesa 4965",
      },
      {
        tag: "260°C 回焊與低表面能限制",
        question: "tesa 4972 能過 260°C 無鉛回焊或重載黏接 PP/PE 外殼嗎？",
        answer:
          "不能。4972 短期耐溫上限為 200°C（長期 100°C），不滿足 260°C 過爐製程；對 PP/PE 的 14 天剝離為 4.8 / 3.5 N/cm（非 LSE 專攻膠）。過 260°C 回焊請選 tesa 8853，難黏 PP/PE 外殼請選 3M 9495LE。",
        keyPoint: "260°C 回焊 → tesa 8853 · 難黏 PP/PE → 3M 9495LE",
        relatedProductId: "tesa-8853",
        relatedProductLabel: "查看 tesa 8853",
      },
    ],
    dieCutForms: ["LCD 框體反射膜/麥拉超薄模切", "UL 969 金屬與塑膠銘板精密背膠", "超薄塑膠薄膜接駁與窄邊框條材"],
  },

  // -------------------------------------------------------------------------
  // #15 tesa 8853
  // -------------------------------------------------------------------------
  "tesa-8853": {
    officialName: "tesa® 8853 PV41 / PV40 — 50 µm translucent non-woven tape",
    title: "tesa 8853 超薄 50 μm 耐 260°C 回焊 FPC 雙面膠",
    lead: "專為 FPC 軟性電路板過無鉛回焊製程打造的 50 μm 超薄不織布膠帶，耐高溫格拉辛離型紙過爐後仍可輕鬆剝離無殘膠，對 PI 補強與 PET 麥拉均具優異附著力。",
    badges: ["50 μm 超薄不織布", "耐 260°C 無鉛回焊", "極低溢膠精密模切", "RoHS 合規"],
    quickSpecs: [
      { label: "總厚度（不含紙）", value: "50 μm（0.050 mm / 1.97 mils）", sub: "超薄不織布 + 耐高溫增黏丙烯酸" },
      { label: "耐高溫離型紙", value: "PV41 白色耐高溫格拉辛（86 μm / 100g）", sub: "過 260°C 爐後仍可無殘膠輕鬆撕離" },
      { label: "回焊耐溫", value: "最高 260°C（無鉛回焊製程）" },
      { label: "14 天剝離（N/cm）", value: "PC 6.9 / SUS 6.5 / PI 6.0 / PET 5.4", sub: "針對 FPC 聚醯亞胺 PI 優化" },
      { label: "模切表現", value: "極低溢膠 · 少邊緣起毛 · 高拉伸強度" },
      { label: "耐候與環保", value: "耐 UV & 耐濕 Very Good · 符合 RoHS" },
    ],
    highlightsHeading: "為什麼 FPC 軟性電路板過回焊首選 tesa 8853",
    highlights: [
      {
        title: "經受 260°C 無鉛回焊，離型紙不碳化易剝離",
        body: "PV41 耐高溫格拉辛紙在經過 SMT 回焊高溫曲線後不會發脆卡死，撕除不留殘膠，保障下游整機貼合良率。",
      },
      {
        title: "50 μm 超薄極低溢膠，對 PI 與 PET 強附著",
        body: "實測對 PI（聚醯亞胺）剝離達 6.0 N/cm、PET 達 5.4 N/cm，沖切極小異形件邊緣不溢膠不起毛。",
      },
      {
        title: "耐濕與耐 UV 雙 Very Good，電子長期服役穩定",
        body: "滿足消費電子、鏡頭模組與精密穿戴裝置在輕薄空間內的高可靠定位需求。",
      },
    ],
    pitfallsHeading: "tesa 8853 選型避坑與對照",
    pitfalls: [
      {
        tag: "8853 vs 8854",
        question: "同樣耐 260°C，什麼時候該選加厚的 tesa 8854？",
        answer:
          "空間極度受限且兩面光滑選 8853（50 μm）；如果表面有微粗糙度、需要更高剝離力（9.4–10.0 N/cm），或者兼顧細孔泡棉/毛氈黏接，升級 100 μm 的 tesa 8854。",
        keyPoint: "更高剝離或兼黏泡棉/毛氈 → 升級 tesa 8854（100 μm）",
        relatedProductId: "tesa-8854",
        relatedProductLabel: "對比 tesa 8854",
      },
      {
        tag: "不過回焊選型",
        question: "不需要過 260°C 錫爐，需要防拉伸 PET 載體高耐熱超薄膠怎麼選？",
        answer:
          "若無過回焊製程需求，麥拉與銘牌精密模切可選 tesa 4972（48 μm 超薄透明 PET，短期 200°C / 長期 100°C，UL 969 認證），防拉伸且排廢更挺。",
        keyPoint: "48 μm 防拉伸 PET（非回焊）→ 切換 tesa 4972",
        relatedProductId: "tesa-4972",
        relatedProductLabel: "對比 tesa 4972",
      },
    ],
    dieCutForms: ["FPC 補強板背膠模切", "SMT 過爐定位膠片", "高精度無溢膠異形小件", "捲裝/片裝排廢"],
  },

  // -------------------------------------------------------------------------
  // #16 tesa 8854
  // -------------------------------------------------------------------------
  "tesa-8854": {
    officialName: "tesa® 8854 — 100 µm double sided translucent non-woven tape",
    title: "tesa 8854 100 μm 耐回焊不織布雙面膠",
    lead: "tesa 8853 的雙倍厚度增強款，同樣耐 260°C 無鉛回焊、長期 80°C，剝離力躍升至 9.4–10.0 N/cm，兼顧 FPC 固定與電子細孔泡棉/毛氈模切貼合。",
    badges: ["100 μm 不織布", "短期 260°C / 長期 80°C", "PC 10.0 / SUS 9.4 N/cm", "適泡棉與毛氈固定"],
    quickSpecs: [
      { label: "總厚度（不含紙）", value: "100 μm（0.100 mm / 3.94 mils）", sub: "tesa 8853 的雙倍厚度，服貼更強" },
      { label: "耐高溫離型紙", value: "白色耐高溫格拉辛紙（71 μm）", sub: "過回焊後易剝離無殘膠" },
      { label: "耐溫性能", value: "短期/回焊 260°C · 長期 80°C" },
      { label: "14 天剝離（N/cm）", value: "PC 10.0 / 玻璃 9.8 / SUS 9.4 / ABS 8.2", sub: "PE 僅 3.8 N/cm（不推未處理 PE）" },
      { label: "耐候與初黏", value: "初黏 / 耐 UV / 耐濕 Very Good", sub: "23°C 靜剪 Good · 耐增塑劑 Medium" },
      { label: "適用場景", value: "FPC 固定 · 電子細孔 PU/EVA 墊片 · 毛氈/吸音棉" },
    ],
    highlightsHeading: "為什麼精密電子泡棉、毛氈與加厚 FPC 選 tesa 8854",
    highlights: [
      {
        title: "100 μm 膠量翻倍，剝離力飆升至 9.4–10.0 N/cm",
        body: "相比 8853（50 μm）提供更充沛的潤濕厚度，因應微粗糙金屬、玻璃、PC 外殼及細孔電子墊片更加從容。",
      },
      {
        title: "適用於泡棉與毛氈固定",
        body: "初黏力 Very Good，適用於揚聲器防塵棉、微型聲學棉、毛氈與 100 μm 控厚電子 EVA 墊黏接。",
      },
      {
        title: "相容 260°C 回焊與 80°C 長期熱環境",
        body: "71 μm 白色耐高溫格拉辛離型紙過爐後易剝離無殘膠，減少 SMT 產線返工。",
      },
    ],
    pitfallsHeading: "tesa 8854 選型避坑與對照",
    pitfalls: [
      {
        tag: "PE 與 EPDM 邊界",
        question: "8854 既然官方寫適泡棉，那 PE 泡棉和 EPDM 能用嗎？",
        answer:
          "不能一概而論。8854 實測對 PE 剝離僅 3.4/3.8 N/cm 且耐增塑劑僅 Medium，因此只推薦用於細孔 PU/EVA 泡棉；PE 泡棉請換 3M 9495LE / 9472LE，EPDM 請換 tesa 4965。",
        keyPoint: "PE 泡棉選 3M 9495LE / 9472LE；EPDM 選 tesa 4965",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "查看 3M 9495LE",
      },
    ],
    dieCutForms: ["FPC 過爐背膠", "細孔泡棉/毛氈薄型複合模切", "精密排廢切片"],
  },

  // -------------------------------------------------------------------------
  // #17 DIC 8800CH
  // -------------------------------------------------------------------------
  "dic-8800ch": {
    officialName: "DIC DAITAC® #8800CH（雙離型紙版 #8800CHW）",
    title: "DIC 8800CH 高強可再剝離雙面不織布膠帶",
    lead: "145 μm 迪愛生旗艦環保拆解與返工雙面膠：縱橫拉伸強度達 32 / 31 N/20mm 撕除不斷裂，經 60°C/90%RH × 7 天濕熱老化後無殘膠整條剝離，通過 UL 969 認證。",
    badges: ["145 μm 高強不織布", "縱橫抗拉 32/31 N/20mm", "60°C/90%RH 老化無殘膠", "UL 969 (MH12834)"],
    quickSpecs: [
      { label: "總厚度（不含紙）", value: "145 μm（0.145 mm）", sub: "白色高強纖維素不織布 + 丙烯酸" },
      { label: "離型紙", value: "印 DIC #8800CH 離型紙", sub: "可選雙離型紙版 #8800CHW" },
      { label: "180° 剝離（1h）", value: "SUS/ABS/HIPS 15.2 · PET 15.0 · PP 13.0", sub: "單位 N/20mm（約 6.5–7.6 N/cm）" },
      { label: "縱橫抗撕強度", value: "MD 32 / TD 31 N/20mm", sub: "近各向同性，整條撕除絕不斷裂" },
      { label: "濕熱返工實測", value: "60°C/90%RH×7d 後 SUS/ABS 無殘膠", sub: "40°C/1kg 靜剪 <1 mm/hr" },
      { label: "合規認證", value: "UL 969（MH12834）· RoHS 10 項", sub: "注意：非無鹵/非低 VOC 專款" },
    ],
    highlightsHeading: "為什麼 OA 印表機與環保拆解家電選用 DIC 8800CH",
    highlights: [
      {
        title: "MD 32 / TD 31 N/20mm 縱橫均衡抗拉，撕除不斷條",
        body: "普通不織布膠撕除時極易縱向分叉斷紙，8800CH 縱橫近各向同性的高強基材讓海綿與絕緣片可整片乾脆揭下。",
      },
      {
        title: "60°C/90%RH 濕熱老化 7 天仍無殘膠",
        body: "專為因應家電/OA 辦公設備歐盟 WEEE 拆解回收與售後維修返工設計，大幅減少殘膠清理人工。",
      },
      {
        title: "對髮絲紋鋼、ABS、PET、PP 剝離極其均衡",
        body: "145 μm 薄型機身兼顧高抗拉強度，並提供寬幅 1,060 mm 雙離型紙款 #8800CHW 方便異形套沖。",
      },
    ],
    pitfallsHeading: "DIC 8800CH 選型避坑與對照",
    pitfalls: [
      {
        tag: "8800CH vs tesa 4965",
        question: "需要售後可再剝離選 DIC 8800CH，還是耐高溫低 VOC 永久固定選 tesa 4965？",
        answer:
          "需要售後維修拆解、WEEE 回收無殘膠時優選 DIC 8800CH（145 μm，UL 969）；若工況需要 200°C/100°C 永久高剪切、VDA 278 低 VOC 報告或含油 EPDM 阻隔密封，則優選紅膜 PET 載體的 tesa 4965。",
        keyPoint: "無殘膠返工選 DIC 8800CH；永久耐熱 / 低 VOC / EPDM 選 tesa 4965",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "對比 tesa 4965",
      },
    ],
    dieCutForms: ["OA 印表機海綿緩衝墊背膠", "可維修蓋板/麥拉沖型", "雙離型紙（8800CHW）異形模切"],
  },

  // -------------------------------------------------------------------------
  // #18 皇冠 511
  // -------------------------------------------------------------------------
  "crown-ds511": {
    officialName: "皇冠高強度棉紙雙面膠帶 DS511（5 系列 / Series 5）",
    title: "皇冠 DS511 薄型高黏雙面棉紙膠帶（5 系列）",
    lead: "120 μm 薄型通用主力棉紙膠帶，長期耐溫 80°C（短期 100°C）、黏著力 ≥13 N/25mm、抗反彈抗翹曲，專為薄膜開關、銘板標牌、麥拉絕緣片與薄型泡棉大批量模切降本設計。",
    badges: ["120 ± 5 μm 薄型棉紙", "長期 80°C / 短期 100°C", "黏著力 ≥13 N/25mm", "薄型模切降本主力"],
    quickSpecs: [
      { label: "使用層厚度", value: "120 ± 5 μm（0.120 mm）", sub: "半透明棉紙 + 高性能油性壓克力膠" },
      { label: "耐溫性", value: "長期 80°C / 短期 100°C", sub: "高於 80–100°C 或貼 LSE 請升級皇冠 613" },
      { label: "剝離強度", value: "≥ 13 N/25mm（約 ≥ 5.2 N/cm）" },
      { label: "初黏與持黏", value: "初黏 ≤100 mm（滾球）· 持黏 ≥24 h（1 kg）" },
      { label: "離型與加工", value: "格拉辛/雙矽離型紙 · 沖切不溢膠、排廢俐落" },
      { label: "典型場景", value: "薄膜開關、家電/電子銘板、麥拉片、薄型 EVA/PU 泡棉" },
    ],
    highlightsHeading: "為什麼薄膜開關、銘板與薄型模切選皇冠 511",
    highlights: [
      {
        title: "120 μm 薄型低增厚，兼顧貼合平整與抗反彈",
        body: "相比 160 μm 厚棉紙膠更輕薄緊湊，貼合薄膜開關、薄金屬銘板與麥拉絕緣片不顯厚重，折彎曲面抗翹邊表現穩定。",
      },
      {
        title: "油性壓克力強初黏，沖切不溢膠、排廢高效",
        body: "滾球初黏 ≤100 mm、持黏 ≥24 h，對金屬、ABS、紙品、皮革與細孔薄 EVA/PU 泡棉黏附可靠，適合高速模切排廢出貨。",
      },
      {
        title: "成熟品管體系，大批量降本交期穩",
        body: "常備寬幅原捲庫存，支援分條貼合、整版半斷排廢、加寬易撕邊與捲裝/散片交付，大幅降低大批量輔料成本。",
      },
    ],
    pitfallsHeading: "皇冠 511 選型避坑與對照",
    pitfalls: [
      {
        tag: "511 vs 613",
        question: "遇到 100–120°C 發熱部位、需要厚膠填縫或黏 PP/PE 塑殼，511 行不行？",
        answer:
          "不行。皇冠 511 為 120 μm、長期耐溫 80°C 且非低表面能專款。遇到 80–120°C 較高溫、粗糙泡棉需要 160 μm 膠厚，或 PP/PE 等低表面能表面，請升級皇冠 613（160 μm / 120°C / 適配 LSE）。",
        keyPoint: "中高溫 / 厚膠填縫 / PP·PE 表面 → 升級皇冠 613",
        relatedProductId: "crown-ds613",
        relatedProductLabel: "查看皇冠 613",
      },
      {
        tag: "出口 UL 認證專案",
        question: "歐美客戶要求圖面必須帶 UL 969 檔案號怎麼選？",
        answer:
          "皇冠 511 未單列 UL 969 檔案號；若終端強制查驗 UL 969 編號，請切換 DIC 8800CH（145 μm 不織布，UL 969）、tesa 4972（48 μm PET，UL 969）或 tesa 4965。",
        keyPoint: "強制 UL 969 → 選用 DIC 8800CH、tesa 4972 或 tesa 4965",
        relatedProductId: "dic-8800ch",
        relatedProductLabel: "查看 DIC 8800CH",
      },
    ],
    dieCutForms: ["薄膜開關與銘板標牌背膠", "薄型 EVA/PU 泡棉與麥拉複膠", "圓點/方片捲裝或整版半斷排廢"],
  },

  // -------------------------------------------------------------------------
  // #19 皇冠 613
  // -------------------------------------------------------------------------
  "crown-ds613": {
    officialName: "皇冠高強度棉紙雙面膠帶 DS613（6 系列 / Series 6 — 適配 LSE 低表面能）",
    title: "皇冠 DS613 耐溫 120°C 低表面能棉紙雙面膠（6 系列）",
    lead: "160 μm 高階棉紙雙面膠主力，耐溫升至 120°C 且適配 LSE 低表面能表面，兼顧強黏、耐熱與高性價比替代成本優勢。",
    badges: ["160 ± 5 μm 棉紙", "耐溫 120°C", "適配 LSE 低表面能", "中高階替代主力"],
    quickSpecs: [
      { label: "使用層厚度", value: "160 ± 5 μm（0.160 mm）", sub: "半透明棉紙 + 耐溫 LSE 丙烯酸膠" },
      { label: "耐溫性", value: "120°C", sub: "比 5 系列提高 40°C，覆蓋青稞紙 105°C 等級" },
      { label: "黏著力", value: "≥ 15 N/25mm（≥ 6.0 N/cm）" },
      { label: "初黏與持黏", value: "初黏 ≤100 mm（滾球）· 持黏 ≥24 h" },
      { label: "表面能適配", value: "適配 LSE 低表面能表面", sub: "可作為 PP/PE 塑殼與 PE 泡棉降本方案" },
      { label: "交付形態", value: "沖型模切 / 泡棉與青稞紙複膠 / 捲裝片裝排廢" },
    ],
    highlightsHeading: "為什麼中高溫與低表面能高性價比替代首選皇冠 613",
    highlights: [
      {
        title: "120°C 耐溫直接覆蓋 105°C 青稞紙與中高溫家電",
        body: "相比 80°C 的 511 提升整整 40°C（且膠厚達 160 μm），從容因應電池包、電源供應器、馬達周邊與電梯/家電發熱部位貼裝。",
      },
      {
        title: "適配 LSE 表面，用於 PP/PE 與 PE 泡棉降本",
        body: "預算不便全線使用 3M 9495LE 時，皇冠 613 是工廠最成熟的 LSE 降本替代方案（大貨前建議寄樣實測剝離）。",
      },
      {
        title: "經矽膠處理劑預處理後亦可做經濟型矽膠腳墊背膠",
        body: "兼顧 120°C 耐熱與抗翹曲，配合矽膠處理劑可顯著降低中溫防滑矽膠腳墊的綜合單價。",
      },
    ],
    pitfallsHeading: "皇冠 613 選型避坑與對照",
    pitfalls: [
      {
        tag: "EPDM 析油邊界",
        question: "皇冠 613 既然適配 LSE，能用來貼戶外 EPDM 密封條嗎？",
        answer:
          "不建議。613 為棉紙基材無 PET 防油阻隔膜，遇到含操作油的 EPDM 橡膠長期熱老化易滲透軟化。EPDM 請選帶 PET 阻隔層的 tesa 4965 或 3M 9495LE。",
        keyPoint: "EPDM 泡棉 → 切換 tesa 4965 或 3M 9495LE",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "查看 tesa 4965",
      },
    ],
    dieCutForms: ["泡棉/青稞紙/麥拉複膠沖型", "捲裝/片裝半斷排廢", "加寬易撕拉手"],
  },

};
