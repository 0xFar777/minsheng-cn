import type { ProductDetail } from "@/types/product";

export const THIN_TAPES_OTHERS_DETAILS_ZH: Record<string, ProductDetail> = {
  // -------------------------------------------------------------------------
  // #12 tesa 4965
  // -------------------------------------------------------------------------
  "tesa-4965": {
    officialName:
      "tesa® 4965 Original Next Gen（升级替代 4965 Original，参数一致、碳足迹降 40%）",
    title: "tesa 4965 透明 PET 高强红膜双面胶",
    lead: "205 μm 德莎旗舰“红膜胶”，短期耐 200°C、长期 100°C，集 UL 969、VDA 278 低 VOC、轨交 EN 45545-2 与 ISO 10993 皮肤接触认证于一体，是 EPDM 密封条、汽车 ABS 塑件与电池组件粘接标杆。",
    badges: [
      "205 μm 红膜 PET",
      "短期 200°C / 长期 100°C",
      "低 VOC / EN 45545-2",
      "EPDM 粘接主力",
    ],
    quickSpecs: [
      {
        label: "总厚度（不含膜）",
        value: "205 μm（0.205 mm / 8.1 mils）",
        sub: "90% PCR 回收透明 PET + 增粘丙烯酸",
      },
      {
        label: "标志性离型层",
        value: "PV0 红色 MOPP 薄膜（80 μm）",
        sub: "另可选 PV1/PV2 棕格拉辛纸、PV4 白淋膜纸",
      },
      { label: "耐温范围", value: "短期 200°C / 长期 100°C / 最低 -40°C" },
      {
        label: "14 天剥离（N/cm）",
        value: "PC 14.0 / PVC 13.0 / SUS 11.8",
        sub: "PP 7.9 / PE 6.9 / PET 9.5 N/cm",
      },
      {
        label: "耐候与抗增塑剂",
        value: "耐湿 Very Good · 耐增塑剂/UV/化学 Good",
        sub: "静剪 23°C & 40°C 均 Very Good",
      },
      {
        label: "权威认证矩阵",
        value:
          "UL 969 (MH18055) · VDA 278 低 VOC · EN 45545-2 轨交 · ISO 10993-5 & 10993-10 皮肤接触",
      },
    ],
    highlightsHeading:
      "为什么 EPDM 密封条、车载低 VOC 与轨交项目指定 tesa 4965",
    highlights: [
      {
        title: "认证体系行业领先，直接过汽车/轨交/医疗门槛",
        body: "同时持有 UL 969、VDA 278 低 VOC、轨交阻燃 EN 45545-2（R1 / HL3）、皮肤接触 ISO 10993-5 & 10993-10 与空客认证，大客户审厂几乎无阻碍。",
      },
      {
        title: "205 μm 总厚（12 μm PET 阻隔层 + 增粘胶），EPDM 复胶主力",
        body: "适用于橡胶/EPDM 密封条自粘复合，耐增塑剂表现良好且长期耐温 100°C，显著延缓析油脱粘。",
      },
      {
        title: "即贴即用高初粘，短期可扛 200°C 制程",
        body: "对 PC、PVC、ABS、PP、PE 与金属均提供高初始剥离，红膜 PV0 易撕拉，精密高速模切亦可切换纸衬版本 PV1 / PV4。",
      },
    ],
    pitfallsHeading: "tesa 4965 选型注意事项与对照",
    pitfalls: [
      {
        tag: "4965 vs 3M 9495LE",
        question: "tesa 4965 和 3M 9495LE 应该怎么二选一？",
        answer:
          "4965 更厚（205 vs 170 μm）、短期耐温更高（200 vs 149°C），自带 VDA 278 低 VOC 与轨交阻燃且耐增塑剂评 Good，适合 EPDM、汽车与轨交项目；3M 9495LE 在 PP 剥离力（13.7 N/cm，180° 72h；对比 tesa 4965 7.9 N/cm 14d 时须注意测试条件差异）和 7.1 kV 电气耐压上占优。",
        keyPoint:
          "EPDM/低 VOC/轨交选 tesa 4965；极致 PP 剥离与 7.1 kV 耐压选 3M 9495LE",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "对比 3M 9495LE",
      },
      {
        tag: "离型层选型",
        question: "精密高速模切一定要用红膜 PV0 吗？",
        answer:
          "红膜 PV0（80 μm MOPP）手撕拉耳非常醒目且抗撕裂，适合人工产线撕膜；若遇到超小异形件精密高速模切、担心红膜弹跳移位，可按订单要求切换格拉辛纸 PV1/PV2 或白淋膜纸 PV4。",
        keyPoint: "人工手撕选红膜 PV0；精密高速模切可选纸衬 PV1 / PV4",
      },
    ],
    dieCutForms: [
      "EPDM 密封条背胶复卷",
      "汽车内饰/电池件模切",
      "带红膜易撕拉耳",
      "片装/卷装排废",
    ],
  },

  // -------------------------------------------------------------------------
  // #13 tesa 4972
  // -------------------------------------------------------------------------
  "tesa-4972": {
    officialName: "tesa® 4972 — 48 μm double-sided transparent PET film tape",
    title: "tesa 4972 超薄 48 μm 透明 PET 薄膜双面胶",
    lead: "48 μm（0.048 mm）超薄透明 PET 薄膜基材增粘丙烯酸双面胶，钢 9.6 / PVC 9.4 / PC 8.6 N/cm 高剥离、短期 200°C / 长期 100°C 耐温且通过 UL 969（MH18055）认证，专为 LCD 框体反射膜固定、铭牌徽标与极窄间隙精密电子模切打造。",
    badges: [
      "48 μm 超薄 PET 膜",
      "短期 200°C / 长期 100°C",
      "钢 9.6 / PVC 9.4 N/cm",
      "UL 969 (MH18055)",
    ],
    quickSpecs: [
      {
        label: "结构与厚度",
        value: "48 μm（0.048 mm / 1.9 mils）透明 PET 膜",
        sub: "超薄聚酯薄膜基材 + 增粘丙烯酸胶粘剂",
      },
      {
        label: "离型层",
        value: "PV20 棕底蓝标格拉辛 (71 μm / 82 g/m²) / PV43 白底蓝标 PE 纸 (122 μm)",
        sub: "亦可选 PV0 棕纸、PV40 格拉辛纸、PV6 红 MOPP 膜 (80 μm) 与 PV52 透明 PET (75 μm)",
      },
      {
        label: "耐温与静剪",
        value: "短期 200°C / 长期 100°C",
        sub: "23°C 与 40°C 静态剪切均评级 Good",
      },
      {
        label: "14 天剥离（N/cm）",
        value: "钢 9.6 / PVC 9.4 / PC 8.6",
        sub: "铝 7.7 / PS 7.1 / PET 7.0 / ABS 6.5 / PP 4.8 / PE 3.5 N/cm",
      },
      {
        label: "力学与耐候",
        value: "拉伸 20 N/cm · 伸长 50% · 初粘 & 耐湿 Very Good",
        sub: "耐 UV 老化、耐化学与耐增塑剂均评级 Good",
      },
      { label: "权威认证", value: "UL 969 铭牌与标签系统认证（File MH18055）" },
    ],
    highlightsHeading: "为什么 LCD 反射膜、铭牌背胶与超薄消费电子选 tesa 4972",
    highlights: [
      {
        title: "0.048 mm 超薄厚度仍具备高剥离（钢 9.6 / PC 8.6 N/cm）与极强初粘",
        body: "在仅 48 μm 的总厚下提供 Very Good 级初粘与高剥离，固定 LCD 框体反射膜、薄麦拉和窄边框时几乎不增加装配台阶高度。",
      },
      {
        title: "200°C/100°C 耐温 + 耐湿 Very Good + PET 精密排废",
        body: "PET 薄膜骨架提供 20 N/cm 拉伸强度，精密平刀高速半断排废不拉伸不断带，且耐高湿老化表现优异。",
      },
      {
        title: "UL 969（MH18055）出口合规，多款 PV 离型层适配全自动工艺",
        body: "原厂持 UL 969 认证（MH18055）助力出口金属/塑胶铭牌与设备标签过审，覆盖格拉辛、PE 淋膜纸、红 MOPP 与透明 PET 离型方案。",
      },
    ],
    pitfallsHeading: "tesa 4972 选型注意事项与对照",
    pitfalls: [
      {
        tag: "超薄厚度边界",
        question:
          "tesa 4972 能用于开孔 PU 海绵、粗孔 EVA 或 EPDM 密封条背胶吗？",
        answer:
          "不能。4972 总厚仅 48 μm（含 PET 芯），单面胶层很薄，无法充分润湿粗糙或开孔表面，也扛不住 EPDM 回弹。泡棉与 EPDM 请改用 205 μm 同胶系厚款 tesa 4965 或 3M 9495LE。",
        keyPoint: "泡棉 / EPDM / 粗糙面 → 改配 tesa 4965 或 3M 9495LE",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "查看 tesa 4965",
      },
      {
        tag: "260°C 回流焊与低表面能限制",
        question: "tesa 4972 能过 260°C 无铅回流焊或重载粘接 PP/PE 外壳吗？",
        answer:
          "不能。4972 短期耐温上限为 200°C（长期 100°C），不满足 260°C 过炉制程；对 PP/PE 的 14 天剥离为 4.8 / 3.5 N/cm（非 LSE 专用胶）。过 260°C 回流焊请选 tesa 8853，难粘 PP/PE 外壳请选 3M 9495LE。",
        keyPoint: "260°C 回流焊 → tesa 8853 · 难粘 PP/PE → 3M 9495LE",
        relatedProductId: "tesa-8853",
        relatedProductLabel: "查看 tesa 8853",
      },
    ],
    dieCutForms: [
      "LCD 框体反射膜/麦拉超薄模切",
      "UL 969 金属与塑胶铭牌精密背胶",
      "超薄塑料薄膜接驳与窄边框条材",
    ],
  },

  // -------------------------------------------------------------------------
  // #15 tesa 8853
  // -------------------------------------------------------------------------
  "tesa-8853": {
    officialName: "tesa® 8853 PV41 / PV40 — 50 μm translucent non-woven tape",
    title: "tesa 8853 超薄 50 μm 耐 260°C 回流焊 FPC 双面胶",
    lead: "专为 FPC 柔性线路板过无铅回流焊制程打造的 50 μm 超薄无纺布胶带，耐高温格拉辛离型纸过炉后仍可轻松剥离无残胶，对 PI 补强与 PET 麦拉均具优异附着力。",
    badges: [
      "50 μm 超薄无纺布",
      "耐 260°C 无铅回流焊",
      "极低溢胶精密模切",
      "RoHS 合规",
    ],
    quickSpecs: [
      {
        label: "总厚度（不含纸）",
        value: "50 μm（0.05 mm / 1.97 mils）",
        sub: "超薄无纺布 + 耐高温增粘丙烯酸",
      },
      {
        label: "耐高温离型纸",
        value: "PV41 白色耐高温格拉辛（86 μm / 100 g/m²）",
        sub: "另可选 PV40（71 μm / 82 g/m²）；过 260°C 炉后无残胶轻松撕离",
      },
      {
        label: "回流焊耐温",
        value: "峰值最高 260°C（无铅回流焊制程）",
        sub: "IPC/JEDEC J-STD-020 表 5-2 曲线：255–260°C（260°C +0/-5°C）≤30 s、>217°C 60–150 s；原厂 TDS 未公布长期连续耐温",
      },
      {
        label: "14 天剥离（N/cm）",
        value: "PC 6.9 / SUS 6.5 / PI 6.0 / PET 5.4",
        sub: "针对 FPC 聚酰亚胺 PI 优化",
      },
      { label: "模切表现", value: "极低溢胶 · 少边缘起毛 · 高拉伸强度" },
      { label: "耐候与环保", value: "耐 UV & 耐湿 Very Good · 符合 RoHS" },
    ],
    highlightsHeading: "为什么 FPC 柔性线路板过回流焊首选 tesa 8853",
    highlights: [
      {
        title: "经受 260°C 无铅回流焊，离型纸不炭化易剥离",
        body: "PV41 耐高温格拉辛纸在经过 SMT 回流焊高温曲线后不会发脆卡死，撕除不留残胶，保障下游整机贴合良率。",
      },
      {
        title: "50 μm 超薄极低溢胶，对 PI 与 PET 强附着",
        body: "实测对 PI（聚酰亚胺）剥离达 6.0 N/cm、PET 达 5.4 N/cm，冲切极小异形件边缘不溢胶不起毛。",
      },
      {
        title: "耐湿与耐 UV 双 Very Good，电子长期服役稳定",
        body: "满足消费电子、摄像头模组与精密穿戴设备在轻薄空间内的高可靠定位需求。",
      },
    ],
    pitfallsHeading: "tesa 8853 选型注意事项与对照",
    pitfalls: [
      {
        tag: "8853 vs 8854",
        question: "同样耐 260°C，什么时候该选加厚的 tesa 8854？",
        answer:
          "空间极度受限且两面光滑选 8853（50 μm）；如果表面有微粗糙度、需要更高剥离力（9.4–10.0 N/cm），或者兼顾细孔泡棉/毛毡粘接，升级 100 μm 的 tesa 8854。",
        keyPoint: "更高剥离或兼粘泡棉/毛毡 → 升级 tesa 8854（100 μm）",
        relatedProductId: "tesa-8854",
        relatedProductLabel: "对比 tesa 8854",
      },
      {
        tag: "不过回流焊选型",
        question:
          "不需要过 260°C 锡炉，需要防拉伸 PET 载体高耐热超薄胶怎么选？",
        answer:
          "若无过回流焊制程需求，麦拉与铭牌精密模切可选 tesa 4972（48 μm 超薄透明 PET，短期 200°C / 长期 100°C，UL 969 认证），防拉伸且排废更挺。",
        keyPoint: "48 μm 防拉伸 PET（非回流焊）→ 切换 tesa 4972",
        relatedProductId: "tesa-4972",
        relatedProductLabel: "对比 tesa 4972",
      },
    ],
    dieCutForms: [
      "FPC 补强板背胶模切",
      "SMT 过炉定位胶片",
      "高精度无溢胶异形小件",
      "卷装/片装排废",
    ],
  },

  // -------------------------------------------------------------------------
  // #16 tesa 8854
  // -------------------------------------------------------------------------
  "tesa-8854": {
    officialName:
      "tesa® 8854 — 100 μm double-sided translucent non-woven tape",
    title: "tesa 8854 100 μm 耐回流焊无纺布双面胶",
    lead: "tesa 8853 的双倍厚度增强款，同样耐 260°C 无铅回流焊、长期 80°C，剥离力跃升至 9.4–10.0 N/cm，兼顾 FPC 固定与电子细孔泡棉/毛毡模切贴合。",
    badges: [
      "100 μm 无纺布",
      "短期 260°C / 长期 80°C",
      "PC 10.0 / SUS 9.4 N/cm",
      "适泡棉与毛毡固定",
    ],
    quickSpecs: [
      {
        label: "总厚度（不含纸）",
        value: "100 μm（0.10 mm / 3.94 mils）",
        sub: "tesa 8853 的双倍厚度，服帖更强",
      },
      {
        label: "耐高温离型纸",
        value: "PV20 棕色耐高温格拉辛纸（71 μm / 82 g/m²）",
        sub: "过回流焊后易剥离无残胶",
      },
      {
        label: "耐温性能",
        value: "短期/回流焊 260°C · 长期 80°C",
        sub: "长期 80°C 连续；IPC/JEDEC J-STD-020 表 5-2 曲线（255–260°C [260°C +0/-5°C] ≤30 s、>217°C 60–150 s）",
      },
      {
        label: "14 天剥离（N/cm）",
        value: "PC 10.0 / 玻璃 9.8 / SUS 9.4 / ABS 8.2",
        sub: "PE 仅 3.8 N/cm（不推未处理 PE）",
      },
      {
        label: "耐候与初粘",
        value: "初粘 / 耐 UV / 耐湿 Very Good",
        sub: "23°C 静剪 Good · 耐增塑剂 Medium",
      },
      {
        label: "适用场景",
        value: "FPC 固定 · 电子细孔 PU/EVA 垫片 · 毛毡/吸音棉",
      },
    ],
    highlightsHeading: "为什么精密电子泡棉、毛毡与加厚 FPC 选 tesa 8854",
    highlights: [
      {
        title: "100 μm 胶量翻倍，剥离力飙升至 9.4–10.0 N/cm",
        body: "相比 8853（50 μm）提供更充沛的润湿厚度，应对微粗糙金属、玻璃、PC 外壳及细孔电子垫片更加从容。",
      },
      {
        title: "适用于泡棉与毛毡固定",
        body: "初粘力 Very Good，适用于扬声器防尘棉、微型声学棉、毛毡及 100 μm 控厚电子 EVA 垫粘接。",
      },
      {
        title: "兼容 260°C 回流焊与 80°C 长期热环境",
        body: "71 μm 棕色耐高温格拉辛离型纸过炉后易剥离无残胶，减少 SMT 产线返工。",
      },
    ],
    pitfallsHeading: "tesa 8854 选型注意事项与对照",
    pitfalls: [
      {
        tag: "PE 与 EPDM 边界",
        question: "8854 官方标明适用于泡棉，那 PE 泡棉和 EPDM 能用吗？",
        answer:
          "不能一概而论。8854 实测对 PE 剥离仅 3.4（初始）/ 3.8 N/cm（14 天）且耐增塑剂仅 Medium，因此只推荐用于细孔 PU/EVA 泡棉；PE 泡棉请换 3M 9495LE / 9472LE，EPDM 请换 tesa 4965。",
        keyPoint: "PE 泡棉选 3M 9495LE / 9472LE；EPDM 选 tesa 4965",
        relatedProductId: "3m-9495le",
        relatedProductLabel: "查看 3M 9495LE",
      },
    ],
    dieCutForms: ["FPC 过炉背胶", "细孔泡棉/毛毡薄型复合模切", "精密排废切片"],
  },

  // -------------------------------------------------------------------------
  // #17 DIC 8800CH
  // -------------------------------------------------------------------------
  "dic-8800ch": {
    officialName: "DIC DAITAC® #8800CH（双离型纸版 #8800CHW）",
    title: "DIC 8800CH 高强可再剥离双面无纺布胶带",
    lead: "145 μm 迪爱生旗舰环保拆解与返工双面胶：纵横拉伸强度达 32 / 31 N/20mm 撕除不断裂，经 60°C/90%RH × 7 天湿热老化后无残胶整条剥离，通过 UL 969 认证。",
    badges: [
      "145 μm 高强无纺布",
      "纵横抗拉 32/31 N/20mm",
      "60°C/90%RH 老化无残胶",
      "UL 969 (MH12834)",
    ],
    quickSpecs: [
      {
        label: "总厚度（不含纸）",
        value: "145 μm（0.145 mm）",
        sub: "白色高强纤维素无纺布 + 丙烯酸",
      },
      {
        label: "离型纸",
        value: "印 DIC #8800CH 离型纸",
        sub: "可选双离型纸版 #8800CHW",
      },
      {
        label: "180° 剥离（1h）",
        value: "SUS/ABS/HIPS 15.2 · PET 15.0 · PP 13.0",
        sub: "单位 N/20mm（约 6.5–7.6 N/cm）",
      },
      {
        label: "纵横拉伸强度",
        value: "MD 32 / TD 31 N/20mm",
        sub: "近各向同性，整条撕除不易断裂",
      },
      {
        label: "湿热返工实测",
        value: "60°C/90%RH×7d 后 SUS/ABS 无残胶",
        sub: "40°C/1kg 静剪 <1 mm/hr",
      },
      {
        label: "合规认证",
        value: "UL 969（MH12834）· RoHS 10 项",
        sub: "注意：非无卤/非低 VOC 专款",
      },
    ],
    highlightsHeading: "为什么 OA 打印机与环保拆解家电选用 DIC 8800CH",
    highlights: [
      {
        title: "MD 32 / TD 31 N/20mm 纵横均衡抗拉，撕除不断条",
        body: "普通无纺布胶撕除时极易纵向分叉断纸，8800CH 纵横近各向同性的高强基材让海绵与绝缘片可整片干脆揭下。",
      },
      {
        title: "60°C/90%RH 湿热老化 7 天仍无残胶",
        body: "专为应对家电/OA 办公设备欧盟 WEEE 拆解回收与售后维修返工设计，大幅减少残胶清理人工。",
      },
      {
        title: "对发纹钢、ABS、PET、PP 剥离极其均衡",
        body: "145 μm 薄型机身兼顾高抗拉强度，并提供宽幅 1,060 mm 双离型纸款 #8800CHW 方便异形套冲。",
      },
    ],
    pitfallsHeading: "DIC 8800CH 选型注意事项与对照",
    pitfalls: [
      {
        tag: "8800CH vs tesa 4965",
        question:
          "需要售后可再剥离选 DIC 8800CH，还是耐高温低 VOC 永久固定选 tesa 4965？",
        answer:
          "需要售后维修拆解、WEEE 回收无残胶时优选 DIC 8800CH（145 μm，UL 969）；若工况需要 200°C/100°C 永久高剪切、VDA 278 低 VOC 报告或含油 EPDM 阻隔密封，则优选红膜 PET 载体的 tesa 4965。",
        keyPoint:
          "无残胶返工选 DIC 8800CH；永久耐热 / 低 VOC / EPDM 选 tesa 4965",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "对比 tesa 4965",
      },
    ],
    dieCutForms: [
      "OA 打印机海绵缓冲垫背胶",
      "可维修盖板/麦拉冲型",
      "双离型纸（8800CHW）异形模切",
    ],
  },

  // -------------------------------------------------------------------------
  // #18 皇冠 DS511
  // -------------------------------------------------------------------------
  "crown-ds511": {
    officialName: "皇冠高强度棉纸双面胶带 DS511（5 系列 / Series 5）",
    title: "皇冠 DS511 薄型高粘双面棉纸胶带（5 系列）",
    lead: "120 μm 薄型通用主力棉纸胶带，长期耐温 80°C（短期 100°C）、粘着力 ≥13 N/25mm、抗反弹抗翘曲，专为薄膜开关、铭牌标牌、麦拉绝缘片与薄型泡棉大批量模切降本设计。",
    badges: [
      "120 μm 薄型棉纸",
      "长期 80°C / 短期 100°C",
      "粘着力 ≥13 N/25mm",
      "薄型模切降本主力",
    ],
    quickSpecs: [
      {
        label: "使用层厚度",
        value: "120 μm（0.12 mm）",
        sub: "半透明棉纸 + 高性能溶剂型丙烯酸胶",
      },
      {
        label: "耐温性",
        value: "长期 80°C / 短期 100°C",
        sub: "高于 80–100°C 或贴 LSE 请升级皇冠 DS613",
      },
      { label: "剥离强度（钢板，180°）", value: "≥ 13 N/25mm（≥ 5.2 N/cm）" },
      {
        label: "初粘与持粘",
        value: "初粘 ≤100 mm（滚球）· 持粘 ≥24 h（1 kg，25×25 mm）",
      },
      {
        label: "离型与加工",
        value: "格拉辛/双硅离型纸 · 冲切不溢胶、排废爽利",
      },
      {
        label: "典型场景",
        value: "薄膜开关、家电/电子铭牌、麦拉片、薄型 EVA/PU 泡棉",
      },
    ],
    highlightsHeading: "为什么薄膜开关、铭牌与薄型模切选皇冠 DS511",
    highlights: [
      {
        title: "120 μm 薄型低增厚，兼顾贴合平整与抗反弹",
        body: "相比 160 μm 厚棉纸胶更轻薄紧凑，贴合薄膜开关、薄金属铭牌与麦拉绝缘片不显厚重，折弯曲面抗翘边表现稳定。",
      },
      {
        title: "溶剂型丙烯酸强初粘，冲切不溢胶、排废高效",
        body: "滚球初粘 ≤100 mm、持粘 ≥24 h，对金属、ABS、纸品、皮革与细孔薄 EVA/PU 泡棉粘附可靠，适合高速模切排废出货。",
      },
      {
        title: "国产一线成熟品控，大批量降本交期稳",
        body: "常备宽幅原卷库存，支持分条贴合、整版半断排废、加宽易撕边与卷装/散片交付，大幅降低大批量辅料成本。",
      },
    ],
    pitfallsHeading: "皇冠 DS511 选型注意事项与对照",
    pitfalls: [
      {
        tag: "511 vs 613",
        question:
          "遇到 100–120°C 发热部位、需要厚胶填缝或粘 PP/PE 塑壳，511 行不行？",
        answer:
          "不行。皇冠 DS511 为 120 μm、长期耐温 80°C（短期 100°C）且非低表面能专款。遇到更高耐温要求、粗糙泡棉需要 160 μm 胶厚，或 PP/PE 等低表面能表面，请升级皇冠 DS613（160 μm / 厂家标称 120°C / 适配 LSE，长期耐热须实测老化）。",
        keyPoint: "中高温 / 厚胶填缝 / PP·PE 表面 → 升级皇冠 DS613",
        relatedProductId: "crown-ds613",
        relatedProductLabel: "查看皇冠 DS613",
      },
      {
        tag: "出口 UL 认证项目",
        question: "欧美客户要求图纸必须带 UL 969 档案号怎么选？",
        answer:
          "皇冠 DS511 未单列 UL 969 档案号；若终端强制查验 UL 969 编号，请切换 DIC 8800CH（145 μm 无纺布，UL 969）、tesa 4972（48 μm PET，UL 969）或 tesa 4965。",
        keyPoint: "强制 UL 969 → 选用 DIC 8800CH、tesa 4972 或 tesa 4965",
        relatedProductId: "dic-8800ch",
        relatedProductLabel: "查看 DIC 8800CH",
      },
    ],
    dieCutForms: [
      "薄膜开关与铭牌标牌背胶",
      "薄型 EVA/PU 泡棉与麦拉复胶",
      "圆点/方片卷装或整版半断排废",
    ],
  },

  // -------------------------------------------------------------------------
  // #19 皇冠 DS613
  // -------------------------------------------------------------------------
  "crown-ds613": {
    officialName:
      "皇冠高强度棉纸双面胶带 DS613（6 系列 / Series 6 — 适配 LSE 低表面能）",
    title: "皇冠 DS613 低表面能棉纸双面胶（6 系列，厂商标称 120°C）",
    lead: "160 μm 国产高端棉纸双面胶主力，厂商标称耐温 120°C 且适配 LSE 低表面能表面，兼顾强粘、耐热与国产替代成本优势。",
    badges: [
      "160 μm 棉纸",
      "标称 120°C",
      "适配 LSE 低表面能",
      "国产中高端替代主力",
    ],
    quickSpecs: [
      {
        label: "使用层厚度",
        value: "160 μm（0.16 mm）",
        sub: "半透明棉纸 + 耐温 LSE 丙烯酸胶",
      },
      {
        label: "耐温性",
        value: "120°C（厂家标称值）",
        sub: "单一未拆分长/短期标称值；用于 105°C 长期电气绝缘前须实测老化",
      },
      { label: "剥离强度（钢板，180°）", value: "≥ 15 N/25mm（≥ 6.0 N/cm）" },
      { label: "初粘与持粘", value: "初粘 ≤100 mm（滚球）· 持粘 ≥24 h（1 kg，25×25 mm）" },
      {
        label: "表面能适配",
        value: "适配 LSE 低表面能表面",
        sub: "可作为 PP/PE 塑壳与 PE 泡棉国产降本方案",
      },
      {
        label: "交付形态",
        value: "冲型模切 / 泡棉与青稞纸复胶 / 卷装片装排废",
      },
    ],
    highlightsHeading: "为什么中高温与低表面能国产替代首选皇冠 DS613",
    highlights: [
      {
        title: "厂家标称 120°C 与 160 μm 厚胶，覆盖中高温应用场景",
        body: "耐温标称高于 DS511（长期 80°C / 短期 100°C）且胶厚达 160 μm，适合电池包、电源适配器、电机周边与家电发热部位贴装（用于长期高温工况前须按工况实测老化）。",
      },
      {
        title: "适配 LSE 表面，用于 PP/PE 与 PE 泡棉降本",
        body: "预算不便全线使用 3M 9495LE 时，皇冠 DS613 是工厂成熟的国产 LSE 替代方案（大货前建议寄样实测剥离）。",
      },
      {
        title: "经硅胶处理剂预处理后亦可做经济型硅胶脚垫背胶",
        body: "配合硅胶处理剂可显著降低中温防滑硅胶脚垫的综合单价，且具备良好的抗翘曲表现（持续高温工况须实测老化）。",
      },
    ],
    pitfallsHeading: "皇冠 DS613 选型注意事项与对照",
    pitfalls: [
      {
        tag: "EPDM 析油边界",
        question: "皇冠 DS613 既然适配 LSE，能用来贴户外 EPDM 密封条吗？",
        answer:
          "不建议。613 为棉纸基材无 PET 防油阻隔膜，遇到含操作油的 EPDM 橡胶长期热老化易渗透软化。EPDM 请选带 PET 阻隔层的 tesa 4965 或 3M 9495LE。",
        keyPoint: "EPDM 泡棉 → 切换 tesa 4965 或 3M 9495LE",
        relatedProductId: "tesa-4965",
        relatedProductLabel: "查看 tesa 4965",
      },
    ],
    dieCutForms: [
      "泡棉/青稞纸/麦拉复胶冲型",
      "卷装/片装半断排废",
      "加宽易撕拉耳",
    ],
  },
};
