import type {
  ProductBrand,
  ProductGroupCopy,
  ProductGroupId,
  ProductMetaCopy,
} from "@/types/product";

export type ProductCatalogLocale = {
  brands: Record<ProductBrand, string>;
  groups: Record<ProductGroupId, ProductGroupCopy>;
  products: Record<string, ProductMetaCopy>;
};

export const CATALOG_LOCALE_ZH: ProductCatalogLocale = {
  brands: {
    "3M": "3M",
    tesa: "tesa",
    DIC: "DIC",
    crown: "皇冠",
    "die-cut": "模切材料",
  },
  groups: {
    "tissue-nonwoven-tapes": {
      name: "棉纸 / 无纺布双面胶带",
      shortName: "棉纸/无纺布胶带",
      description:
        "3M、tesa、DIC、皇冠 8 款棉纸与无纺布薄双面胶，主打防拉伸复胶、高初粘与可再剥离返工。",
    },
    "transfer-tapes": {
      name: "无基材转移胶",
      shortName: "无基材转移胶",
      description:
        "3M 200MP 与 300LSE 无基材纯胶膜（2 mil / 5 mil），零增厚超薄贴合、强润湿咬花塑壳与薄膜开关。",
    },
    "film-tapes": {
      name: "PET 薄膜双面胶",
      shortName: "PET 薄膜双面胶",
      description:
        "3M 与 tesa 4 款 PET 薄膜载体双面胶，覆盖 48 μm 超薄至 205 μm 重载，高尺寸稳定性、防渗胶与精准排废。",
    },
    "foam-tapes": {
      name: "泡棉双面胶",
      shortName: "泡棉双面胶",
      description:
        "tesa 4952、3M 1600T、3M 4026 原厂成品泡棉双面胶带，兼顾减震填缝、挂装固定与室内外密封。",
    },
    "vhb-tapes": {
      name: "VHB 结构胶带",
      shortName: "VHB 结构胶带",
      description:
        "3M VHB 4 大胶系结构胶带（0.4–1.6 mm）：4905/4910（透明实心）、4920–4950（硬质高强）、4926–4956（4941 抗塑剂）、5915–5962（5952 粉体涂装），替代铆钉焊接。",
    },
    "nano-gel-tapes": {
      name: "可移凝胶胶带",
      shortName: "可移凝胶胶带",
      description:
        "透明可水洗无痕纳米凝胶双面胶，适配玻璃、瓷砖、光滑金属与亚克力室内可移固定。",
    },
    "functional-tapes": {
      name: "高温、导热与保护膜",
      shortName: "高温/导热/保护膜",
      description:
        "导热双面胶、PET 茶/绿高温胶带、3M 8992、美纹纸胶贴与 PET 表面保护膜。",
    },
    "die-cut-materials": {
      name: "泡棉、硅胶与功能模切件",
      shortName: "泡棉/硅胶/模切件",
      description:
        "EVA / PE / PU / EPDM 泡棉、硅胶垫、青稞纸、麦拉片 7 类基材（无胶/单双面背胶）及工业吸油棉。",
    },
  },
  products: {
    "3m-9448a": {
      name: "3M 9448A",
      shortDesc:
        "150 μm 白色棉纸丙烯酸双面胶，模切与泡棉复胶通用主力（含黑款 9448AB）",
      keySpec: "0.15 mm · 白棉纸 · 150°C/70°C",
    },
    "3m-9080a": {
      name: "3M 9080A",
      shortDesc:
        "150 μm 透明高初粘棉纸双面胶，70°C 静剪切 10,000+ min 抗高温滑移",
      keySpec: "0.15 mm · 70°C 抗滑移",
    },
    "3m-55236": {
      name: "3M 55236",
      shortDesc: "120 μm 较薄棉纸高剥离双面胶，兼顾泡棉与 PP 等塑料粘接",
      keySpec: "0.12 mm · 较薄棉纸 · 150°C/70°C",
    },
    "tesa-8853": {
      name: "tesa 8853",
      shortDesc: "50 μm 超薄耐 260°C 回流焊无纺布双面胶，FPC 高温制程定位主力",
      keySpec: "0.05 mm · 260°C 回流焊",
    },
    "tesa-8854": {
      name: "tesa 8854",
      shortDesc:
        "100 μm 耐 260°C 回流焊无纺布双面胶，兼顾 FPC 与电子泡棉/毛毡固定",
      keySpec: "0.10 mm · 260°C 回流焊",
    },
    "dic-8800ch": {
      name: "DIC 8800CH",
      shortDesc:
        "145 μm 高强纵横均衡无纺布双面胶，UL 969，60°C 湿热老化后仍可整条返工",
      keySpec: "0.145 mm · 可返工无纺布 · UL 969",
    },
    "crown-ds511": {
      name: "皇冠 DS511",
      shortDesc:
        "120 μm 薄型高粘棉纸双面胶（长耐 80°C / 短耐 100°C），铭牌、薄膜开关、麦拉与薄型泡棉经济冲型",
      keySpec: "0.12 mm · 80°C 薄型经济主力",
    },
    "crown-ds613": {
      name: "皇冠 DS613",
      shortDesc:
        "160 μm 国产耐高温棉纸双面胶（厂家标称 120°C，长期工况须实测），适用低表面能材料与高要求冲型",
      keySpec: "0.16 mm · 标称 120°C 耐温 LSE",
    },
    "3m-467mp": {
      name: "3M 467MP",
      shortDesc:
        "0.058 mm (2.3 mil) 无基材 200MP 转移胶，UL 969/746C，光滑金属与薄膜开关标杆",
      keySpec: "0.058 mm (2.3 mil) · 200MP · 204°C/149°C",
    },
    "3m-468mp": {
      name: "3M 468MP",
      shortDesc:
        "0.132 mm (5.2 mil) 加厚无基材 200MP 转移胶，适合微纹金属、粗糙高能面与高耐压",
      keySpec: "0.132 mm (5.2 mil) · 200MP · 204°C/149°C",
    },
    "3m-9471le": {
      name: "3M 9471LE",
      shortDesc:
        "0.058 mm (2.3 mil) 无基材 300LSE 转移胶，光滑 PP/PE 及轻油金属超薄粘接",
      keySpec: "0.058 mm (2.3 mil) · 300LSE · 149°C/93°C",
    },
    "3m-9472le": {
      name: "3M 9472LE",
      shortDesc:
        "0.132 mm (5.2 mil) 加厚无基材 300LSE 转移胶，咬花 PP/PE、粗糙喷粉件与强磁铁粘接",
      keySpec: "0.132 mm (5.2 mil) · 300LSE · 149°C/93°C",
    },
    "3m-9495le": {
      name: "3M 9495LE",
      shortDesc:
        "0.17 mm PET 基材 300LSE 双面胶，防拉伸易模切，低表面能塑壳与泡棉复胶旗舰",
      keySpec: "0.17 mm · 300LSE 带 PET 芯 · UL 969",
    },
    "3m-9495mp": {
      name: "3M 9495MP",
      shortDesc:
        "0.145 mm (5.7 mil) PET 基材 200MP 双面胶，高尺寸稳定性、7.8 kV 高耐压、长期耐温 121°C",
      keySpec: "0.145 mm (5.7 mil) · 200MP 带 PET · 7.8 kV / 121°C",
    },
    "tesa-4965": {
      name: "tesa 4965",
      shortDesc:
        "205 μm 透明 PET 增粘丙烯酸（红膜），UL 969/低 VOC/EN 45545-2，EPDM 与难粘面主力",
      keySpec: "0.205 mm · 红膜 PET · 200°C/100°C",
    },
    "tesa-4972": {
      name: "tesa 4972",
      shortDesc:
        "48 μm 超薄透明 PET 薄膜双面胶，UL 969 认证、耐温 200°C/100°C，专为 LCD 反射膜、铭牌与精密电子模切打造",
      keySpec: "0.048 mm · 超薄透明 PET · 200°C/100°C",
    },
    "tesa-4952": {
      name: "tesa 4952",
      shortDesc:
        "1.15 mm 白色闭孔 PE 泡棉双面胶，LGA 镜面安装认证，户外耐候与建筑饰条固定",
      keySpec: "1.15 mm · 闭孔 PE 泡棉 · 80°C",
    },
    "3m-1600t": {
      name: "3M 1600T",
      shortDesc:
        "1.1 / 0.8 mm 闭孔 PE 泡棉双面胶（白/灰），室内外通用挂钩、饰条与减震填充",
      keySpec: "1.1 / 0.8 mm · 闭孔 PE · 82°C/70°C",
    },
    "3m-4026": {
      name: "3M 4026",
      shortDesc:
        "1.6 mm 开孔聚氨酯泡棉高温高剪切双面胶（短期 193°C；100 h 实验室静剪 750 g @ 93°C），限室内或遮蔽环境",
      keySpec: "1.6 mm · 开孔 PU · 193°C/104°C",
    },
    "3m-vhb-clear": {
      name: "3M VHB 4905 / 4910（透明实心）",
      shortDesc:
        "0.5 / 1.0 mm 全透明实心丙烯酸结构胶带（4905 / 4910），玻璃、亚克力与导光结构隐形粘接",
      keySpec: "0.5 / 1.0 mm · 4905 / 4910 透明实心 · 149°C/93°C",
    },
    "3m-vhb-white": {
      name: "3M VHB 4950 系列（白色高强）",
      shortDesc:
        "0.4 / 0.6 / 1.1 mm 白色硬质通用丙烯酸泡棉胶带（4920 / 4930 / 4950），高正拉与剥离替代铆焊",
      keySpec: "0.4–1.1 mm · 4920 / 4930 / 4950 白色硬质",
    },
    "3m-vhb-gray": {
      name: "3M VHB 4941 系列（灰服帖抗塑）",
      shortDesc:
        "0.4 / 0.6 / 1.1 / 1.6 mm 灰色服帖丙烯酸泡棉胶带（4926 / 4936 / 4941 / 4956），核心特长抗软质 PVC 增塑剂",
      keySpec: "0.4–1.6 mm · 4926–4956 抗 PVC 增塑剂",
    },
    "3m-vhb-black": {
      name: "3M VHB 5952 系列（黑粉体涂装）",
      shortDesc:
        "0.4 / 0.6 / 1.1 / 1.6 mm 黑色极服帖改性丙烯酸胶带（5915 / 5925 / 5952 / 5962），针对喷粉件与中表面能（MSE）塑料（PP/PE 需底涂）",
      keySpec: "0.4–1.6 mm · 5915–5962 黑色喷粉专用",
    },
    "nano-gel-tape": {
      name: "纳米胶",
      shortDesc:
        "0.5–3.0 mm 透明可水洗无痕凝胶双面胶（丙烯酸/PU），光滑室内面可移固定",
      keySpec: "0.5–3.0 mm · 可水洗无痕",
    },
    "thermal-tape": {
      name: "导热双面胶",
      shortDesc:
        "0.15–0.50 mm 玻纤增强陶瓷导热双面胶，0.8–1.5 W/m·K，可选 UL 94 V-0",
      keySpec: "0.15–0.50 mm · 0.8–1.5 W/m·K · 可选 V-0",
    },
    "pet-amber-high-temp-tape": {
      name: "PET 茶色高温胶带",
      shortDesc:
        "0.05–0.08 mm 茶色聚酯硅胶高温胶带（200°C × 30 min 工艺遮蔽；130°C 长期，IEC Class B 薄膜，UL 510A 可选；非 260°C PI）",
      keySpec: "0.05–0.08 mm · 茶色 PET 硅胶 · 200°C (30 min)",
    },
    "pet-green-high-temp-tape": {
      name: "PET 绿色高温胶带",
      shortDesc:
        "0.06–0.10 mm 绿色聚酯硅胶高温胶带（200°C × 30 min 烘烤遮蔽），喷粉、电镀与阳极氧化主力",
      keySpec: "0.06–0.10 mm · 绿 PET 硅胶 · 200°C (30 min)",
    },
    "3m-8992": {
      name: "3M 8992",
      shortDesc:
        "0.082 mm 暗绿 PET 硅胶高温遮蔽带（-50~204°C，含带离型膜模切款 8992L）",
      keySpec: "0.082 mm · 暗绿 PET · -50~204°C",
    },
    "masking-tape": {
      name: "美纹纸胶贴",
      shortDesc:
        "常温 80°C / 中温 120°C / 高温 180°C 皱纹纸模切贴片，喷涂防掉漆与曲面遮蔽",
      keySpec: "0.13–0.16 mm · 80/120/180°C · 零硅油",
    },
    "pet-protective-film": {
      name: "PET 保护膜",
      shortDesc:
        "单/双/三层 PET 表面保护膜（硅胶/丙烯酸/PU 胶系，1–150 g/25mm 粘性谱，可选双抗防静电）",
      keySpec: "0.05–0.125 mm · 1–150 g/25mm · 可选双面防静电 ESD",
    },
    "eva-foam": {
      name: "EVA 泡棉",
      shortDesc:
        "闭孔交联 EVA 缓冲垫材，38°–70° 硬度可选，支持阻燃 HF-1/V-0 与防静电/导电",
      keySpec: "0.5–10 mm · 38°–70° Shore C · 可选阻燃/ESD",
    },
    "pe-foam": {
      name: "PE 泡棉",
      shortDesc:
        "XPE / IXPE 闭孔交联聚乙烯泡棉，极低吸水率、超薄 0.15 mm 防水密封垫优选",
      keySpec: "0.15–10 mm · IXPE/XPE · 闭孔防水",
    },
    "pu-foam": {
      name: "PU 泡棉",
      shortDesc:
        "工业开孔/网状爆破/高密度聚氨酯海绵，防尘、吸音与过滤专用（10–80 PPI）",
      keySpec: "1–10 mm · 开孔海绵 · 10–80 PPI",
    },
    "epdm-foam": {
      name: "EPDM 泡棉",
      shortDesc:
        "闭孔/半闭孔三元乙丙橡胶泡棉，-40~120°C 户外耐臭氧、耐 UV、防水密封主力",
      keySpec: "1–10 mm · -40~120°C · 户外耐候",
    },
    "silicone-pad": {
      name: "硅胶垫",
      shortDesc:
        "固态硫化硅橡胶片材与脚垫，Shore A 30°–70°、-60~200°C、食品级与可选 UL 94 V-0",
      keySpec: "0.3–10 mm · -60~200°C · 需硅胶处理剂",
    },
    "fish-paper": {
      name: "青稞纸",
      shortDesc:
        "绝缘钢纸/青稞纸，0.13–0.50 mm，UL Class A 105°C，锂电池正极面垫与绝缘隔片",
      keySpec: "0.13–0.50 mm · UL 94 V-0 可选 · 105°C",
    },
    "mylar-pet-film": {
      name: "麦拉片",
      shortDesc:
        "BOPET 绝缘薄膜（透明/乳白/哑黑/阻燃 VTM-0），高击穿电压与 3D 压痕折弯绝缘件",
      keySpec: "0.05–0.35 mm · 130°C Class B · 可选 VTM-0",
    },
    "oil-absorbing-felt": {
      name: "吸油棉",
      shortDesc:
        "熔喷 PP / 针刺 PET 工业模切吸油与储油棉（150–600 g/m²），电机储油环与滴油过滤",
      keySpec: "1–5 mm · 150–600 g/m² · 储油/吸油",
    },
  },
};
