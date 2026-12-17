import type { Locale } from "@/i18n/config";

export type TradeTermId = "leadTime" | "incoterms" | "payment" | "documents";

type TradeTermItem = {
  id: TradeTermId;
  label: string;
  value: string;
};

type TradeTermsContent = {
  heading: string;
  items: [TradeTermItem, TradeTermItem, TradeTermItem, TradeTermItem];
};

/** Samples are free. The buyer pays international freight, credited on a bulk order within 90 days. */
export const sampleFreightNote: Record<Locale, string> = {
  zh: "样品免费。国际运费由您承担：可记入您的 DHL、FedEx 或 UPS 账号，或在寄出前支付运费。大货订单在 90 天内下达，可抵扣这笔运费。",
};

export const tradeTermsByLocale: Record<Locale, TradeTermsContent> = {
  zh: {
    heading: "外贸交易条件",
    items: [
      {
        id: "leadTime",
        label: "交期",
        value: "打样 3–5 天，常规大货 7 天内交货",
      },
      {
        id: "incoterms",
        label: "贸易条款",
        value: "EXW 深圳 / FOB 深圳 / 东南亚 DDP 含运到门报价",
      },
      {
        id: "payment",
        label: "付款方式",
        value:
          "样品运费支持 PayPal；正式大货 T/T 银行电汇（运费按所选贸易条款结算）",
      },
      {
        id: "documents",
        label: "可提供单证",
        value:
          "Form E 原产地证、商业发票（CI）、装箱单（Packing List）；常用材料可按需提供 TDS / RoHS",
      },
    ],
  },
};
