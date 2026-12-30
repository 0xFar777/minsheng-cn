import type { ApplicationDetail } from "@/types/application";

export type ApplicationLocaleBundle = Record<string, ApplicationDetail>;

export const APPLICATIONS_LOCALE_ZH: ApplicationLocaleBundle = {
  "battery-pack-insulation": {
    seoTitle: "锂电池模组与电源绝缘模切方案 - 闽盛科技",
    seoDescription:
      "提供青稞纸电芯垫片、13 kV（0.125 mm）麦拉绝缘片、琥珀 PET 高温胶带、EVA/PE 泡棉缓冲垫及 PP 支架 300LSE 背胶方案，支持卷装自动贴片与 3–5 天打样。",
    shortLabel: "电池与电源",
    title: "锂电池 Pack 与开关电源绝缘隔离模切方案",
    lead: "围绕 18650/21700 圆柱电芯、软包/方壳模组及开关电源，自主模切耐电焊飞溅青稞纸面垫（含适配 18650/21700 镍片排布的一体式多孔连片）、0.125 mm 级 ~13 kV 3D 折弯麦拉绝缘片、PP 塑胶支架专用 300LSE 背胶及电芯缓冲隔垫。",
    badges: [
      "青稞纸干态 1.5–2.5 kV · 0.125 mm 麦拉 ~13 kV",
      "可选原材 UL 94 V-0 / VTM-0",
      "PP 支架专用 300LSE 背胶",
      "18650/21700 卷装自动贴片",
    ],
    boundariesHeading: "电池与电源绝缘选型的 4 个核心工况边界",
    boundaries: [
      {
        label: "击穿耐压边界",
        value: "干态 1.5–2.5 kV / ~13 kV（0.125 mm）",
        note: "0.25 mm 青稞纸干态击穿 1.5–2.5 kV（ASTM D710）；0.125 mm 麦拉（BOPET）击穿约 13 kV。",
      },
      {
        label: "耐温与防潮等级",
        value: "105°C / 130°C",
        note: "青稞纸属 UL A 级 105°C；麦拉达 IEC B 级 130°C 且吸水率 <0.6%，高湿首选。",
      },
      {
        label: "电池级低氯离子",
        value: "≤500 mg/kg",
        note: "低氯电池级青稞纸严格控制氯离子含量，防止腐蚀镍片与铜铝极耳。",
      },
      {
        label: "PP 支架防翘边",
        value: "300LSE 低能胶系",
        note: "PP 塑胶电芯支架表面能低，常规首选 3M 9495LE（耐压 7.1 kV，不含底纸总厚 0.17 mm）；无 UL 要求的降本项目，经实测目标 PP 剥离力后可选皇冠 DS613（厂商标称 120°C）。",
      },
    ],
    matrixHeading: "各部位绝缘、固定与缓冲选型矩阵",
    matrixLead:
      "按电击穿耐压、点焊毛刺防护、PP/金属贴合材质与温湿度边界匹配具体型号与交付形态。",
    matrixColumns: [
      "应用部位",
      "核心工程需求",
      "推荐模切型号",
      "供货形态与配胶说明",
    ],
    matrixRows: [
      {
        position: "18650 / 21700 电芯正极面垫",
        requirement: "抗点焊毛刺刺穿，耐电弧 75–125 s，高速自动贴片",
        recommendedModel: "青稞纸绝缘垫片",
        productId: "fish-paper",
        backingOrForm: "0.20–0.25 mm 单面背胶，≥80 gsm 格拉辛底纸卷装自动供料，或按镍片排布冲切一体式多孔连片",
      },
      {
        position: "青稞纸 / 绝缘片贴 PP 塑胶支架",
        requirement: "防止在低表面能 PP/PE 支架上弹脱翘边，兼顾 7.1 kV 耐压",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm:
          "0.17 mm（不含底纸，约 12 μm PET 夹芯）；非对称 300LSE 涂胶，2.8 mil 面贴绝缘片、3.4 mil 侧贴 PP 支架",
      },
      {
        position: "开关电源 / 适配器 3D 隔离罩",
        requirement: "~13 kV（0.125 mm）高压绝缘、吸水率 <0.6%、B 级 130°C 耐温",
        recommendedModel: "麦拉片（BOPET 绝缘膜）",
        productId: "mylar-pet-film",
        backingOrForm:
          "0.125–0.25 mm 阻燃 FR-PET（VTM-0 / V-0），圆角压痕 3D 折弯",
      },
      {
        position: "电芯捆扎固定与线圈层间绝缘",
        requirement: "≤200°C 烘烤洁净撕除、4.5–8.0 kV 绝缘耐压、综合成本更优",
        recommendedModel: "琥珀色 PET 高温胶带",
        productId: "pet-amber-high-temp-tape",
        backingOrForm: "0.05–0.08 mm 氟素 PET 离型膜模切圆点/条贴或分条卷",
      },
      {
        position: "电芯侧向缓冲与防震隔垫",
        requirement: "闭孔防震压缩回弹，可选阻燃泡棉（原材达 UL 94 HF-1）",
        recommendedModel: "EVA 泡棉 / PE 泡棉",
        productId: "eva-foam",
        backingOrForm:
          "全断散片（EVA 配 3M 9448A 仅限金属/ABS，PP 支架改配 9495LE；闭孔 PE 配 3M 9495LE）",
      },
      {
        position: "金属散热板 / 电源外壳高温固定",
        requirement: "长期 149°C（短时 204°C）纯丙烯酸稳固粘接，耐压 1.8 kV",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "0.058 mm 200MP 纯胶膜复合麦拉或金属标识板冲型",
      },
    ],
    pitfallsHeading: "电池与电源绝缘选型常见 3 个误区",
    pitfalls: [
      {
        title: "青稞纸好贴，但另一面贴在 PP 支架上会翘边",
        detail:
          "青稞纸表面能高（>45 mN/m）几乎能配所有薄胶，但 PP 电池支架属低表面能难粘材质，若仍用普通棉纸胶极易脱胶。贴 PP/PE 支架常规首选 3M 9495LE；无 UL 要求的降本项目，经目标 PP 来样实测剥离力后可选皇冠 DS613（厂商标称 120°C）。",
      },
      {
        title: "忽略青稞纸温湿度储存、折弯丝向与耐水限制",
        detail:
          "青稞纸环境湿度 >70% RH 易吸湿翘曲且电阻率大幅下降，<25% RH 折弯易脆裂。应密封保存在 40–60% RH，90° 折弯须垂直于纤维纵向（MD）；高湿闷热或 >10 kV 工况请直接升级为麦拉片（BOPET）。",
      },
      {
        title: "把 200°C 琥珀色 PET 高温胶带当成 260°C 聚酰亚胺（PI）使用",
        detail:
          "琥珀色 PET 高温胶带成本比 PI 低 65–75%，适合电芯固定、≤130°C B 级长期线圈绝缘及 ≤200°C（30 min）浸漆烘烤遮蔽，但 BOPET 基材在 250–260°C 会熔融缩边，严禁直接进 260°C 波峰焊或回流焊炉。",
      },
    ],
    caseStudy: {
      statusBadge: "标准工程工况案例",
      marketTag: "新能源 · 锂电 Pack 产线",
      title: "高速自动贴垫机用青稞纸绝缘环与 3D 折弯阻燃麦拉片",
      summary:
        "降低 Pack 产线机贴断底纸、步距漂移与高湿环境吸湿翘边风险——常备 UL 94 V-0 原材青稞纸/FR-PET 麦拉，配 ≥80 gsm 抗撕裂格拉辛底纸卷装。",
      challenge:
        "华南、华东高湿地区及沿海动力与储能电池 Pack 产线，使用普通卷料上高速自动贴垫机时，常出现底纸拉断、步距漂移卡机和切边毛刺等问题；梅雨季及车间环境湿度长期高于 70% RH，常规青稞纸容易吸湿翘边、绝缘电阻下降，带来正极边缘短路或自动贴片卡机隐患。",
      stackSolution:
        "选用深圳常备的青稞纸（≥0.20 mm，原材可选 UL 94 V-0）或无卤阻燃 FR-PET 麦拉（0.125 mm 击穿约 13 kV，原材 VTM-0 / V-0），厂内复贴 3M 9495LE（0.17 mm PET 夹芯 300LSE 双面胶），确保在低表面能 PP 电芯支架上不易翘边。",
      convertingDelivery:
        "采用硬质精磨刀模冲切并控制切边毛刺，复 ≥80 gsm 抗撕裂格拉辛底纸交付 3 英寸机贴半断卷装（麦拉片可加做压痕折弯片装），常规 3–5 天出样。",
      qcAndBoundary:
        "首件核验同心度、孔位与半断切穿深度，外箱贴附生产批次标签追溯。青稞纸需密封存于 40–60% RH 环境；若产线长期湿度 >70% RH 或耐压需求 >10 kV，直接升级为阻燃 FR-PET 麦拉。",
      primaryProductId: "fish-paper",
    },
    faqsHeading: "电池与电源绝缘模切常见问答",
    faqs: [
      {
        question: "18650 / 21700 电芯青稞纸面垫能做卷装适配自动贴垫机吗？",
        answer:
          "可以。我们用高硬度 CNC 雕刻钢模或耐磨平刀钢模加工，搭配 ≥80 gsm 抗撕裂格拉辛底纸或 PET 离型膜按指定步距排废收卷，直接适配客户产线自动贴青稞纸机。",
      },
      {
        question: "是否可以提供符合 UL 94 V-0 或 VTM-0 的阻燃绝缘片？",
        answer:
          "可以。厂内常备阻燃原材包括青稞纸（≥0.20 mm，UL 94 V-0）、无卤 FR-PET 麦拉（0.05–0.20 mm 为 VTM-0 / ≥0.25 mm 为 V-0）以及 EVA/PE 泡棉（UL 94 HF-1）；以上等级均属原厂基材认证，非成品模切组件认证。",
      },
      {
        question: "L 型或 U 型 3D 折弯麦拉绝缘片如何保证折痕处耐压不击穿？",
        answer:
          "厚度 0.188–0.35 mm 的麦拉片严禁用锋利刀线划伤表层，我们采用 0.7–1.0 mm 圆角压痕线（R 刀）成型，避免表面微小划痕，降低 90°–180° 折弯处绝缘开裂风险。",
      },
    ],
    ctaHeading: "发来电芯或电源绝缘图纸，3–5 天快速打样",
    ctaSubtitle:
      "请告知击穿电压要求、电芯规格、贴合支架材质（PP/金属）与自动机步距，快速匹配胶材并寄样实测。",
  },

  "electronics-cushioning-fpc": {
    seoTitle: "消费电子泡棉模切、硅胶脚垫与 FPC 回流焊 - 闽盛科技",
    seoDescription:
      "定制精密 EVA/PU 泡棉垫、防滑硅胶脚垫（专用处理剂/AB 或 S/S 方案）、tesa 8853/8854 260°C 回流焊 FPC 胶带及 PET 保护膜，3–5 天打样。",
    shortLabel: "消费电子与 FPC",
    title: "消费电子缓冲防尘、FPC 回流焊与表面保护膜方案",
    lead: "针对手机、声学喇叭、摄像头模组与智能硬件内部极窄间隙，提供高回弹泡棉垫片、防滑硅胶脚垫（预处理不掉胶）、260°C 无铅回流焊 FPC 胶带及 1–150 g 分级 PET 表面保护膜。",
    badges: [
      "tesa 8853/8854 过 260°C 回流焊",
      "48 μm tesa 4972 超薄 PET",
      "硅胶处理剂 / 硅胶 AB 胶方案",
      "1–150 g 分级 PET 保护膜",
    ],
    boundariesHeading: "消费电子与 FPC 模切的 4 个关键工艺边界",
    boundaries: [
      {
        label: "FPC 回流焊耐温",
        value: "260°C 无铅回流",
        note: "tesa 8853（50 μm）与 8854（100 μm）配耐高温格拉辛底纸，在额定 260°C 短期回流焊过程中洁净剥离不易残胶。",
      },
      {
        label: "超薄紧凑间隙",
        value: "48–50 μm",
        note: "tesa 4972（48 μm 透明 PET）适合超薄间隙 LCD 反射膜，tesa 8853（50 μm）适合过回流焊的 FPC 补强片。",
      },
      {
        label: "硫化硅胶表面能",
        value: "20–24 mN/m",
        note: "普通丙烯酸胶直贴未处理硅胶易脱落；硅胶/丙烯酸 AB 双面胶连续约 100–125°C，底涂 + 467MP/468MP 可覆盖至 149°C，超过 149°C 须选双面硅胶 S/S 或机械限位。",
      },
      {
        label: "保护膜精密粘力",
        value: "1–150 g/25mm",
        note: "硅胶/丙烯酸/PU 三大胶系 4 档粘力梯度；防指纹 AF/AR 镀膜玻璃建议选用低粘 PU 以降低残影风险。",
      },
    ],
    matrixHeading: "消费电子关键工位与模切选型对照表",
    matrixLead:
      "按间隙厚度、是否过 SMT 回流焊、压缩应力与表面光学防残胶需求精准匹配。",
    matrixColumns: [
      "电子器件与工位",
      "核心性能与工艺要求",
      "推荐模切型号",
      "加工细节与配胶建议",
    ],
    matrixRows: [
      {
        position: "FPC 补强片与 SMT 耐高温贴装",
        requirement: "过 260°C 无铅回流焊峰值，50 μm 超薄微孔模切低溢胶",
        recommendedModel: "tesa 8853",
        productId: "tesa-8853",
        backingOrForm: "50 μm 无纺布基材 + PV41 耐高温白色格拉辛底纸",
      },
      {
        position: "高剥离力回流焊 / 细孔泡棉贴合",
        requirement:
          "260°C 回流焊峰值（长期 80°C），9.4–10.0 N/cm 剥离（SUS/PC，180°，14 天，ISO 29862 / AFERA 5001）",
        recommendedModel: "tesa 8854",
        productId: "tesa-8854",
        backingOrForm: "100 μm 无纺布基材 + 71 μm 耐高温格拉辛底纸",
      },
      {
        position: "喇叭防尘网与声学吸音垫（透气防尘）",
        requirement: "10–80 PPI 透气过滤与声学吸音防尘（密度 18–80 kg/m³）",
        recommendedModel: "PU 泡棉垫片",
        productId: "pu-foam",
        backingOrForm:
          "严禁无基材纯胶膜，仅配 3M 9448A / DIC 8800CH 等带基材双面胶",
      },
      {
        position: "电池与中框防震缓冲隔垫",
        requirement:
          "闭孔高回弹吸能（38°–70° Shore C，可选永久防静电 / HF-1 阻燃）",
        recommendedModel: "EVA 泡棉垫片",
        productId: "eva-foam",
        backingOrForm:
          "裸片或复背胶模切（防静电须选永久高分子型，禁用迁移型粉红 EVA）",
      },
      {
        position: "电子底座防滑硅胶脚垫",
        requirement: "高摩擦防滑、抗压缩永久变形，并按工况耐温匹配背胶",
        recommendedModel: "硅胶脚垫 / 垫片",
        productId: "silicone-pad",
        backingOrForm:
          "处理剂 + 丙烯酸胶（9448A 70°C / 9495LE 93°C / 468MP 149°C），或硅胶/丙烯酸 AB 双面胶（约 100–125°C），>149°C 须用双面硅胶 S/S",
      },
      {
        position: "LCD 背光反射片与窄边框固定",
        requirement:
          "48 μm 超薄 PET 抗拉伸不变形，钢面 9.6 N/cm（180°，14 天，ISO 29862 / AFERA 5001）与上游原材 UL 969",
        recommendedModel: "tesa 4972",
        productId: "tesa-4972",
        backingOrForm: "0.048 mm 透明 PET 双面胶整版片装或卷装半断",
      },
      {
        position: "盖板玻璃、屏体与外观件保护膜",
        requirement: "85°C/85%RH 测试下防鬼影低残胶，可选双面抗静电 <500 V",
        recommendedModel: "PET 表面保护膜",
        productId: "pet-protective-film",
        backingOrForm: "2 层制程防护或 3 层带 1/2 撕膜标出货保护（配易撕拉耳）",
      },
      {
        position: "一般电子垫片、泡棉与遮光固定",
        requirement: "初粘好、润湿快、棉纸基材模切防拉丝",
        recommendedModel: "3M 9448A",
        productId: "3m-9448a",
        backingOrForm: "0.15 mm 通用型棉纸双面胶（遮光可选黑色 9448AB）",
      },
    ],
    pitfallsHeading: "消费电子与 FPC 模切 3 大常见失误",
    pitfalls: [
      {
        title: "用 3M Primer 94 或 K520 当硅胶底涂，或忽略背胶耐温上限",
        detail:
          "Primer 94 与 K520 对硫化硅胶无效。即使经硅胶专用处理剂预处理，丙烯酸背胶仍受限于 70–149°C，AB 硅胶/丙烯酸胶连续上限约 100–125°C；长期 >149°C 须改用双面硅胶 S/S 或机械卡扣限位。",
      },
      {
        title: "把 48 μm tesa 4972 贴在粗糙泡棉上或送进 260°C 回流焊",
        detail:
          "tesa 4972 总厚仅 48 μm，单面胶层很薄，无法填平开孔海绵或粗面泡棉，且短时耐温上限为 200°C。过 260°C 回流焊请用 tesa 8853/8854，泡棉贴合请换 3M 9448A 或 tesa 4965。",
      },
      {
        title: "AF 防指纹玻璃用高粘硅胶膜，或终端出货错用 2 层保护膜",
        detail:
          "带防指纹镀膜的盖板玻璃建议用低粘 PU 保护膜防鬼影；仅车间周转用 2 层膜即可，若要随成品屏幕带给消费者撕膜，则应选带表层防护的 3 层结构并配 1/2 步骤撕膜标签。",
      },
    ],
    caseStudy: {
      statusBadge: "标准工程工况案例",
      marketTag: "消费电子 · SMT 回流焊",
      title: "260°C 无铅回流焊 FPC 补强与超薄模组固定（tesa 8853 / 8854）",
      summary:
        "解决小批量采购 tesa 8853/8854 交期 4–6 周、需整支母卷压货难题——深圳按需分条模切配耐高温底纸交付。",
      challenge:
        "电子代工厂小批量采购原厂 tesa 8853（50 μm）与 tesa 8854（100 μm）往往面临整支母卷起订或 4–6 周交期；若误用普通棉纸双面胶过 260°C 无铅回流焊，极易发黄溢胶、失去持粘力导致 FPC 补强移位。",
      stackSolution:
        "通过深圳正规供应链采购原厂 tesa 8853（50 μm 超薄无纺布，适用于超薄间隙 FPC/LCD）或 tesa 8854（100 μm 双倍厚度，适用于微粗糙表面与细孔泡棉），厂内按客户图纸小批量灵活分条模切，免去整卷压货成本。",
      convertingDelivery:
        "配耐高温格拉辛底纸交付精密半断窄框卷装（加做无胶易撕拉耳）或带治具定位孔刚性片装，在深圳宝安厂内完成精密分条与模切，直接匹配客户 SMT 产线节拍。",
      qcAndBoundary:
        "严格执行来料母卷批号核验、首件外形与拉耳对齐度确认，以及制程毛刺/溢胶巡检。注意 260°C 仅为回流焊短期峰值耐温（tesa 8854 长期连续使用上限为 80°C）。",
      primaryProductId: "tesa-8853",
    },
    faqsHeading: "消费电子与 FPC 模切常见问答",
    faqs: [
      {
        question: "微小泡棉件与保护膜能加做产线方便撕取的易撕拉耳吗？",
        answer:
          "可以。我们常规在模切件上预留无胶折弯拉耳、异形手柄，或做底纸背划切口及 3 层保护膜 1/2 标贴，便于作业员戴手套快速揭膜。",
      },
      {
        question: "屏幕背光与 LED 遮光需要黑色不透光双面胶，有现货吗？",
        answer:
          "有的。3M 9448AB 即为 9448A 的黑色遮光版本，此外也可搭配黑色哑光麦拉片或黑色 EVA/PU 泡棉进行遮光垫片一体冲型。",
      },
      {
        question: "硅胶垫片与高透 PET 保护膜如何防止静电吸附灰尘？",
        answer:
          "可按需在模切前为硅胶外观面预先覆防静电保护膜，高洁净要求的双面防静电 PET 保护膜可采用密封防静电包装出货。",
      },
    ],
    ctaHeading: "提交消费电子图纸或器件清单，快速试样匹配",
    ctaSubtitle:
      "告诉我们间隙厚度、是否经过 260°C 回流焊及塑料/玻璃镀膜类型，工程师协助选胶并在 3–5 天内寄样。",
  },

  "automotive-outdoor-sealing": {
    seoTitle: "汽车内饰、EPDM/IXPE 防水密封与 VHB 方案 - 闽盛科技",
    seoDescription:
      "定制耐候耐臭氧 EPDM 泡棉、IXPE/XPE 闭孔 PE 泡棉、低 VOC tesa 4965、3M 9495LE 及 3M VHB 5952/4941 结构泡棉胶，3–5 天打样。",
    shortLabel: "汽车与户外",
    title: "汽车内饰、车载结构固定与户外防水耐候密封方案",
    lead: "针对户外通信机柜、充电桩、车载密封及高低表面能异种材质粘接，提供耐 UV 臭氧的闭孔 EPDM / IXPE 泡棉垫片、低 VOC 认证的 tesa 4965、专为 PP/PE 设计的 3M 9495LE 及 3M VHB 结构胶系列。",
    badges: [
      "EPDM 耐候臭氧 / IXPE 闭孔防水",
      "tesa 4965 VDA 278 低 VOC",
      "3M 9495LE PP/PE 及低油 EPDM",
      "3M VHB 5952 / 4941 系列",
    ],
    boundariesHeading: "户外防水与车载工况的 4 大材料边界",
    boundaries: [
      {
        label: "户外耐 UV 与臭氧",
        value: "-40 至 +120°C",
        note: "真 EPDM 闭孔发泡长期耐日晒、臭氧与雨水达 120°C（短时 130–150°C）；但遇矿物油、汽柴油及芳烃溶剂会迅速溶胀，涉油/燃油工况请改选丁腈 NBR、氢化丁腈 HNBR、氟胶 FKM 或氟硅胶 FVMQ（常规 VMQ 硅胶遇柴油与矿物油仍会溶胀）。",
      },
      {
        label: "车载低 VOC 与阻燃",
        value: "VDA 278 / EN 45545-2",
        note: "上游 tesa 4965 原材具备 VDA 278 低散发与轨道 EN 45545-2 数据，兼具良好耐增塑剂性能。",
      },
      {
        label: "LSE 塑胶高剥离力",
        value: "PP 面 13.7 N/cm",
        note: "3M 9495LE（300LSE 胶系）在未处理 PP 面达 13.7 N/cm（180°，72 h，ASTM D3330），适用于 PP/PE、喷粉面及低油 EPDM（含油 EPDM 优选 tesa 4965）。",
      },
      {
        label: "异种材料结构抗震",
        value: "VHB 5952 / 4941 系列",
        note: "闭孔 3M VHB 5952 / 4941 丙烯酸泡棉胶兼顾高韧性抗冲击与热胀冷缩形变缓冲，替代铆钉与打胶。",
      },
    ],
    matrixHeading: "汽车与户外设备模切选型对照矩阵",
    matrixLead:
      "围绕防雨防尘密封、橡胶防迁油及 PP/ABS/喷粉金属粘接，匹配长寿命胶材与发泡体。",
    matrixColumns: [
      "密封 / 结构部位",
      "环境与受力挑战",
      "推荐模切型号",
      "配胶与冲型方案说明",
    ],
    matrixRows: [
      {
        position: "户外机柜、灯具与充电桩门框密封",
        requirement: "长期淋雨、耐紫外线臭氧与多次开合压缩恢复",
        recommendedModel: "EPDM 泡棉密封条/框",
        productId: "epdm-foam",
        backingOrForm:
          "复合 tesa 4965（低油配方 EPDM 可选 3M 9495LE）PET 带膜胶防拉伸模切",
      },
      {
        position: "防水缓冲隔垫与车载防潮隔音",
        requirement: "独立闭孔 XPE/IXPE 阻水防潮、模切尺寸稳定性高",
        recommendedModel: "PE 泡棉（IXPE/XPE）",
        productId: "pe-foam",
        backingOrForm:
          "复低表面能专用 3M 9495LE 或 tesa 4965，整框散片或分区拼接",
      },
      {
        position: "EPDM 胶条背胶与车内低散发装饰条",
        requirement: "VDA 278 低 VOC、耐增塑剂，长期 100°C / 短时 200°C",
        recommendedModel: "tesa 4965",
        productId: "tesa-4965",
        backingOrForm: "205 μm 红膜 PV0 便于撕膜，精密小件可选纸底 PV1/PV4",
      },
      {
        position: "未处理 PP/PE 塑壳、保险杠配件与喷粉面",
        requirement:
          "300LSE 胶系在 PP 面达 13.7 N/cm（180°，72 h，ASTM D3330），长期耐温 93°C",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm:
          "0.17 mm（不含底纸，PET 夹芯），3.4 mil 较厚胶层更利于填充粗面 PP 与喷粉面",
      },
      {
        position: "喷粉金属框架、烤漆饰板与支架固定",
        requirement: "高服帖 5952 系列黑色泡棉胶适用于磨砂喷粉面与烤漆塑料",
        recommendedModel: "3M VHB 5952 系列",
        productId: "3m-vhb-black",
        backingOrForm:
          "5952 系列闭孔丙烯酸泡棉（短时 149°C / 长期 93°C），可配易撕拉耳",
      },
      {
        position: "软质 PVC 密封、轨道交通与金属加强筋",
        requirement:
          "4941 系列抗增塑剂迁移，上游原材具 EN 45545-2 轨道防火测试数据",
        recommendedModel: "3M VHB 4941 系列",
        productId: "3m-vhb-gray",
        backingOrForm: "4941 系列灰色 VHB 冲型条贴或垫圈",
      },
      {
        position: "防潮镜面、内外轻载饰条",
        requirement:
          "3M 1600T（长期 70°C）或 tesa 4952（长期 80°C，上游具 LGA 家具镜面认证），非结构重载",
        recommendedModel: "tesa 4952 / 3M 1600T",
        productId: "tesa-4952",
        backingOrForm: "闭孔 PE 泡棉双面胶按图形定尺冲型（非结构承重用途）",
      },
    ],
    pitfallsHeading: "户外与汽车密封粘接 3 个常见选型误区",
    pitfalls: [
      {
        title: "户外淋雨与暴晒场景错用普通 EVA 或开孔 PU 泡棉",
        detail:
          "普通 EVA 在户外紫外线下容易老化发硬开裂，开孔 PU 则会像海绵一样吸水。户外防水耐候密封务必选用闭孔 EPDM 泡棉或高密度 IXPE/XPE 交联 PE 泡棉。",
      },
      {
        title: "EPDM 橡胶配普通无纺布棉纸胶，几个月后软化脱胶",
        detail:
          "橡胶中的增塑剂与小分子油份会向胶层迁移。普通棉纸无纺布胶无法阻隔迁油，必须选用带 PET 聚酯薄膜阻隔层的 tesa 4965 或 3M 9495LE。",
      },
      {
        title: "未处理 PP 塑件与磨砂喷粉金属直接贴常规高粘丙烯酸胶",
        detail:
          "常规 200MP 纯丙烯酸或普通胶系在表面能极低的 PP 上极易撬起。未处理 PP/PE 薄粘选 3M 9495LE；固化喷粉件结构填缝选 3M VHB 5952；未处理 PP/PE 结构填缝须加底涂或选用 VHB LSE。",
      },
    ],
    caseStudy: {
      statusBadge: "标准工程工况案例",
      marketTag: "高温高湿高 UV · 户外与车用",
      title: "高温高湿强 UV 户外机柜 EPDM 密封与 VHB 结构粘接方案",
      summary:
        "针对高温高湿强 UV 导致 PP/喷粉外壳泡棉数月内脱胶翘边的失效问题——闭孔 EPDM 复合 3M 9495LE/tesa 4965 与 VHB 5952。",
      challenge:
        "在常年高温高湿、强紫外线暴露工况下，户外充电桩、光伏机柜与车用饰条上的普通棉纸背胶泡棉垫片，往往数月内就会翘边脱胶。原因在于普通胶系既挡不住 EPDM 析油迁移，也无法长期拉住 PP 与磨砂喷粉等低表面能外壳。",
      stackSolution:
        "闭孔 EPDM 泡棉厂内多轴复合 3M 9495LE（0.17 mm PET 夹芯 300LSE，适配 PP/喷粉面）或 tesa 4965（短时 200°C、抗增塑剂）；刚性结构支架搭配 3M VHB 5952 系列黑色改性丙烯酸直贴已固化喷粉面。",
      convertingDelivery:
        "交付带离型膜背切易撕线或加长易撕拉耳的半断密封框，方便一线戴手套快速贴装，配套防护装箱与外箱批次标；常规大货确认样品后 7 天内交货。",
      qcAndBoundary:
        "高含油配方 EPDM 泡棉量产前须做 70–85°C 热老化预验证，排除油份迁移软化胶层风险。3M VHB 5952 仅贴合已固化喷粉表面（短期峰值 149°C），不可先贴后进 200°C 烤漆炉。",
      primaryProductId: "3m-9495le",
    },
    faqsHeading: "汽车与户外密封模切常见问答",
    faqs: [
      {
        question: "EPDM 密封条与车用内饰在 tesa 4965 和 3M 9495LE 之间怎么选？",
        answer:
          "需要 VDA 278 低 VOC、轨道防火或重点防橡胶增塑剂迁移时，优选 tesa 4965（205 μm）；若粘接面是未处理的 PP/PE 塑胶壳且需 PET 基材防拉伸高剥离，优选 3M 9495LE。",
      },
      {
        question: "尺寸较大的 EPDM 门框垫片模切后容易拉长变形怎么办？",
        answer:
          "我们在冲型前先为软质 EPDM 复合带 PET 薄膜支撑层的背胶（如 tesa 4965 / 9495LE），在保证粘性的同时大幅提升尺寸稳定性，避免装配时对位偏移。",
      },
      {
        question: "定制 3M VHB 结构胶与 EPDM 密封框的最小边宽和交期是多少？",
        answer:
          "常规规格 3–5 天打样寄出，标准批量订单在深圳宝安工厂 7 天内交货。闭孔泡棉或 VHB 边框的常规最小边宽一般为 2.5–3 mm（视厚度与底纸挺度而定），发来 DXF/DWG 图纸即可由工程评估并确认首件。",
      },
    ],
    ctaHeading: "发来户外密封框图或材质信息，匹配寄样",
    ctaSubtitle:
      "提供工作温度、户外/车内环境与塑料/喷粉底材说明，快速匹配 EPDM、VHB 或 LSE 胶带样片。",
  },

  "led-thermal-management": {
    seoTitle: "LED 导热双面胶与铝基散热模切方案 - 闽盛科技",
    seoDescription:
      "定制 0.8–1.5 W/m·K 无硅玻纤导热双面胶（5–25 mm 窄卷/带拉耳片装）、透明 VHB 4905/4910 透镜粘接、FR-PET 绝缘与黑色遮光条，3–5 天打样。",
    shortLabel: "LED 导热散热",
    title: "LED 导热贴装与铝基散热管理模切方案",
    lead: "面向 LED 灯条、铝基板与电源驱动散热，我们提供 5–25 mm 精密分条导热胶卷、双层 PET 带拉耳 IC 散热垫，以及透镜透明 VHB 粘接和窄边遮光条模切方案。",
    badges: [
      "0.8–1.5 W/m·K（可选 V-0 原材）",
      "≥3 kV（典型 3–4 kV）耐压 · 无硅防起雾",
      "5–25 mm LED 窄幅分切卷",
      "VHB 4905/4910 透明透镜胶",
    ],
    boundariesHeading: "LED 灯具导热与散热装配的 4 个工艺边界",
    boundaries: [
      {
        label: "玻纤导热边界",
        value: "0.8–1.5 W/m·K",
        note: "应以 ASTM D5470 热阻实测为准，避免选择过度填充陶瓷粉导致干涩失粘、裹入隔热空气的低价胶带。",
      },
      {
        label: "电气绝缘与无硅",
        value: "≥3 kV（典型 3–4 kV） / 防起雾",
        note: "0.25 mm 玻纤增强结构耐压 ≥3 kV（典型 3–4 kV；原材可选 UL 94 V-0），无环状硅氧烷挥发，避免灯珠透镜起雾。",
      },
      {
        label: "垂直载荷与温区",
        value: "≤50–100 g · ≤120°C",
        note: "丙烯酸导热胶带长期耐温 -20~120°C（短时 180°C），纯背胶仅适用于轻型灯条与小型 IC；超过 50–100 g 的垂直重型散热器须配合卡扣或螺丝。",
      },
      {
        label: "透光固定与遮光",
        value: "透明 / 遮光黑",
        note: "3M VHB 4905/4910 透明无痕粘接亚克力/PC 扩散罩；黑色 3M 9448AB 与哑光麦拉阻隔漏光。",
      },
    ],
    matrixHeading: "LED 导热与灯具关键部位选型矩阵",
    matrixLead:
      "按导热热阻、绝缘耐压、光学透明性及垂直承重边界匹配具体胶材与模切交付形态。",
    matrixColumns: [
      "灯具 / 散热部位",
      "核心工程需求",
      "推荐模切型号",
      "出货形态与工艺备注",
    ],
    matrixRows: [
      {
        position: "LED 灯条与铝基板/散热片",
        requirement: "低热阻导热 + ≥3 kV（典型 3–4 kV）绝缘 + 无硅挥发防灯珠起雾",
        recommendedModel: "导热双面胶带",
        productId: "thermal-tape",
        backingOrForm: "5–25 mm 精密分条卷装，或双层 PET 离型膜片装附拉耳",
      },
      {
        position: "驱动 IC 与 M.2 SSD 小型散热片",
        requirement: "0.15–0.25 mm 薄隙贴合 + 玻纤网格抗撕裂返工",
        recommendedModel: "导热双面胶带",
        productId: "thermal-tape",
        backingOrForm: "双层 PET 离型膜半断方块，预留 3–5 mm 无胶易撕拉耳",
      },
      {
        position: "LED 驱动电源板绝缘隔离片",
        requirement: "~13 kV（0.125 mm）高压隔离、吸水率 <0.6%、IEC B 级 130°C",
        recommendedModel: "麦拉片（BOPET 绝缘膜）",
        productId: "mylar-pet-film",
        backingOrForm:
          "0.125–0.25 mm 上游 FR-PET 原材（VTM-0 / V-0），圆角压痕折弯",
      },
      {
        position: "透明亚克力/PC 扩散罩与透镜框",
        requirement: "高透无气泡粘接 + 缓冲热胀冷缩应力",
        recommendedModel: "3M VHB 4905 / 4910 透明系列",
        productId: "3m-vhb-clear",
        backingOrForm: "0.5 / 1.0 mm 透明无泡孔实心丙烯酸胶带条贴或边框模切",
      },
      {
        position: "LED 指示灯与灯带窄边遮光条",
        requirement: "不透光黑色基材，阻断窄边框内部漏光串光",
        recommendedModel: "3M 9448AB",
        productId: "3m-9448a",
        backingOrForm:
          "0.15 mm 黑色遮光棉纸双面胶（边框冲型或窄卷；长期耐温上限 70°C，避开高温灯珠区）",
      },
      {
        position: "高温铝反光罩与支架粘接",
        requirement: "光面铝材长期 149°C / 短时 204°C 纯丙烯酸转移固定",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "0.058 mm 200MP 纯胶膜预贴金属片后冲型",
      },
    ],
    pitfallsHeading: "LED 导热与散热贴装 3 个常见选型误区",
    pitfalls: [
      {
        title: "迷信虚标 2.5–3.0 W/m·K 的低价过填充导热胶",
        detail:
          "过量填充陶瓷粉会让胶面干涩失粘并裹入空气（空气导热系数仅 0.026 W/m·K），实际传热更差。应以 ASTM D5470 热阻实测和润湿压合效果为准。",
      },
      {
        title: "垂直吊挂重型散热器（>50–100 g）仅靠背胶承重",
        detail:
          "导热压敏胶适合轻型灯条与小型 IC，但结温升高时持续剪切会产生蠕变滑移。超过 50–100 g 的垂直或悬吊散热件须配合卡扣或螺丝限位。",
      },
      {
        title: "密闭 LED 光学腔内误用含硅氧烷背胶或垫片",
        detail:
          "有机硅体系释放的挥发性小分子易在 PC/亚克力透镜内壁形成雾化膜，并污染触点。密闭光学腔应选用无硅丙烯酸体系导热双面胶。",
      },
    ],
    caseStudy: {
      statusBadge: "标准工程工况案例",
      marketTag: "LED 照明 · 铝基板散热",
      title: "5–25 mm 玻纤导热窄幅分切卷与双膜带拉耳散热垫片",
      summary:
        "替代手工裁剪与繁琐打螺丝工艺——无硅 0.8–1.5 W/m·K 玻纤导热窄卷配合双层 PET 易撕散热方块。",
      challenge:
        "线性 LED 灯具与电源模块产线若依赖锁螺丝、涂导热硅脂或手工剪胶，节拍慢且接触压力不均；部分低价高标导热胶在冷热循环后易干裂脱胶，影响整灯散热可靠性。",
      stackSolution:
        "选用无硅 0.8–1.5 W/m·K 玻纤增强导热双面胶（0.25 mm 耐压 ≥3 kV，典型 3–4 kV；原材可选 UL 94 V-0），既防返工拉断，又避免密闭灯罩内硅氧烷起雾。",
      convertingDelivery:
        "厂内按铝基板宽度精密分切 5–25 mm 窄幅卷装，同时用硬质刀模冲切双层 PET 离型膜散热方块并预留 3–5 mm 无胶易撕拉耳，方便一线戴手套快速贴装。",
      qcAndBoundary:
        "执行母卷批号核验、分条宽度抽检及首件拉耳对齐度确认。纯背胶垂直悬挂散热件建议控制在 50–100 g 以内，超重型材须增加卡扣或螺丝机械固定。",
      primaryProductId: "thermal-tape",
    },
    faqsHeading: "LED 导热与散热模切常见问答",
    faqs: [
      {
        question: "阳极氧化或挤出铝散热器贴导热双面胶前需要做哪些表面处理？",
        answer:
          "装配前使用 50:50 异丙醇/水擦除机加工油污与浮尘并彻底晾干，贴合时施加均匀滚压力以排出微观气泡，建议常温静置 24–72 h 让丙烯酸胶充分润湿后再进行冷热循环测试。",
      },
      {
        question: "玻纤导热双面胶能否满足 LED 电源的电气绝缘与阻燃要求？",
        answer:
          "0.25 mm 常规玻纤增强导热双面胶击穿电压 ≥3 kV（典型 3–4 kV），可选上游 UL 94 V-0 阻燃级原材。若驱动电源需要更高隔离耐压（>10 kV）或 3D 折弯爬电屏障，建议配合 0.125–0.25 mm FR-PET 麦拉片（0.125 mm 约 13 kV，原材 VTM-0/V-0）。",
      },
      {
        question: "售后返修拆解时，玻纤导热胶与无基材纯胶膜有什么区别？",
        answer:
          "无基材导热胶膜返修时极易拉断粉碎、残留难清；编织玻纤骨架可整片揭起不易撕裂，配合适度预热散热器（约 50–70°C）软化丙烯酸胶层后可更干净地剥离，再用异丙醇擦净即可重新贴装。",
      },
    ],
    ctaHeading: "发来 LED 灯条宽度或散热片图纸，申请寄样",
    ctaSubtitle:
      "说明灯条宽度、功率、铝型材表面及散热件重量，工程师协助配型并在 3–5 天内寄样。",
  },

  "nameplate-bonding-coating-masking": {
    seoTitle: "金属铭牌背胶与喷粉遮蔽圆点方案 - 闽盛科技",
    seoDescription:
      "定制 3M 467MP/468MP 金属铭牌背胶、3M 9472LE 塑壳标牌胶、200°C（峰值 220°C）绿色 PET 与 3M 8992L 烤漆遮蔽圆点及无硅美纹纸卷装，3–5 天打样。",
    shortLabel: "铭牌与涂装遮蔽",
    title: "金属铭牌背胶与高温烤漆/阳极遮蔽方案",
    lead: "面向光滑或拉丝金属铭牌，提供 200MP 转移背胶；面向咬花 PP/PE 塑壳标牌，匹配 300LSE 胶系；并供应静电喷粉与阳极氧化用的氟素膜绿色 PET / 3M 8992L 遮蔽圆点，以及无硅液态喷漆美纹纸。",
    badges: [
      "3M 467MP / 468MP（长期 149°C）",
      "3M 9472LE 300LSE 标牌胶",
      "绿色 PET 与 3M 8992L 遮蔽",
      "无硅美纹纸（80–180°C）",
    ],
    boundariesHeading: "铭牌背胶与高温涂装遮蔽的 4 个工艺边界",
    boundaries: [
      {
        label: "200MP 金属胶膜厚度",
        value: "0.058 vs 0.132 mm",
        note: "3M 467MP 适用于光滑阳极铝/不锈钢；拉丝、喷砂及压花凹凸金属面须升级至 3M 468MP（耐压 3.0 kV，长期 149°C）。",
      },
      {
        label: "咬花低表面能标牌",
        value: "300LSE 胶系",
        note: "无基材 0.132 mm 3M 9472LE 适配咬花 PP/PE 塑壳；3M 9495LE（不含底纸总厚 0.17 mm）另含约 12 μm PET 防拉伸夹芯。",
      },
      {
        label: "喷粉与阳极周期上限",
        value: "200°C（30 min）/ 204°C",
        note: "均为短期烘烤周期上限（非长期连续耐温）：绿色 PET（0.06–0.10 mm）与 3M 8992L（抗拉 99.8 N/cm）耐烤炉及酸碱槽液。",
      },
      {
        label: "无硅液态喷漆遮蔽",
        value: "80 / 120 / 180°C",
        note: "美纹纸按温区分为三档，单次烘烤约 30 min 上限，帮助降低漆面缩孔鱼眼风险，严禁浸入电镀或阳极酸碱槽。",
      },
    ],
    matrixHeading: "金属铭牌与表面处理遮蔽选型矩阵",
    matrixLead:
      "按金属/塑壳表面粗糙度、表面能特性、烘烤温区及离型膜剥离匹配具体胶系与交付形态。",
    matrixColumns: [
      "工艺与零件类型",
      "关键技术限制",
      "推荐模切型号",
      "离型底纸与交付形态",
    ],
    matrixRows: [
      {
        position: "光滑阳极氧化铝 / 不锈钢铭牌",
        requirement: "长期 149°C / 短时 204°C 200MP 粘接，冲切边缘利落少溢胶",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "0.058 mm 200MP 纯胶膜配 58# 淋膜牛皮底纸",
      },
      {
        position: "拉丝、喷砂及压花凹凸金属铭牌",
        requirement: "2.5× 标称厚度（5 mil / 0.132 mm）填平微纹理空隙，耐击穿电压达 3.0 kV",
        recommendedModel: "3M 468MP",
        productId: "3m-468mp",
        backingOrForm: "0.132 mm 200MP 纯胶膜预贴金属板后整体冲型",
      },
      {
        position: "常规面板、薄膜开关与工业标牌",
        requirement: "初粘高、润湿快，棉纸基材保持尺寸稳定",
        recommendedModel: "3M 9448A",
        productId: "3m-9448a",
        backingOrForm: "0.15 mm 双面棉纸胶带整版片装或分切卷装",
      },
      {
        position: "咬花 PP/PE 及喷粉外壳标牌",
        requirement: "300LSE 胶系润湿低表面能纹理面，减少翘边",
        recommendedModel: "3M 9472LE",
        productId: "3m-9472le",
        backingOrForm: "0.132 mm 无基材 300LSE 纯胶膜整版复合冲型",
      },
      {
        position: "五金静电喷粉与阳极氧化遮蔽圆点",
        requirement: "200°C（30 min，峰值 220°C）烘烤、抗酸碱槽液及 PCB 化金/三防漆遮蔽（含中空圆环与 <12.7 mm 背划易撕）",
        recommendedModel: "绿色 PET 高温遮蔽胶带",
        productId: "pet-green-high-temp-tape",
        backingOrForm:
          "0.08–0.10 mm 复合 50–75 μm 氟素离型膜（带折边无胶拉耳）",
      },
      {
        position: "超厚环氧粉层与 OEM 指定阳极遮蔽",
        requirement: "99.8 N/cm（249.5 N/25mm）高拉伸强度穿透厚漆层不易拉断",
        recommendedModel: "3M 8992 / 8992L",
        productId: "3m-8992",
        backingOrForm: "0.082 mm（不含底纸）原厂带底纸 8992L 精密模切件",
      },
      {
        position: "多层液态喷漆烤房遮蔽（≤180°C）",
        requirement: "无硅配方帮助减少缩孔鱼眼，单次烘烤约 ≤30 min",
        recommendedModel: "美纹纸遮蔽圆点/异形贴",
        productId: "masking-tape",
        backingOrForm: "Ø3–Ø100 mm 多排自动供料机卷装（80/120/180°C 三档）",
      },
    ],
    pitfallsHeading: "金属铭牌与涂装遮蔽 3 个常见选型误区",
    pitfalls: [
      {
        title: "在未处理 PP/PE 或喷粉外壳上直接贴 200MP（467MP/468MP）",
        detail:
          "3M 467MP/468MP 针对光面金属与高表面能材料设计，在未处理 PP/PE 及粗面喷粉层上容易翘边脱胶。应改选 0.132 mm 3M 9472LE 或带 PET 夹芯的 3M 9495LE。",
      },
      {
        title: "有机硅绿胶错用普通硅油底纸，或把美纹纸浸入酸碱镀槽",
        detail:
          "绿色 PET 与 3M 8992 均属有机硅胶系，必须模切在氟素离型膜上，否则会与普通硅油底纸锁死无法剥离。纸基美纹纸严禁浸泡电镀或阳极酸碱槽。",
      },
      {
        title: "喷粉彻底凉透才强撕，或在 >150°C 高温下直接撕除",
        detail:
          "绿色 PET 粉末烤漆建议出炉冷却至 50–80°C 余温期撕除，漆边更利落；彻底凉透的厚环氧层易崩边，超过 150°C 热撕则易留残胶。",
      },
    ],
    caseStudy: {
      statusBadge: "标准工程工况案例",
      marketTag: "金属涂装 · 喷粉与铭牌 OEM",
      title: "200°C 喷粉绿色 PET 氟素膜遮蔽圆点与预复胶金属铭牌整版",
      summary:
        "替代手工剪胶、美纹纸过炉炭化与底膜锁死问题——氟素离型膜绿色 PET 圆点配无胶拉耳，同步交付 200MP 预贴铭牌板材。",
      challenge:
        "五金喷粉与 OEM 机箱工厂手工剪胶带耗工费时，普通美纹纸进 200°C 烤炉易炭化留胶；全线用原厂预切 3M 8992L 成本偏高，而部分小厂误将有机硅绿色 PET 复在普通硅油底膜上，导致锁死无法剥离。",
      stackSolution:
        "常规喷粉与阳极遮蔽选用 0.08/0.10 mm 工业绿色 PET 高温胶带（遇超厚固化环氧粉层或 OEM 指定时升级 3M 8992L，抗拉 99.8 N/cm）；配套金属铭牌板材预先复贴 3M 467MP/468MP（低表面能纹理塑壳改配 3M 9472LE）。",
      convertingDelivery:
        "无底纸自卷有机硅遮蔽胶带（工业绿 PET 或 8992）复合 50–75 μm 氟素离型膜防锁死（3M 8992L 原厂自带 3.0 mil PET 离型膜），模切为多排卷装并做折边无胶拉耳便于戴手套撕取；金属铭牌板材平贴复胶后再做外形冲切。",
      qcAndBoundary:
        "开冲前逐卷核验氟素离型膜剥离力，防止批次锁死；工件出炉降至 50–80°C 时温撕。BOPET 遮蔽仅适用于短期 200°C（30 min，峰值 220°C）烘烤周期，严禁浸入 260°C 波峰焊锡槽。",
      primaryProductId: "pet-green-high-temp-tape",
    },
    faqsHeading: "金属铭牌与涂装遮蔽常见问答",
    faqs: [
      {
        question: "常规五金喷粉与阳极遮蔽，选工业绿色 PET 还是 3M 8992L？",
        answer:
          "无终端品牌强制要求或超厚环氧粉层拉断工况时，0.08–0.10 mm 工业绿色 PET 即可满足大多数烤漆与酸碱槽液需求，单件成本明显低于 3M 8992L。",
      },
      {
        question: "铭牌背胶怎么在 3M 467MP、468MP、9472LE 与 9495LE 间选？",
        answer:
          "光滑金属选 467MP（0.058 mm），拉丝凹凸金属选 468MP（0.132 mm），咬花 PP/PE 或喷粉壳选无基材 9472LE（0.132 mm 300LSE），需 PET 防拉伸支撑时选总厚 0.17 mm 的 9495LE。",
      },
      {
        question: "能否提供整版预复胶铭牌板材及带无胶拉耳的遮蔽圆点卷？",
        answer:
          "可以。我们支持 200MP/300LSE 胶系平贴铭牌整板后冲型，并在多排遮蔽圆点卷装上做折边无胶易撕拉耳，方便产线戴手套快速作业。",
      },
    ],
    ctaHeading: "发来铭牌图纸、材质或遮蔽孔径，申请寄样",
    ctaSubtitle:
      "说明贴合金属/塑壳表面状态或烤炉温区，工程师协助配型并在 3–5 天内寄样。",
  },
};
