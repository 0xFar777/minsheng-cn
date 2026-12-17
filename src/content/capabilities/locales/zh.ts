import type { CapabilitiesPageContent } from "@/types/site-pages";

export const CAPABILITIES_ZH: CapabilitiesPageContent = {
  eyebrow: "模切工艺与源头制造实力",
  heading: "厂内闭环模切、复胶贴合、分条与品检交付",
  lead: "深圳市闽盛科技有限公司深耕深圳宝安电子供应链 15 年，厂内配备 10 台精密设备、5 条自动化产线，日产能达 80 万件。从原厂大卷直采到复胶、分切、模切冲型与质检装箱全程自主闭环，无中间贸易与外发周转。",
  badges: [
    "15 年深圳宝安源头厂",
    "10 台设备 · 5 条自动化产线",
    "日产 80 万件",
    "3–5 天免费打样",
  ],
  processesLabel: "01 / 产线实况",
  processesHeading: "深圳工厂产线实况",
  processesLead:
    "车间日常开机运行实拍，直观呈现自动化模切设备、产线作业与现场生产节拍。",
  videoPendingLabel: "产线实况视频待上传",
  processes: [
    { id: "line-01", title: "产线实况 01" },
    { id: "line-02", title: "产线实况 02" },
    { id: "line-03", title: "产线实况 03" },
    { id: "line-04", title: "产线实况 04" },
  ],
  deliveryLabel: "02 / 交付形态与产线适配",
  deliveryHeading: "根据您的产线节拍选择最省工时的出货形态",
  deliveryLead:
    "手工贴合、半自动剥离机或 SMT 自动贴装对排废方向、间距和底纸强度要求不同，打样阶段即可按您的作业方式一体定型。",
  deliveryColumns: ["交付形态", "典型适用场景", "工艺与包装细节", "常规参考交期"],
  deliveryRows: [
    {
      format: "卷装半断排废",
      bestFor: "半自动剥料机、SMT 自动贴装供料器、连续流水线作业",
      details: "连续离型底纸留存模切件并排空废边，按统一间距卷装出货",
      leadTime: "打样 3–5 天 · 常规大货 ≤7 天",
    },
    {
      format: "整版片装（带拉耳/背切）",
      bestFor: "消费电子手工贴装、保护膜洁净撕除、防呆配料包",
      details: "整版多排排版，可加做模切易撕小手柄或底纸背划易撕线",
      leadTime: "打样 3–5 天 · 常规大货 ≤7 天",
    },
    {
      format: "全断独立散片",
      bestFor: "厚型 EVA/PE/PU/EPDM 泡棉垫、硅胶脚垫、3D 折弯麦拉绝缘件",
      details: "单片完整冲断，支持无胶裸片及单/双面原厂背胶冲型",
      leadTime: "打样 3–5 天 · 常规大货 ≤7 天",
    },
    {
      format: "定制窄幅分条卷料",
      bestFor: "窄边框粘接、电芯/线圈包扎、喷粉边缘遮蔽",
      details: "直接由原厂母卷精密分切，交付均匀端面窄卷",
      leadTime: "打样 3–5 天 · 常规大货 ≤7 天",
    },
  ],
  workflowLabel: "03 / 厂内制造闭环流程",
  workflowHeading: "从图纸核胶到合格装箱出货的标准 6 步",
  workflowSteps: [
    {
      step: "01 · 图纸与工况审核",
      detail: "核对 CAD/DXF/PDF 轮廓尺寸、贴合基材表面能与长期/峰值耐温边界。",
    },
    {
      step: "02 · 原厂母卷领料",
      detail: "由厂内仓储直接按规格调拨 3M、tesa、DIC、皇冠等原装母料与基材。",
    },
    {
      step: "03 · 复胶贴合与分切",
      detail: "多轴复合贴合（硅胶基材经专用处理剂预处理）并按幅宽分条收卷。",
    },
    {
      step: "04 · 自动化模切冲型",
      detail: "10 台精密模切设备及 5 条自动化产线按半断、全断或压痕工艺加工。",
    },
    {
      step: "05 · 排废与 3–5 天打样",
      detail: "清理废边并验证边缘溢胶与剥离手感，3–5 天内免费发出实物样片供试贴。",
    },
    {
      step: "06 · 点数包装与交付",
      detail: "逐批点数热缩塑封贴标，常规大货 7 天内按 EXW / FOB / 东南亚 DDP 交付。",
    },
  ],
  galleryLabel: "04 / 制造现场实拍",
  galleryHeading: "16 张深圳工厂实景：车间、产线、品检与母卷仓库",
  galleryLead: "真实拍摄于深圳市闽盛科技有限公司厂区，点击任意照片可放大全屏查看细节。",
  faqsLabel: "05 / 工艺与采购常见问答",
  faqsHeading: "来图打样、复合背胶与交付条件说明",
  faqs: [
    {
      question: "模切定制需要提供什么格式的文件？没有 CAD 图纸怎么办？",
      answer:
        "支持 CAD（DWG/DXF）或 PDF 工程图纸；若暂无图纸，也可以直接寄送旧件实物样板，或告知长宽厚尺寸与孔位要求，由我们协助梳理后打样确认。",
    },
    {
      question: "复胶、分切和模切是否全部在自己厂里完成，会不会外发？",
      answer:
        "全部在深圳宝安自有车间完成。从母卷采购入库、多轴复胶贴合、分条、精密模切到排废点数与包装出货均为厂内闭环，没有外发周转与贸易加价。",
    },
    {
      question: "泡棉或硅胶垫片可以带你们指定的 3M / tesa 背胶一起冲型吗？",
      answer:
        "可以。EVA、PE（IXPE/XPE）、PU、EPDM 泡棉、青稞纸与麦拉片均可按需复单/双面指定型号背胶；硅胶垫片需配合硅胶专用处理剂预处理复胶或直接定制硅胶 AB 胶。",
    },
    {
      question: "打样和大货交期多久？打样费用怎么算？",
      answer:
        "常规打样 3–5 天、标准大货 7 天内交货。样品本身免费，国际运费由买方承担（可通过贵司 DHL/FedEx/UPS 到付或预付）；90 天内正式下达大货订单，样品运费可全额抵扣货款。",
    },
  ],
  ctaLabel: "图纸与工艺评估",
  ctaHeading: "发来图纸、目标基材或旧样，工程师免费配胶打样",
  ctaSubtitle:
    "请告知材料要求、尺寸厚度、工作温度及期待交付形态（卷装/片装/散片），快速出具工厂直供报价。",
  ctaPrimary: "进入联系与免费打样页",
  ctaSecondary: "浏览全部产品目录",
};
