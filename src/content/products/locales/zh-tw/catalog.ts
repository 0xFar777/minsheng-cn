import type { ProductCatalogLocale } from "@/content/products/locales/zh/catalog";

export const CATALOG_LOCALE_ZH_TW: ProductCatalogLocale = {
  brands: {
    "3M": "3M",
    tesa: "tesa",
    DIC: "DIC",
    crown: "皇冠",
    "die-cut": "模切材料",
  },
  groups: {
    "tissue-nonwoven-tapes": {
      name: "棉紙 / 不織布雙面膠帶",
      shortName: "棉紙 / 不織布",
      description:
        "涵蓋 3M、tesa、DIC、皇冠 8 款原廠不織布與棉紙雙面膠，主打泡棉背膠、銘板與通用模切。",
    },
    "transfer-tapes": {
      name: "無基材轉移膠",
      shortName: "無基材轉移膠",
      description:
        "3M 200MP（467MP/468MP）與 300LSE（9471LE/9472LE）純膠膜，專攻金屬銘板、薄膜開關與低表面能塑膠。",
    },
    "film-tapes": {
      name: "PET 薄膜雙面膠",
      shortName: "PET 薄膜",
      description:
        "高抗拉尺寸穩定 PET 薄膜雙面膠，含 3M 9495LE/9495MP 與 tesa 4965/4972。",
    },
    "foam-tapes": {
      name: "泡棉雙面膠",
      shortName: "泡棉雙面膠",
      description:
        "閉孔 PE 泡棉（tesa 4952、3M 1600T）與耐高溫開孔 PU 泡棉（3M 4026），填縫緩衝、鏡面與飾條固定主力。",
    },
    "vhb-tapes": {
      name: "VHB 結構膠帶",
      shortName: "VHB 結構膠",
      description:
        "3M VHB 透明、白色、灰色、黑色 4 大色系結構膠帶，涵蓋 0.4–1.6 mm 多檔厚度（4910/4930/4950/4941/5952）。",
    },
    "nano-gel-tapes": {
      name: "可移凝膠膠帶",
      shortName: "奈米凝膠",
      description:
        "0.5–3.0 mm 透明可水洗壓克力與 PU 奈米凝膠，光滑室內面無殘膠重複貼附。",
    },
    "functional-tapes": {
      name: "高溫、導熱與保護膜",
      shortName: "高溫 / 導熱 / 保護膜",
      description:
        "導熱雙面膠、PET 茶/綠高溫與 3M 8992 遮蔽、三檔美紋紙及單/雙/三層 PET 保護膜。",
    },
    "die-cut-materials": {
      name: "泡棉、矽膠與功能模切件",
      shortName: "模切材料件",
      description:
        "EVA、PE、PU、EPDM 泡棉、矽膠墊、青稞紙、麥拉片及吸油棉，支援無膠裸片與原廠背膠一體沖型。",
    },
  },
  products: {
    "3m-9448a": { name: "3M 9448A", keySpec: "0.15 mm · 白棉紙 · 150°C/70°C", shortDesc: "高性價比通用壓克力棉紙雙面膠，適合銘板與 EVA/PU 泡棉大批量背膠。" },
    "3m-9080a": { name: "3M 9080A", keySpec: "0.15 mm · 70°C 抗滑移", shortDesc: "高初黏棉紙雙面膠，70°C 靜剪切 10,000+ min，適合發熱機殼與泡棉背膠。" },
    "3m-55236": { name: "3M 55236", keySpec: "0.12 mm · 較薄棉紙 · 150°C/70°C", shortDesc: "120 μm 較薄高剝離棉紙雙面膠，兼顧泡棉與 PP 等塑膠黏接。" },
    "3m-467mp": { name: "3M 467MP", keySpec: "0.06 mm (2 mil) · 200MP · 204°C/149°C", shortDesc: "2 mil 行業標竿 200MP 無基材轉移膠，金屬銘板與薄膜開關首選。" },
    "3m-468mp": { name: "3M 468MP", keySpec: "0.13 mm (5 mil) · 200MP · 204°C/149°C", shortDesc: "5 mil 加厚 200MP 純膠膜，適合拉絲紋理金屬、高溫銘板與高耐壓絕緣。" },
    "3m-9471le": { name: "3M 9471LE", keySpec: "0.058 mm (2 mil) · 300LSE · 149°C/93°C", shortDesc: "2 mil 300LSE 低表面能轉移膠，免底塗直攻光滑 PP/PE 塑膠與微油金屬面。" },
    "3m-9495le": { name: "3M 9495LE", keySpec: "0.17 mm · 300LSE 帶 PET 芯 · UL 969", shortDesc: "300LSE 帶 PET 載體旗艦雙面膠，PP/PE/EPDM 黏接與精密模切排廢利器。" },
    "3m-9495mp": { name: "3M 9495MP", keySpec: "0.14 mm · 200MP 帶 PET · 7.8 kV / 121°C", shortDesc: "帶 PET 載體的 200MP 高溫雙面膠，7.8 kV 高耐壓且尺寸極穩。" },
    "3m-9472le": { name: "3M 9472LE", keySpec: "0.132 mm (5 mil) · 300LSE · 149°C/93°C", shortDesc: "5 mil 加厚 300LSE 轉移膠，專攻咬花 PP/PE 塑殼、噴粉漆面與強磁鐵黏接。" },
    "tesa-4952": { name: "tesa 4952", keySpec: "1.15 mm · 閉孔 PE 泡棉 · 80°C", shortDesc: "LGA 鏡面安裝認證白色閉孔 PE 泡棉雙面膠，戶外防水耐 UV 飾條主力。" },
    "tesa-4965": { name: "tesa 4965", keySpec: "0.205 mm · 紅膜 PET · 200°C/100°C", shortDesc: "德莎經典紅膜 PET 雙面膠，UL 969、低 VOC 與軌交認證，EPDM 與難黏面主力。" },
    "tesa-4972": { name: "tesa 4972", keySpec: "0.048 mm · 超薄透明 PET · 200°C/100°C", shortDesc: "48 μm 超薄透明 PET 薄膜雙面膠，UL 969 認證、耐溫 200°C/100°C，專為 LCD 反射膜、銘板與精密電子模切打造。" },
    "tesa-8853": { name: "tesa 8853", keySpec: "0.05 mm · 超薄不織布 · 耐 260°C 回焊", shortDesc: "50 μm 超薄不織布雙面膠，專為 FPC 軟板過無鉛回焊爐設計。" },
    "tesa-8854": { name: "tesa 8854", keySpec: "0.10 mm · 高溫不織布 · 耐 260°C 回焊", shortDesc: "100 μm 耐高溫不織布膠帶，兼顧 FPC 固定與電子泡棉/毛氈黏貼。" },
    "dic-8800ch": { name: "DIC 8800CH", keySpec: "0.145 mm · 可返工不織布 · UL 969", shortDesc: "縱橫高強均衡不織布雙面膠，60°C 濕熱老化後仍可整條無殘膠返工。" },
    "crown-ds511": { name: "皇冠 511", keySpec: "0.12 mm · 80°C 薄型經濟主力", shortDesc: "120 μm 薄型高黏棉紙雙面膠，薄膜開關、銘板、麥拉與薄型 EVA/PU 泡棉大批量降本主力。" },
    "crown-ds613": { name: "皇冠 613", keySpec: "0.16 mm · 120°C 耐溫 LSE", shortDesc: "120°C 耐高溫棉紙雙面膠，適用低表面能材料與高要求沖型。" },
    "eva-foam": { name: "EVA 泡棉", keySpec: "無膠/單雙面背膠 · 38°–70°", shortDesc: "閉孔 EVA 防震防滑模切墊片，支援無膠裸片及原廠單/雙面背膠沖型。" },
    "pe-foam": { name: "PE 泡棉", keySpec: "無膠/單雙面背膠 · IXPE/XPE", shortDesc: "細閉孔 IXPE/XPE 防水密封與隔熱墊片，低表面能須配專屬背膠。" },
    "pu-foam": { name: "PU 泡棉", keySpec: "無膠/單雙面背膠 · 防塵吸音", shortDesc: "透氣開孔聚氨酯吸音棉、防塵濾網與軟緩衝墊（明確區別於 PORON）。" },
    "epdm-foam": { name: "EPDM 泡棉", keySpec: "無膠/單雙面背膠 · 戶外耐候", shortDesc: "戶外汽車與機櫃耐候防水密封 EPDM 泡棉墊圈，低表面能專配高階膠系。" },
    "silicone-pad": { name: "矽膠墊", keySpec: "無膠/處理劑背膠 · -60~200°C", shortDesc: "耐高溫 UL 94 V-0 矽膠防滑減震墊，支援裸片、處理劑預處理背膠或矽膠 AB 膠。" },
    "fish-paper": { name: "青稞紙", keySpec: "無膠/單雙面背膠 · 105°C 絕緣", shortDesc: "硫化纖維青稞紙電氣絕緣墊與鋰電池隔片，支援無膠與多款原廠背膠。" },
    "mylar-pet-film": { name: "麥拉片", keySpec: "無膠/單雙面背膠 · 高擊穿絕緣", shortDesc: "高耐壓 BOPET 麥拉絕緣片（透明/黑/乳白），電源、馬達與 3D 折彎絕緣件主力。" },
    "3m-1600t": { name: "3M 1600T", keySpec: "1.1 / 0.8 mm · 閉孔 PE · 82°C/70°C", shortDesc: "走量最廣的室內外通用白/灰閉孔 PE 泡棉膠，適掛鉤、飾條與銘板。" },
    "3m-4026": { name: "3M 4026", keySpec: "1.6 mm · 開孔 PU · 193°C/104°C", shortDesc: "搭載 3M 100 號高溫壓克力膠的室內高剪切聚氨酯泡棉膠（93°C 靜剪 750 g）。" },
    "3m-vhb-clear": { name: "3M VHB 透明結構膠帶", keySpec: "0.5–1.0 mm · 4905 / 4910 透明實心 · 149°C/93°C", shortDesc: "0.5 / 1.0 mm 高透明無氣泡實心結構膠（4905 / 4910），玻璃、壓克力與 PC 隱形永久黏接首選。" },
    "3m-vhb-white": { name: "3M VHB 白色結構膠帶", keySpec: "0.4–1.1 mm · 4920 / 4930 / 4950 白色硬質", shortDesc: "0.4 / 0.6 / 1.1 mm 白色硬質高強泡棉膠（4920 / 4930 / 4950），剝離 44 N/cm、正拉最高 1,100 kPa 替代鉚焊。" },
    "3m-vhb-gray": { name: "3M VHB 灰色結構膠帶", keySpec: "0.4–1.6 mm · 4926–4956 抗軟 PVC 增塑劑", shortDesc: "0.4–1.6 mm 服貼灰 VHB（4926 / 4936 / 4941 / 4956），專治軟質 PVC 增塑劑遷移，具 UL 746C 與 EN 45545 背書。" },
    "3m-vhb-black": { name: "3M VHB 黑色結構膠帶", keySpec: "0.4–1.6 mm · 5915–5962 黑色噴粉專攻", shortDesc: "0.4–1.6 mm 改性壓克力黑色極服貼 VHB（5915 / 5925 / 5952 / 5962），免底塗直攻已噴粉外殼與中低表面能塑膠。" },
    "nano-gel-tape": { name: "奈米膠", keySpec: "0.5–3.0 mm · 高透可水洗 · 無痕可移", shortDesc: "壓克力/軟 PU 透明可水洗凝膠貼片，光滑室內面無殘膠重複使用。" },
    "thermal-tape": { name: "導熱雙面膠", keySpec: "0.15–0.50 mm · 0.8–1.5 W/m·K · 可選 V-0", shortDesc: "玻纖網增強陶瓷導熱雙面膠，LED 燈條、散熱片與 M.2 SSD 高性價比主力。" },
    "pet-amber-high-temp-tape": { name: "PET 茶色高溫膠帶", keySpec: "0.05–0.08 mm · 有機矽膠 · 200°C", shortDesc: "琥珀茶色 PET 矽膠高溫帶，適 ≤200°C 烤漆與電芯固定（非 260°C PI 金手指）。" },
    "pet-green-high-temp-tape": { name: "PET 綠色高溫膠帶", keySpec: "0.06–0.10 mm · 綠 PET 矽膠 · 200–220°C", shortDesc: "高對比度綠色 PET 矽膠遮蔽帶，噴粉、陽極氧化與 PCB 電鍍批量主力。" },
    "3m-8992": { name: "3M 8992", keySpec: "0.082 mm · 暗綠 PET · -50~204°C", shortDesc: "3M 航空級高抗拉（99.8 N/cm）暗綠矽膠遮蔽帶，8992L 原廠自帶離型膜。" },
    "masking-tape": { name: "美紋紙膠貼", keySpec: "0.13–0.16 mm · 80/120/180°C · 零矽油", shortDesc: "三檔耐溫皺紋紙噴漆遮蔽貼片，鎖漆不掉皮且完全無矽油縮孔風險。" },
    "pet-protective-film": { name: "PET 保護膜", keySpec: "0.05–0.125 mm · 1–150 g · 可選雙抗 ESD", shortDesc: "無塵室模切單/雙/三層 PET 保護膜（矽膠/壓克力/PU），附一體拉耳。" },
    "oil-absorbing-felt": { name: "吸油棉", keySpec: "1–5 mm · 熔噴 PP / 針刺 PET 儲油氈", shortDesc: "疏水高吸油熔噴 PP（12–20×）與耐 150°C 不掉毛針刺 PET 馬達儲油環定制。" },
  },
};
