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
  zh: "常备原材试贴小样及现有公模规格免费寄出；来图非标异形需新开刀模（激光/雕刻/蚀刻）或专采冷门料时，开模前透明报价，大货达到约定数量可抵扣或退还。",
};

export const drawingReviewNoteByLocale: Record<Locale, string> = {
  zh: "图纸与公差评估：因不同基材的厚度与弹性回弹特性各异，请随询盘附 CAD（DXF/DWG/PDF）并标注关键装配尺寸，由工程团队按图评审并通过实物首件实测确认。",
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
        value: "珠三角支持送货或快递直达，全国常规快递 / 物流发货",
      },
      {
        id: "payment",
        label: "结算与开票",
        value: "支持对公转账、微信 / 支付宝，可开具增值税专用 / 普通发票",
      },
      {
        id: "documents",
        label: "品质与资料",
        value: "常用原厂材料可按需提供上游 TDS 规格书、RoHS / REACH 报告及指定认证型号的 UL 资料",
      },
    ],
  },
};
