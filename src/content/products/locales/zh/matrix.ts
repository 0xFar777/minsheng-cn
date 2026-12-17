import type { MatrixTagId } from "@/content/products/matrix";
import type { BackingFormId, SubstrateId } from "@/types/product";

export type MatrixLocaleCopy = {
  backingForms: Record<BackingFormId, string>;
  tags: Record<MatrixTagId, string>;
  placements: Record<SubstrateId, string>;
  defaultDetails: Record<
    SubstrateId,
    { compatible: string; incompatible: string; primer: string }
  >;
  cellDetails: Record<
    string,
    Record<SubstrateId, { detail: string; placement?: string }>
  >;
};

export const MATRIX_LOCALE_ZH: MatrixLocaleCopy = {
  backingForms: {
    "single-double": "单面 / 双面背胶",
    "single-selective": "单面 / 局部背胶",
    "single-only": "单面背胶",
  },
  tags: {
    "primer-required": "需配硅胶处理剂",
    "70c-shear": "70°C 抗滑移",
    "corona-test": "建议电晕/实测",
    "light-medium-load": "轻中载",
    "ultra-thin-electronics": "超薄电子主力",
    "high-temp-ul": "高温 UL 认证",
    "membrane-switch": "薄膜开关标杆",
    "thick-high-voltage": "厚胶高耐压",
    "rough-hse": "粗糙高能面",
    "flat-thin-ixpe": "限平整薄 IXPE",
    "ultra-thin-pp-pe": "超薄粘 PP/PE",
    "ultra-thin-lse": "超薄 LSE 主力",
    "pet-anti-stretch": "PET 防拉伸旗舰",
    "pe-foam-flagship": "PE 泡棉旗舰",
    "anti-bleed-lse": "防渗胶 + LSE",
    "low-oil-epdm": "低油 EPDM 实测",
    "7-1kv-voltage": "7.1 kV 耐压",
    "all-round-strong": "全能高强",
    "7-8kv-121c": "7.8 kV / 121°C",
    "high-voltage-temp": "高耐压/耐温",
    "5mil-wet-out": "5 mil 厚胶润湿",
    "rough-xpe": "粗糙 XPE 优选",
    "low-oil-short": "低油短件实测",
    "5mil-strong-lse": "5 mil 强粘 LSE",
    "textured-housing": "咬花壳体优选",
    "low-voc-100c": "低 VOC / 100°C",
    "strong-anti-stretch": "高强防拉伸",
    "rail-auto-fr": "轨交/车载阻燃",
    "oem-epdm-pick": "EPDM 推荐主力",
    "ul969-100c": "UL 969 / 100°C",
    "red-liner-all-round": "红膜全能",
    "ultra-thin-ul969": "48 μm 超薄 · UL 969",
    "lcd-ultra-thin-pet": "48 μm LCD 反射膜主力",
    "50um-260c": "50 μm / 260°C",
    "fpc-high-temp": "FPC 高温主力",
    "fine-thin-pad": "细孔薄垫",
    "oem-foam-pick": "泡棉推荐主力",
    "260c-reflow": "260°C 耐回流",
    "high-temp-fpc": "耐高温 FPC",
    "clean-rework": "可返工无残胶",
    "removable-light-load": "可拆轻中载",
    "reworkable-foam": "可返工海绵",
    "ul969-rework": "UL 969 / 可返工",
    "one-piece-removal": "可整条拆解",
    "volume-cost-save": "大批量降本",
    "cost-effective": "高性价比",
    "ambient-economy": "常温经济款",
    "domestic-cost-save": "国产降本",
    "120c-domestic": "120°C 国产主力",
    "lse-economy": "LSE 经济款",
    "120c-anti-bleed": "120°C 防渗胶",
    "120c-covers-105c": "120°C 覆盖 105°C",
    "mid-high-temp-domestic": "中高温国产主力",
  },
  placements: {
    "eva-foam": "电子缓冲垫、家电脚垫、防震内衬",
    "pe-foam": "IXPE/XPE 防水密封垫圈、隔热保温衬垫",
    "pu-foam": "扬声器防尘棉、吸音海绵、机箱密封垫",
    "epdm-foam": "户外机柜与汽车耐候防水密封垫圈",
    "silicone-pad": "耐高温防滑脚垫、硅胶减震垫、家电缓冲片",
    "fish-paper": "动力电池正极面垫、PCB 绝缘隔片",
    "mylar-pet-film": "电源适配器绝缘衬片、铭牌面板、遮光麦拉",
  },
  defaultDetails: {
    "eva-foam": {
      compatible: "胶层可润湿 EVA 剖片微孔，载体防复卷拉伸变形。",
      incompatible: "胶层过薄或无载体，不适合常规 EVA 泡棉复胶。",
      primer: "",
    },
    "pe-foam": {
      compatible: "适用于低表面能 PE/IXPE 泡棉背胶。",
      incompatible: "PE 表面能仅 ~31 mN/m，常规丙烯酸胶易翘边脱胶。",
      primer: "",
    },
    "pu-foam": {
      compatible: "带载体结构有效阻隔开孔海绵渗胶。",
      incompatible: "无载体或过薄胶层易渗入开孔海绵失效。",
      primer: "",
    },
    "epdm-foam": {
      compatible: "具备阻隔层或强润湿耐候特性，适配 EPDM 密封件。",
      incompatible: "EPDM 极低表面能且含析出操作油，无阻隔层易脱胶。",
      primer: "",
    },
    "silicone-pad": {
      compatible: "",
      incompatible: "丙烯酸胶不可直贴未处理硅胶，须先涂硅胶处理剂预处理。",
      primer: "硫化硅胶不可直贴，须先涂硅胶处理剂预处理后再复胶。",
    },
    "fish-paper": {
      compatible: "对高表面能纤维青稞纸润湿快、排废爽利。",
      incompatible: "耐温或材质不符合青稞纸电气绝缘要求。",
      primer: "",
    },
    "mylar-pet-film": {
      compatible: "平整贴合高表面能 BOPET 麦拉绝缘膜。",
      incompatible: "不匹配该麦拉绝缘片工况要求。",
      primer: "",
    },
  },
  cellDetails: {
    "3m-9448a": {
      "eva-foam": {
        detail:
          "150 μm 厚胶可润湿剖片微孔，棉纸防泡棉复卷拉伸变形，用于电子防震垫、家电脚垫、包装内衬背胶。",
        placement: "电子缓冲垫、家电脚垫、防震内衬",
      },
      "pe-foam": {
        detail:
          "PE 表面能仅 ~31 mN/m，9448A 对低表面能塑料评分仅 5/10，未处理 PE 易边缘翘起。",
      },
      "pu-foam": {
        detail:
          "棉纸物理阻隔减少开孔海绵渗胶，用于扬声器防尘棉、机箱吸音棉、缓冲海绵垫单双面复胶。",
        placement: "扬声器防尘棉、吸音海绵、机箱密封垫",
      },
      "epdm-foam": {
        detail:
          "EPDM 极低表面能且含析出操作油，9448A 无阻隔层且耐油偏弱，长期易脱胶。",
      },
      "silicone-pad": {
        detail:
          "硫化硅胶表面能 20–24 mN/m，丙烯酸胶不可直贴；须先涂硅胶处理剂预处理后再背胶（常规防滑脚垫经济主力），或按需定制硅胶 AB 胶。",
      },
      "fish-paper": {
        detail:
          "高表面能纤维纸面润湿快、排废爽利，用于电池包常规常温绝缘垫片与隔片定位。",
        placement: "动力电池正极面垫、PCB 绝缘隔片",
      },
      "mylar-pet-film": {
        detail:
          "高平整度、低增厚，用于铭牌、面板视窗与常温 PET 绝缘片定位贴合。",
        placement: "电源适配器绝缘衬片、铭牌面板、遮光麦拉",
      },
    },
    "3m-9080a": {
      "eva-foam": {
        detail:
          "高初粘且 70°C 静剪切 10,000+ min，适合家电、汽车内饰及发热设备用 EVA 缓冲垫。",
      },
      "pe-foam": {
        detail:
          "对部分 PE 表现优于 9448A；粗糙或未处理 PE 泡棉建议电晕预处理或批量前实测。",
      },
      "pu-foam": {
        detail:
          "棉纸阻隔防渗胶，高温下抗滑移表现远超 9448A，适空调与发热部位海绵密封。",
      },
      "epdm-foam": {
        detail: "EPDM 含析出操作油，9080A 无 PET 阻隔膜且耐油弱。",
      },
      "silicone-pad": {
        detail: "硫化硅胶不可直贴，须先用硅胶处理剂预处理后再配专用背胶。",
      },
      "fish-paper": {
        detail: "70°C 持续耐温环境下贴合稳固，适发热电源与电池包绝缘青稞纸。",
      },
      "mylar-pet-film": {
        detail: "透明外观、高初粘，适透明麦拉视窗与高温电子绝缘麦拉片。",
      },
    },
    "3m-55236": {
      "eva-foam": {
        detail: "120 μm 较薄棉纸高初粘，适紧凑型电子缓冲垫与薄型 EVA 垫片。",
      },
      "pe-foam": {
        detail: "对 PP/PE 具备轻中载粘接力，适轻载 PE 泡棉缓冲与隔尘贴合。",
      },
      "pu-foam": {
        detail: "棉纸阻隔防渗胶，120 μm 减薄机身装配占空，适消费电子薄海绵。",
      },
      "epdm-foam": { detail: "EPDM 橡胶操作油易迁移导致常规棉纸胶软化脱胶。" },
      "silicone-pad": {
        detail: "未处理硅橡胶无法用丙烯酸胶直贴，须硅胶处理剂预处理。",
      },
      "fish-paper": {
        detail: "较薄棉纸结构排废整齐，适小型电芯与电子模块青稞纸绝缘片。",
      },
      "mylar-pet-film": {
        detail: "120 μm 兼顾高剥离与薄度，适轻薄麦拉绝缘片与铭牌。",
      },
    },
    "3m-467mp": {
      "eva-foam": {
        detail: "58 μm 无基材纯胶膜无法润湿粗孔泡棉，且无载体易拉伸变形。",
      },
      "pe-foam": { detail: "200MP 胶系不推荐用于聚乙烯表面。" },
      "pu-foam": {
        detail: "无基材纯胶膜会直接渗入开孔海绵导致干胶脱落与透胶。",
      },
      "epdm-foam": { detail: "200MP 不适用低表面能及含油 EPDM 泡棉。" },
      "silicone-pad": {
        detail:
          "不可直贴；经硅胶处理剂预处理后，467MP 可用于超薄耐高温（至 149–204°C）精密硅胶垫背胶。",
      },
      "fish-paper": {
        detail:
          "长期 149°C / 短期 204°C 耐温 + UL 969/746C，适高温电池/电源绝缘青稞纸贴金属壳。",
      },
      "mylar-pet-film": {
        detail: "薄膜开关、铭牌与高温 PET 麦拉绝缘片粘金属/PC 壳体的行业金标。",
      },
    },
    "3m-468mp": {
      "eva-foam": {
        detail: "虽厚至 5 mil，但无基材转移胶贴泡棉易拉伸变形且非泡棉专款。",
      },
      "pe-foam": { detail: "200MP 胶系不推荐用于聚乙烯表面。" },
      "pu-foam": {
        detail: "5 mil 纯胶膜缺乏物理载体阻隔，贴开孔海绵易渗胶拉扯。",
      },
      "epdm-foam": { detail: "200MP 不适用低表面能及含油 EPDM 泡棉。" },
      "silicone-pad": {
        detail:
          "不可直贴；经硅胶处理剂预处理后，5 mil 加厚 468MP 兼顾 204°C 高温耐受与粗糙硅胶底面强润湿。",
      },
      "fish-paper": {
        detail:
          "5 mil 厚胶强浸润青稞纸纤维且耐温 149–204°C，高绝缘耐压场景优选。",
      },
      "mylar-pet-film": {
        detail: "适磨砂/微纹金属壳体与高温厚麦拉绝缘件、重型铭牌高强粘接。",
      },
    },
    "3m-9471le": {
      "eva-foam": {
        detail: "58 μm 超薄无基材吃不住常规 EVA 剖片纹理，且易拉伸。",
      },
      "pe-foam": {
        detail:
          "300LSE 胶系专攻聚乙烯，仅限 0.15–0.5 mm 光滑超薄电子防水 IXPE 泡棉。",
      },
      "pu-foam": { detail: "58 μm 无基材纯胶膜贴开孔 PU 海绵会迅速渗胶失效。" },
      "epdm-foam": {
        detail: "胶层过薄且无 PET 阻隔膜，难以应对 EPDM 粗面与油迁移。",
      },
      "silicone-pad": {
        detail:
          "未处理硅橡胶不可直贴；预处理后亦建议选胶厚更足的 9472LE / 9495LE。",
      },
      "fish-paper": {
        detail: "超薄零增厚，适薄型锂电青稞纸直接粘接 PP/PE 塑胶电池外壳。",
      },
      "mylar-pet-film": {
        detail:
          "300LSE 胶系适配 PET 薄膜，适超薄麦拉绝缘片/铭牌贴低表面能塑壳。",
      },
    },
    "3m-9495le": {
      "eva-foam": {
        detail:
          "300LSE 泡棉评分 8/10 + PET 载体防拉伸，用于汽车、家电与 PP/喷粉机壳用 EVA 垫片。",
      },
      "pe-foam": {
        detail:
          "低表面能泡棉复胶旗舰首选，厚胶润湿 PE 表面并锁住 IXPE/XPE 尺寸防回缩。",
      },
      "pu-foam": {
        detail: "PET 载体彻底阻隔开孔海绵渗胶，同时牢牢粘附 PP/PE/喷粉外壳。",
      },
      "epdm-foam": {
        detail:
          "3M 300LSE 胶系适配低油/过氧化物硫化 EPDM 橡胶（批量前须做 70–85°C 老化验证）。",
      },
      "silicone-pad": {
        detail:
          "不可直贴未处理硅胶；经硅胶处理剂预处理后，9495LE 是贴合 PP/PE/喷粉塑胶外壳的旗舰主力。",
      },
      "fish-paper": {
        detail:
          "PET 载体自带 7.1 kV 击穿耐压 + UL 969/无卤，适电池包青稞纸贴 PP/PE 塑胶箱体。",
      },
      "mylar-pet-film": {
        detail:
          "兼顾高尺寸稳定性、耐压与低表面能塑壳强粘接，工业麦拉绝缘件全能搭配。",
      },
    },
    "3m-9495mp": {
      "eva-foam": {
        detail: "200MP 胶系针对高表面能光滑硬质面设计，不主打泡棉复胶。",
      },
      "pe-foam": { detail: "200MP 胶系不适用于 PP/PE 低表面能表面。" },
      "pu-foam": { detail: "200MP 泡棉贴合初粘偏弱，开孔海绵应选专用泡棉胶。" },
      "epdm-foam": { detail: "200MP 不适用 EPDM 弹性体。" },
      "silicone-pad": {
        detail:
          "未处理硅胶不可直贴；耐高温预处理场景优先选用无基材 467MP / 468MP 或 9495LE。",
      },
      "fish-paper": {
        detail:
          "长期 121°C + 7.8 kV 击穿耐压 + PET 尺寸稳定，高端电源与电机绝缘青稞纸首选。",
      },
      "mylar-pet-film": {
        detail:
          "高绝缘耐压、低收缩且耐 121–149°C，适精密薄膜开关与高压绝缘麦拉组件。",
      },
    },
    "3m-9472le": {
      "eva-foam": {
        detail:
          "5 mil 加厚纯 300LSE 胶层强润湿粗糙剖片面且 LSE 10/10，适短小块状 EVA 垫（长条防拉伸优选 3M 9495LE）。",
      },
      "pe-foam": {
        detail:
          "5 mil 厚胶直接润湿未处理粗糙 XPE/PE 泡棉，PP/PE 抓力强劲（超薄易拉 IXPE 优选 3M 9495LE）。",
      },
      "pu-foam": {
        detail:
          "无基材纯胶膜缺乏 PET/棉纸物理阻隔，贴合开孔海绵易渗胶且撕离型纸时易拉扯变形。",
      },
      "epdm-foam": {
        detail:
          "5 mil 厚 300LSE 胶层填补胶面纹理；限低油/过氧化物硫化短小件，大货前须做 70–85°C 老化验证。",
      },
      "silicone-pad": {
        detail:
          "丙烯酸胶不可直贴未处理硅橡胶；经硅胶处理剂预处理后，5 mil 加厚 9472LE 贴粗糙纹理塑胶或磨砂喷粉底座极佳。",
      },
      "fish-paper": {
        detail:
          "5 mil 厚胶充分浸润纤维纸面并牢粘 PP/PE 塑胶电池箱体，通过 UL 969 与无卤认证。",
      },
      "mylar-pet-film": {
        detail:
          "300LSE 胶系适配 PET 薄膜，适麦拉绝缘片/铭牌贴合咬花 PP/PE 壳体或磨砂喷粉金属。",
      },
    },
    "tesa-4965": {
      "eva-foam": {
        detail:
          "205 μm 红膜 PET + 增粘丙烯酸，兼具 VDA 278 低 VOC、轨交 EN 45545 与 100°C 长期耐温，高端车载 EVA 主力。",
      },
      "pe-foam": {
        detail: "增粘丙烯酸对 PE 泡棉抓力优异，PET 载体防拉伸且耐湿热老化。",
      },
      "pu-foam": {
        detail:
          "红膜 PET 彻底阻隔渗胶，满足汽车/轨交低 VOC 与耐热海绵复合要求。",
      },
      "epdm-foam": {
        detail:
          "德莎 EPDM 粘接主力，PET 阻隔层减缓操作油迁移（批量前建议按实际 EPDM 配方做老化验证）。",
      },
      "silicone-pad": {
        detail:
          "不可直贴；经硅胶处理剂预处理后，tesa 4965 适车载、轨交及 100°C 长期工况硅胶垫。",
      },
      "fish-paper": {
        detail:
          "UL 969 + 耐 100°C 长期 + 高剪切保持力，工业电气与车载电池包青稞纸高可靠性背胶。",
      },
      "mylar-pet-film": {
        detail:
          "耐候、低 VOC 且粘接广谱，高端铭牌、车载仪表麦拉与结构固定主力。",
      },
    },
    "tesa-4972": {
      "eva-foam": {
        detail:
          "总厚仅 48 μm（单面胶层较薄），无法充分润湿粗孔或剖片 EVA 泡棉，请改选 205 μm tesa 4965 或 3M 9495LE。",
      },
      "pe-foam": {
        detail:
          "48 μm 超薄丙烯酸胶（PE 剥离 3.5 N/cm）不适闭孔 PE 泡棉，请换 3M 9495LE / 9472LE 或 tesa 4965。",
      },
      "pu-foam": {
        detail:
          "48 μm 胶层过薄，难以牢固锚定开孔 PU 海绵孔壁，请改用 DIC 8800CH、3M 9448A 或 tesa 4965。",
      },
      "epdm-foam": {
        detail:
          "48 μm 薄胶无法承受 EPDM 泡棉回弹与增塑油影响，请切换 205 μm tesa 4965 或 3M 9495LE。",
      },
      "silicone-pad": { detail: "丙烯酸胶不可直贴未处理硅橡胶。" },
      "fish-paper": {
        detail:
          "48 μm 超薄 PET 基材 + 长期 100°C / 短期 200°C + UL 969（MH18055）认证，适超紧凑平整面青稞纸绝缘背胶。",
      },
      "mylar-pet-film": {
        detail:
          "原厂主推 LCD 框体反射膜与超薄薄膜接驳固定（PET 14 天 7.0 N/cm），0.048 mm 极低台阶且 PET 排废挺括不拉伸。",
      },
    },
    "tesa-8853": {
      "eva-foam": { detail: "总厚仅 50 μm，无法润湿泡棉开孔/剖片表面。" },
      "pe-foam": { detail: "50 μm 超薄胶层不适用低表面能 PE 泡棉。" },
      "pu-foam": { detail: "50 μm 超薄无纺布在开孔 PU 海绵上易渗胶脱粘。" },
      "epdm-foam": { detail: "超薄胶层且非耐油弹性体胶系。" },
      "silicone-pad": { detail: "不可直贴硅胶，FPC 回流焊定位专款。" },
      "fish-paper": {
        detail:
          "50 μm 超薄且耐 260°C 短期回流焊，适超薄高耐热电子绝缘青稞纸定位。",
      },
      "mylar-pet-film": {
        detail:
          "50 μm 超薄无纺布 + 耐 260°C 回流焊，FPC 补强麦拉与超薄高温电子贴片主力。",
      },
    },
    "tesa-8854": {
      "eva-foam": {
        detail: "100 μm 无纺布耐 260°C 短期耐热，适消费电子细孔薄型 EVA 垫片。",
      },
      "pe-foam": {
        detail: "非低表面能 PE 专用增粘胶系，未处理 PE 泡棉长期易翘边。",
      },
      "pu-foam": {
        detail: "适用于泡棉与毛毡固定，100 μm 兼顾薄度与高温制程耐受。",
      },
      "epdm-foam": { detail: "无薄膜阻隔层，不适用含油 EPDM 泡棉。" },
      "silicone-pad": { detail: "不可直贴未处理硅橡胶。" },
      "fish-paper": {
        detail:
          "100 μm 适中胶厚 + 耐 260°C 短期回流焊，适需过高温制程的电子绝缘青稞纸。",
      },
      "mylar-pet-film": {
        detail:
          "兼顾粗糙面服帖度与 260°C 短期耐温，FPC 与电子麦拉绝缘固定优选。",
      },
    },
    "dic-8800ch": {
      "eva-foam": {
        detail:
          "145 μm 纵横高强无纺布，60°C 湿热老化后仍可整条无残胶拆解，适 OA/家电环保回收 EVA 垫。",
      },
      "pe-foam": {
        detail: "高强无纺布基材抗拉伸，适 OA 设备轻中载可拆解 PE 泡棉缓冲件。",
      },
      "pu-foam": {
        detail:
          "纵横高抗撕无纺布，打印机/复印机海绵缓冲垫可整条剥离返工与环保回收。",
      },
      "epdm-foam": { detail: "无纺布无阻隔层，不适用户外含油 EPDM 密封件。" },
      "silicone-pad": { detail: "不可直贴未处理硅橡胶。" },
      "fish-paper": {
        detail:
          "UL 969 认证 + 可返工拆解，适办公设备与模块维修期需无损拆换的绝缘青稞纸。",
      },
      "mylar-pet-film": {
        detail: "纵横均衡撕裂强度高，OA 设备麦拉绝缘/防尘挡片环保拆解标杆。",
      },
    },
    "crown-ds511": {
      "eva-foam": {
        detail:
          "120 μm 薄型 80°C 棉纸主力，薄型 EVA 缓冲垫、垫脚与防滑片大批量降本首选。",
      },
      "pe-foam": {
        detail:
          "常规 80°C 油性丙烯酸胶系对未处理 PE 泡棉润湿不足，易边缘翘起。",
      },
      "pu-foam": {
        detail:
          "120 μm 薄型棉纸阻隔防渗胶，适用于细孔 PU 泡棉、防尘网与薄膜开关背胶。",
      },
      "epdm-foam": { detail: "无薄膜阻隔且耐候/耐油等级不满足 EPDM 工况。" },
      "silicone-pad": {
        detail: "不可直贴硅胶；配硅胶处理剂或耐温 >80°C 建议升级皇冠 613。",
      },
      "fish-paper": {
        detail:
          "常规常温锂电/电器绝缘青稞纸国产高性价比方案（高于 80°C 请换皇冠 613）。",
      },
      "mylar-pet-film": {
        detail: "120 μm 低增厚不溢胶，薄膜开关、铭牌与绝缘麦拉大批量降本主力。",
      },
    },
    "crown-ds613": {
      "eva-foam": {
        detail:
          "160 μm 国产 120°C 耐高温 LSE 棉纸，兼顾耐热与低表面能塑壳粘贴的国产中高端替代主力。",
      },
      "pe-foam": {
        detail:
          "皇冠 613 针对低表面能材料强化初粘，是 PE 泡棉高性价比国产方案。",
      },
      "pu-foam": {
        detail: "160 μm 棉纸防渗胶 + 120°C 耐温，中高温防尘/吸音棉国产优选。",
      },
      "epdm-foam": {
        detail:
          "棉纸无阻隔层，户外高油 EPDM 仍需选用带 PET 载体的 tesa 4965 / 3M 9495LE。",
      },
      "silicone-pad": {
        detail:
          "不可直贴；经硅胶处理剂预处理后，皇冠 613 是 120°C 中高温硅胶脚垫的国产高性价比主力。",
      },
      "fish-paper": {
        detail:
          "120°C 耐温覆盖青稞纸 105°C 绝缘等级，且可粘 PP/PE 电池塑壳，国产降本首选。",
      },
      "mylar-pet-film": {
        detail: "120°C 耐温 + 低表面能塑壳适配，高要求麦拉绝缘片国产主力替代。",
      },
    },
  },
};
