import type { ApplicationDetail } from "@/types/application";

export type ApplicationLocaleBundle = Record<string, ApplicationDetail>;

export const APPLICATIONS_LOCALE_ZH: ApplicationLocaleBundle = {
  "battery-pack-insulation": {
    seoTitle: "锂电池模组与电源绝缘模切方案 - 闽盛科技",
    seoDescription:
      "提供青稞纸电芯垫片、13kV麦拉绝缘片、琥珀PET高温胶带、EVA/PE泡棉缓冲垫及PP支架300LSE背胶方案，支持卷装自动贴片与免费打样。",
    shortLabel: "电池与电源",
    title: "锂电池 Pack 与开关电源绝缘隔离模切方案",
    lead: "围绕 18650/21700 圆柱电芯、软包/方壳模组及开关电源，自主模切耐电焊飞溅青稞纸面垫、13 kV 3D 折弯麦拉绝缘片、PP 塑胶支架专用 300LSE 背胶及电芯缓冲隔垫。",
    badges: [
      "青稞纸 4–6 kV · 麦拉 ~13 kV",
      "可选 UL 94 V-0 / VTM-0 阻燃",
      "PP 支架专用 300LSE 背胶",
      "18650/21700 卷装自动贴片",
    ],
    boundariesHeading: "电池与电源绝缘选型的 4 个核心工况边界",
    boundaries: [
      {
        label: "击穿耐压边界",
        value: "4–6 kV / ~13 kV",
        note: "0.25 mm 青稞纸干态击穿 4–6 kV；0.125 mm 麦拉（BOPET）击穿约 13 kV。",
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
        note: "PP 塑胶电芯支架表面能低，须配 3M 9495LE（耐压 7.1 kV）或皇冠 DS613。",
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
        backingOrForm: "0.20–0.25 mm 单面背胶，≥80 g 格拉辛底纸卷装自动供料",
      },
      {
        position: "青稞纸 / 绝缘片贴 PP 塑胶支架",
        requirement: "防止在低表面能 PP/PE 支架上弹脱翘边，兼顾 7.1 kV 耐压",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm: "0.17 mm PET 基材（300LSE 胶系）整版复合模切",
      },
      {
        position: "开关电源 / 适配器 3D 隔离罩",
        requirement: "~13 kV 高压绝缘、吸水率 <0.6%、B 级 130°C 耐温",
        recommendedModel: "麦拉片（BOPET 绝缘膜）",
        productId: "mylar-pet-film",
        backingOrForm:
          "0.125–0.25 mm 阻燃 FR-PET（VTM-0 / V-0），圆角压痕 3D 折弯",
      },
      {
        position: "电芯捆扎固定与线圈层间绝缘",
        requirement: "≤200°C 烘烤洁净撕除、≥4.5–8.0 kV 绝缘耐压、性价比高",
        recommendedModel: "琥珀色 PET 高温胶带",
        productId: "pet-amber-high-temp-tape",
        backingOrForm: "0.05–0.08 mm 氟素 PET 离型膜模切圆点/条贴或分条卷",
      },
      {
        position: "电芯侧向缓冲与防震隔垫",
        requirement: "闭孔防震压缩回弹，可选 UL 94 V-0 阻燃等级",
        recommendedModel: "EVA 泡棉 / PE 泡棉",
        productId: "eva-foam",
        backingOrForm:
          "全断散片（EVA 配 3M 9448A；闭孔 PE 泡棉配低表面能专用 3M 9495LE）",
      },
      {
        position: "金属散热板 / 电源外壳高温固定",
        requirement: "长期 149°C（短时 204°C）纯丙烯酸稳固粘接，耐压 2,200 V",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "0.06 mm 200MP 纯胶膜复合麦拉或金属标识板冲型",
      },
    ],
    pitfallsHeading: "电池与电源绝缘选型常见 3 个避坑点",
    pitfalls: [
      {
        title: "青稞纸好贴，但另一面贴在 PP 支架上会翘边",
        detail:
          "青稞纸表面能高（>45 mN/m）几乎能配所有薄胶，但 PP 电池支架属低表面能难粘材质，若仍用普通棉纸胶极易脱胶。贴 PP/PE 支架务必指定 3M 9495LE 或 120°C 皇冠 DS613。",
      },
      {
        title: "忽略青稞纸温湿度储存与耐水红线",
        detail:
          "青稞纸环境湿度 >70% RH 易吸湿翘曲且电阻率大幅下降，<25% RH 折弯易脆裂，应密封保存在 40–60% RH。高湿闷热或 >10 kV 工况请直接升级为麦拉片（BOPET）。",
      },
      {
        title: "把 200°C 琥珀 PET 胶带当成 260°C 聚酰亚胺（PI）使用",
        detail:
          "琥珀色 PET 高温胶带成本比 PI 低 65–75%，非常适合电芯固定与 ≤200°C 烘烤线圈绝缘，但 BOPET 基材在 250–260°C 会熔融缩边，严禁直接进 260°C 波峰焊或回流焊炉。",
      },
    ],
    faqsHeading: "电池与电源绝缘模切常见问答",
    faqs: [
      {
        question: "18650 / 21700 电芯青稞纸面垫能做卷装适配自动贴垫机吗？",
        answer:
          "可以。我们用耐磨钢刀模或五金连续模加工，搭配 ≥80 g 不断裂格拉辛底纸或 PET 离型膜按指定步距排废收卷，直接适配客户产线自动贴青稞纸机。",
      },
      {
        question: "是否可以提供符合 UL 94 V-0 或 VTM-0 的阻燃绝缘片？",
        answer:
          "可以。厂内常备可选 UL 94 V-0 青稞纸（≥0.20 mm）、无卤阻燃 FR-PET 麦拉（0.05–0.20 mm 达 VTM-0 / ≥0.25 mm 达 V-0）以及阻燃 EVA/PE 泡棉。",
      },
      {
        question: "L 型或 U 型 3D 折弯麦拉绝缘片如何保证折痕处耐压不击穿？",
        answer:
          "厚度 0.188–0.35 mm 的麦拉片严禁用锋利刀线划伤表层，我们采用 0.7–1.0 mm 圆角压痕线（R 刀）成型，避免表面微小划痕，保持 90°–180° 折弯处绝缘完整不断裂。",
      },
    ],
    ctaHeading: "发来电芯或电源绝缘图纸，3–5 天免费出样",
    ctaSubtitle:
      "请告知击穿电压要求、电芯规格、贴合支架材质（PP/金属）与自动机步距，快速匹配胶材并寄样实测。",
  },

  "electronics-cushioning-fpc": {
    seoTitle: "消费电子缓冲泡棉、硅胶垫与FPC回流焊模切 - 闽盛科技",
    seoDescription:
      "定制精密EVA/PU泡棉垫、防滑硅胶脚垫（专用处理剂/硅胶AB胶）、tesa 8853/8854 260°C回流焊FPC胶带及PET保护膜。免费打样。",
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
        note: "tesa 8853（50 μm）与 8854（100 μm）配耐高温格拉辛底纸，在额定 260°C 短期回流焊窗口内洁净剥离不易残胶。",
      },
      {
        label: "超薄紧凑间隙",
        value: "48–50 μm",
        note: "tesa 4972（48 μm 超薄透明 PET）与 tesa 8853 适合微隙 LCD 反射膜与补强片。",
      },
      {
        label: "硫化硅胶表面能",
        value: "20–24 mN/m",
        note: "普通丙烯酸胶直贴未处理硅胶难以有效粘接、容易脱落，必须经硅胶专用处理剂预处理或用硅胶 AB 胶。",
      },
      {
        label: "保护膜精密粘力",
        value: "1–150 g/25mm",
        note: "硅胶/丙烯酸/PU 三大胶系 4 档粘力梯度，覆盖防指纹 AF 玻璃到金属外观件制程防护。",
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
        requirement: "过 260°C 回流焊，50 μm 超薄微孔模切低溢胶",
        recommendedModel: "tesa 8853",
        productId: "tesa-8853",
        backingOrForm: "50 μm 无纺布基材 + PV41 耐高温白色格拉辛底纸",
      },
      {
        position: "高剥离力回流焊 / 细孔泡棉贴合",
        requirement: "260°C 回流焊耐受且需 9.4–10.0 N/cm 更高粘接强度",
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
        requirement: "高摩擦防滑、持久不变形且背胶长期不脱落",
        recommendedModel: "硅胶脚垫 / 垫片",
        productId: "silicone-pad",
        backingOrForm:
          "硅胶处理剂预处理复 3M 9448A / 9495LE / 468MP，或用硅胶 AB 胶",
      },
      {
        position: "LCD 背光反射片与窄边框固定",
        requirement: "48 μm 超薄 PET 抗拉伸不变形，9.6 N/cm 高剥离与 UL 969",
        recommendedModel: "tesa 4972",
        productId: "tesa-4972",
        backingOrForm: "0.048 mm 透明 PET 双面胶整版片装或卷装半断",
      },
      {
        position: "盖板玻璃、屏体与外观件保护膜",
        requirement: "85°C/85%RH 测试下防重影低残胶，可选双面抗静电 <500 V",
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
        title: "用 3M Primer 94 或 K520 当作硅胶背胶底涂",
        detail:
          "Primer 94 与 K520 是针对塑胶和 EPDM 橡胶的底涂，涂在硫化硅胶上无法形成有效结合，仍会成片脱落。硅胶必须使用硅胶专用处理剂预处理，或直接定制真硅胶胶系的硅胶 AB 胶。",
      },
      {
        title: "把 48 μm tesa 4972 贴在粗糙泡棉上或送进 260°C 回流焊",
        detail:
          "tesa 4972 总厚仅 48 μm，单面胶层很薄，无法填平开孔海绵或粗面泡棉，且短时耐温上限为 200°C。过 260°C 回流焊请用 tesa 8853/8854，泡棉贴合请换 3M 9448A 或 tesa 4965。",
      },
      {
        title: "AF 防指纹玻璃用高粘硅胶膜，或终端出货错用 2 层保护膜",
        detail:
          "带防指纹镀膜的盖板玻璃建议用低粘 PU 保护膜防重影；仅车间周转用 2 层膜即可，若要随成品屏幕带给消费者撕膜，则应选带表层防护的 3 层结构并配 1/2 步骤撕膜标签。",
      },
    ],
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
      "告诉我们间隙厚度、是否经过 260°C 回流焊及塑料/玻璃镀膜类型，工程师免费协助选胶并在 3–5 天内寄样。",
  },

  "automotive-outdoor-sealing": {
    seoTitle: "汽车内饰与户外机柜防水密封模切方案 - 闽盛科技",
    seoDescription:
      "定制耐候耐臭氧EPDM泡棉、IXPE/XPE闭孔PE泡棉、低VOC tesa 4965、PP/PE强粘3M 9495LE及3M VHB黑灰结构泡棉胶。免费打样。",
    shortLabel: "汽车与户外",
    title: "汽车内饰、车载结构固定与户外防水耐候密封方案",
    lead: "针对户外通信机柜、充电桩、车载密封及高低表面能异种材质粘接，提供耐 UV 臭氧的闭孔 EPDM / IXPE 泡棉垫片、低 VOC 认证的 tesa 4965、专为 PP/PE 设计的 3M 9495LE 及 3M VHB 结构胶系列。",
    badges: [
      "EPDM 耐候臭氧 / IXPE 闭孔防水",
      "tesa 4965 VDA 278 低 VOC",
      "3M 9495LE 强粘 PP/PE/EPDM",
      "3M VHB 黑 / 灰 / 透明结构胶",
    ],
    boundariesHeading: "户外防水与车载工况的 4 大材料边界",
    boundaries: [
      {
        label: "户外耐 UV 与臭氧",
        value: "-40 至 +120°C",
        note: "真 EPDM 闭孔发泡长期耐日晒、臭氧与雨水达 120°C（短时耐温 130–150°C）不粉化。",
      },
      {
        label: "车载低 VOC 与阻燃",
        value: "VDA 278 / EN 45545-2",
        note: "tesa 4965 具备 VDA 278 低散发与轨道 EN 45545-2 认证，兼具良好耐增塑剂性能。",
      },
      {
        label: "LSE 塑胶高剥离力",
        value: "PP 面 13.7 N/cm",
        note: "3M 9495LE（300LSE 胶系）在未处理 PP、PE 与粉末喷涂上具备高剥离力（低油 EPDM 适用；常规含油 EPDM 优选 tesa 4965）。",
      },
      {
        label: "异种材料结构抗震",
        value: "全闭孔丙烯酸 VHB",
        note: "3M VHB 黑色与灰色系兼顾高韧性抗冲击与热胀冷缩形变缓冲，替代铆钉与打胶。",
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
        requirement: "VDA 278 低 VOC、耐增塑剂与短时 200°C 工艺耐受",
        recommendedModel: "tesa 4965",
        productId: "tesa-4965",
        backingOrForm: "205 μm 红膜 PV0 便于撕膜，圆刀精细件可选纸底 PV1/PV4",
      },
      {
        position: "未处理 PP/PE 塑壳、保险杠配件与喷粉面",
        requirement: "高粘 300LSE 胶系在 PP 面达 13.7 N/cm，长期耐温 93°C",
        recommendedModel: "3M 9495LE",
        productId: "3m-9495le",
        backingOrForm: "0.17 mm PET 基材防拉伸，可直切窄卷或背胶模切",
      },
      {
        position: "喷粉金属框架、烤漆饰板与支架固定",
        requirement: "高服帖 5952 系列黑色泡棉胶专治磨砂喷粉面与烤漆塑料",
        recommendedModel: "3M VHB 黑色系",
        productId: "3m-vhb-black",
        backingOrForm:
          "5952 系列闭孔丙烯酸泡棉（短时 149°C / 长期 93°C），可配易撕拉耳",
      },
      {
        position: "软质 PVC 密封、轨道交通与金属加强筋",
        requirement: "4941 系列抗增塑剂迁移，通过 EN 45545 轨道防火认证",
        recommendedModel: "3M VHB 灰色系",
        productId: "3m-vhb-gray",
        backingOrForm: "4941 系列灰色 VHB 冲型条贴或垫圈",
      },
      {
        position: "卫浴/家具防潮镜面、轻载饰条（≤70–80°C）",
        requirement:
          "闭孔聚乙烯泡棉载体，适配防潮镜面与轻载微弧面装饰条（非结构重载）",
        recommendedModel: "tesa 4952 / 3M 1600T",
        productId: "tesa-4952",
        backingOrForm:
          "闭孔 PE 泡棉双面胶按图形定尺冲型（tesa 4952 具 LGA 镜面认证）",
      },
    ],
    pitfallsHeading: "户外与汽车密封粘接 3 大常见踩坑",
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
          "常规 200MP 纯丙烯酸或普通胶系在表面能极低的 PP 上极易撬起。薄粘请选用 3M 9495LE，存在装配间隙或需抗震结构粘接请上 3M VHB 系列。",
      },
    ],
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
        question: "定制 3M VHB 结构胶贴片和大型密封垫片的打样与交期多久？",
        answer:
          "常规规格 3–5 天内免费完成打样寄出，标准批量订单在深圳宝安工厂 7 天内交货。",
      },
    ],
    ctaHeading: "发来户外密封框图或材质信息，免费匹配试样",
    ctaSubtitle:
      "提供工作温度、户外/车内环境与塑料/喷粉底材说明，快速匹配 EPDM、VHB 或 LSE 胶带样片。",
  },

  "led-thermal-nameplate-masking": {
    seoTitle: "LED导热胶、铭牌背胶与高温喷涂遮蔽模切 - 闽盛科技",
    seoDescription:
      "定制0.8–1.5 W/m·K玻纤导热双面胶、3M 467MP/468MP铭牌胶、3M 8992与绿PET烤漆阳极遮蔽圆点、无硅美纹纸。3–5天免费打样。",
    shortLabel: "LED 与涂装遮蔽",
    title: "LED 导热贴装、金属铭牌背胶与高温喷涂遮蔽方案",
    lead: "聚焦 LED 灯条/铝散热器导热固定、金属与塑料铭牌标牌冲型背胶，以及粉末喷涂、阳极氧化与无硅液体喷漆遮蔽，提供从 5 mm 精密分条卷到易撕小拉耳圆点的完整工厂交付。",
    badges: [
      "0.8–1.5 W/m·K 玻纤导热",
      "3M 467MP / 468MP（149°C）",
      "绿 PET 与 3M 8992 阳极遮蔽",
      "无硅配方美纹纸圆点",
    ],
    boundariesHeading: "导热固定、铭牌与涂装遮蔽的 4 个工艺边界",
    boundaries: [
      {
        label: "玻纤导热边界",
        value: "0.8–1.5 W/m·K",
        note: "玻纤网格防撕裂返工，0.25 mm 耐压 ≥3–5 kV，可选 UL 94 V-0 且无硅氧烷防LED起雾。",
      },
      {
        label: "200MP 厚度分界",
        value: "0.06 vs 0.13 mm",
        note: "3M 467MP 适合光滑阳极铝铭牌；拉丝、压花或粗糙金属面须升级至 3M 468MP。",
      },
      {
        label: "烤漆与酸碱槽耐受",
        value: "200–220°C / 204°C",
        note: "绿 PET（0.06–0.10 mm）与 3M 8992L 耐粉末烤炉及酸碱阳极槽液，额定温区内洁净剥离不易残胶。",
      },
      {
        label: "喷漆无硅防缩孔",
        value: "无硅配方胶系",
        note: "美纹纸按 80/120/180°C 分级，皱纹纸背锁多层湿漆不飞屑且降低漆面缩孔风险。",
      },
    ],
    matrixHeading: "LED 导热、铭牌与高温遮蔽选型矩阵",
    matrixLead:
      "按导热绝缘需求、金属表面粗糙度、烘烤温区及酸碱化学槽浸泡情况快速选型。",
    matrixColumns: [
      "应用工位与工艺",
      "关键技术限制",
      "推荐模切型号",
      "出货形态与工艺备注",
    ],
    matrixRows: [
      {
        position: "LED 灯条与铝基板/散热片粘接",
        requirement: "导热传热 + ≥3–5 kV 电气绝缘 + 无硅挥发防灯珠起雾",
        recommendedModel: "导热双面胶带",
        productId: "thermal-tape",
        backingOrForm: "5–25 mm LED 窄条分切卷，或双面 PET 离型膜片装带拉耳",
      },
      {
        position: "光滑阳极氧化铝 / 不锈钢铭牌",
        requirement: "长期 149°C / 短时 204°C 耐温，冲型边缘干净不溢胶",
        recommendedModel: "3M 467MP",
        productId: "3m-467mp",
        backingOrForm: "0.06 mm 200MP 纯胶膜配 58# 牛皮纸底整版复合冲型",
      },
      {
        position: "拉丝、喷砂及压花凹凸金属铭牌",
        requirement: "加厚一倍胶层填平微纹理空隙，耐压升至 4,500 V",
        recommendedModel: "3M 468MP",
        productId: "3m-468mp",
        backingOrForm: "0.13 mm 200MP 纯胶膜预贴金属板后冲切成型",
      },
      {
        position: "常规面板、薄膜开关与高性价比标牌",
        requirement: "初粘高、润湿快且无纺布棉纸支撑防变形",
        recommendedModel: "3M 9448A",
        productId: "3m-9448a",
        backingOrForm: "0.15 mm 棉纸双面胶按图形整版或卷装排废",
      },
      {
        position: "五金粉体烤漆、电镀及阳极氧化遮蔽",
        requirement: "200–220°C 高温烘烤 + 抗酸碱槽液 + 亮绿防漏撕识别",
        recommendedModel: "绿色 PET 高温遮蔽胶带",
        productId: "pet-green-high-temp-tape",
        backingOrForm:
          "0.08–0.10 mm 氟素 PET 膜圆点（带折边无胶拉耳，便于快速揭撕）",
      },
      {
        position: "超厚环氧粉末喷涂 / OEM 规范阳极氧化",
        requirement: "99.8 N/cm（249.5 N/25mm）超高拉伸强度拉断厚漆层不断裂",
        recommendedModel: "3M 8992 / 8992L",
        productId: "3m-8992",
        backingOrForm: "0.082 mm 原厂带底纸 8992L 精密模切异形遮蔽片",
      },
      {
        position: "多层湿漆喷涂烤房遮蔽（≤180°C）",
        requirement: "无硅配方防缩孔鱼眼，曲面服帖锁漆不掉粉",
        recommendedModel: "美纹纸遮蔽圆点/异形贴",
        productId: "masking-tape",
        backingOrForm: "Ø3–Ø100 mm 多排自动供料机卷装（分 80/120/180°C 三档）",
      },
      {
        position: "凹凸纹路 PP/PE 塑料外壳标牌",
        requirement: "0.132 mm 300LSE 低表面能厚胶膜克服塑壳纹路",
        recommendedModel: "3M 9472LE",
        productId: "3m-9472le",
        backingOrForm: "0.132 mm 无基材 300LSE 纯胶膜整版复合冲型",
      },
    ],
    pitfallsHeading: "导热、铭牌与喷涂遮蔽 3 个常见误区",
    pitfalls: [
      {
        title: "迷信虚标 2.5–3.0 W/m·K 低价导热胶，或垂直吊重不用机械卡扣",
        detail:
          "过量填充陶瓷粉会使胶面干涩失粘、裹入微小空气（空气导热仅 0.026 W/m·K），实际散热更差。请以 ASTM D5470 热阻实测为准，超过 50–100 g 的垂直重型散热器务必加装卡扣或螺丝。",
      },
      {
        title: "硅胶高温绿胶带错用普通硅油底纸，或把美纹纸泡进电镀酸碱槽",
        detail:
          "绿 PET 与 3M 8992 均属硅酮压敏胶，必须模切在氟素离型膜上，否则数天内便会与普通底纸永久粘死；而纸基美纹纸只能做 ≤180°C 非浸泡喷漆，严禁泡酸碱电镀槽或 260°C 波峰焊。",
      },
      {
        title: "喷粉冷却透了才强撕，或超高温带热强撕导致边缘锯齿与残胶",
        detail:
          "绿色 PET 粉末烤漆建议在出炉后 50–80°C 余温期撕除，此时涂层尚有微量韧性、刀线最利落；超过 150°C 热撕易残胶，彻底凉透的厚环氧粉则易撕出崩边。",
      },
    ],
    faqsHeading: "LED 导热、铭牌与遮蔽模切常见问答",
    faqs: [
      {
        question:
          "一般五金粉体烤漆与阳极遮蔽，用工业绿 PET 还是必须上 3M 8992？",
        answer:
          "若无终端客户指定 3M 品牌或超厚环氧粉层拉断要求，我们的 0.08 / 0.10 mm 工业绿 PET 高温胶带即可覆盖多数常规烤漆与酸碱镀槽工况，单件耗材成本显著低于 3M 8992。",
      },
      {
        question: "LED 导热双面胶可以按灯条宽度分切，或加做易撕拉耳片装吗？",
        answer:
          "可以。厂内自主分条 5–25 mm 窄幅 LED 灯条卷装，并可采用硬质蚀刻模冲切双层 PET 离型膜片装，预留 3–5 mm 易撕拉耳。",
      },
      {
        question:
          "贴在磨砂 PP 塑料或喷粉机箱上的铭牌应该选 3M 467MP 还是 468MP？",
        answer:
          "467MP/468MP 均属高能金属专用的 200MP 胶系，贴在 PP/PE 低表面能塑壳或喷粉面上应改选 0.132 mm 300LSE 胶系的 3M 9472LE 或 3M 9495LE。",
      },
    ],
    ctaHeading: "发来灯条规格、铭牌图纸或遮蔽孔径，免费寄样",
    ctaSubtitle:
      "说明导热/耐温需求、涂装烘烤温区及贴合表面状态，工程师免费配型并在 3–5 天内寄出实物试样。",
  },
};
