import type { Locale } from "@/i18n/config";

export type TradeTermId = "leadTime" | "delivery" | "payment" | "documents";

type TradeTermItem = {
  id: TradeTermId;
  label: string;
  value: string;
};

type TradeTermsContent = {
  heading: string;
  items: [TradeTermItem, TradeTermItem, TradeTermItem, TradeTermItem];
};

export const sampleFreightNote: Record<Locale, string> = {
  zh: "常规材质支持免费打样试贴，确认粘接效果与尺寸公差后再安排批量生产；样品通过顺丰寄出，批量下单工厂直供。",
};

export const tradeTermsByLocale: Record<Locale, TradeTermsContent> = {
  zh: {
    heading: "合作与交付说明",
    items: [
      {
        id: "leadTime",
        label: "打样与交期",
        value: "常规打样 3–5 天，标准大货 7 天内交货（急单可协商加急）",
      },
      {
        id: "delivery",
        label: "配送方式",
        value: "珠三角支持送货或顺丰次日达，全国发顺丰 / 物流直达",
      },
      {
        id: "payment",
        label: "结算与开票",
        value: "支持对公转账、微信 / 支付宝，可开具增值税专用 / 普通发票",
      },
      {
        id: "documents",
        label: "品质与资料",
        value: "常用原厂材料可按需提供 TDS 规格书、RoHS / REACH / UL 报告",
      },
    ],
  },
};
