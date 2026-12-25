import type { Locale } from "@/i18n/config";

export type DeliverySummaryMetric = {
  icon: "clock" | "truck" | "file";
  label: string;
  value: string;
  note: string;
};

type DeliveryMatrixRow = {
  code: string;
  tabLabel: string;
  format: string;
  modeTag: string;
  bestFor: string;
  orderSpecs: readonly string[];
  details: string;
};

export type DeliveryMatrixContent = {
  caption: string;
  tabListAria: string;
  summaryMetrics: readonly [
    DeliverySummaryMetric,
    DeliverySummaryMetric,
    DeliverySummaryMetric,
  ];
  columns: readonly [string, string, string, string];
  rows: readonly DeliveryMatrixRow[];
  footerNote: string;
  ctaDeliveryGuide: string;
  ctaRfq: string;
};

export const deliveryMatrixByLocale: Record<Locale, DeliveryMatrixContent> = {
  zh: {
    caption:
      "四种模切交付形态对照表：适用产线方式、发图下单需确认参数与工艺底纸细节。",
    tabListAria: "选择模切出货形态",
    summaryMetrics: [
      {
        icon: "clock",
        label: "打样周期",
        value: "3–5 天",
        note: "常备料样免费试贴 · 定制按图核价",
      },
      {
        icon: "truck",
        label: "常规大货",
        value: "7 天内交货",
        note: "珠三角送货 · 全国快递物流直达",
      },
      {
        icon: "file",
        label: "票据与资料",
        value: "增值税专/普票 · TDS / RoHS",
        note: "按具体材料型号提供上游 SGS / RoHS",
      },
    ],
    columns: [
      "出货形态",
      "适合哪种产线 / 场景",
      "发图 / 下单需确认参数",
      "工艺与底纸处理细节",
    ],
    rows: [
      {
        code: "01",
        tabLabel: "卷装半断",
        format: "卷装半断排废",
        modeTag: "自动供料 · 剥料机",
        bestFor: "半自动剥料机、SMT 自动贴装供料器，以及高速连续自动贴合产线。",
        orderSpecs: [
          "出标方向",
          "中心距（Pitch）",
          "管芯内径（常规 3″）",
          "每卷片数 / 最大外径",
        ],
        details:
          "连续离型底纸保留模切件并排空废边，按统一间距卷装，适配供料器与连续出标。",
      },
      {
        code: "02",
        tabLabel: "带拉手片装",
        format: "带拉手整版片装",
        modeTag: "人工手贴 · 易撕",
        bestFor:
          "消费电子工位手工贴合、保护膜洁净撕除，以及按套配料的维修/装配包。",
        orderSpecs: [
          "单版排布（几×几）",
          "拉耳位置与长度",
          "底纸是否背划易撕线",
        ],
        details:
          "整版多排排版，可加做模切延长拉耳或底纸背划易撕线，作业员撕取迅速且不触碰胶面。",
      },
      {
        code: "03",
        tabLabel: "全断散片",
        format: "全断独立散片",
        modeTag: "厚垫片 · 3D 折弯",
        bestFor:
          "厚型泡棉缓冲密封垫、防滑硅胶脚垫，以及需压痕折弯成型的绝缘遮挡件。",
        orderSpecs: [
          "裸材或单/双面背胶",
          "是否留易撕离型纸",
          "按袋点数 / 分层防粘包装",
        ],
        details:
          "单片完整冲断交付，可选无胶裸材或单/双面复贴 3M / tesa 背胶（硅胶经专用处理剂预处理）。",
      },
      {
        code: "04",
        tabLabel: "窄幅分条卷",
        format: "定制窄幅分条卷",
        modeTag: "连续窄幅贴合",
        bestFor: "窄边框粘接、线束/线圈包扎、高温喷粉边缘遮蔽及连续长条粘贴。",
        orderSpecs: [
          "分切宽度（≥3 mm）",
          "单卷长度（米/码）",
          "管芯规格与防尘热缩",
        ],
        details: "直接由原厂母卷精密分切，端面齐整不跑偏，按批热缩防尘包装。",
      },
    ],
    footerNote:
      "发来 DXF / DWG / STEP / PDF 图纸并告知作业方式（手贴/剥料机/SMT 供料器），打样阶段即可一次定好底纸与排距。",
    ctaDeliveryGuide: "CAD 与交付规范指南",
    ctaRfq: "发图 / 询价",
  },
};
