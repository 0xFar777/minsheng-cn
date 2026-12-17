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
  "zh-tw":
    "樣品免費，國際運費由貴司負擔：可使用貴司的 DHL、FedEx 或 UPS 到付帳號，或於寄出前預付運費。若於 90 天內下達正式量產訂單，此筆運費可全額折抵貨款。",
  en: "Samples are free; international freight is covered by the buyer—billed to your DHL, FedEx, or UPS account, or prepaid before dispatch. Freight is credited in full on any bulk order placed within 90 days.",
  vi: "Mẫu thử miễn phí; Quý khách chịu cước vận chuyển quốc tế qua tài khoản DHL, FedEx, UPS của Quý khách hoặc thanh toán trước khi gửi mẫu. Cước gửi mẫu sẽ được khấu trừ vào đơn hàng sản xuất hàng loạt đặt trong vòng 90 ngày.",
  th: "ตัวอย่างสินค้าฟรี โดยลูกค้าชำระค่าขนส่งระหว่างประเทศ สามารถตัดผ่านบัญชี DHL, FedEx หรือ UPS ของลูกค้า หรือชำระค่าจัดส่งก่อนจัดส่งได้ และหากสั่งผลิตล็อตจริงภายใน 90 วัน สามารถนำค่าขนส่งนี้มาหักเป็นส่วนลดได้เต็มจำนวน",
};

export const tradeTermsByLocale: Record<Locale, TradeTermsContent> = {
  en: {
    heading: "Order & export terms",
    items: [
      {
        id: "leadTime",
        label: "Lead time",
        value: "Samples in 3–5 days; standard bulk orders within 7 days",
      },
      {
        id: "incoterms",
        label: "Trade terms",
        value:
          "EXW Shenzhen, FOB Shenzhen, or DDP door-to-door for Southeast Asia",
      },
      {
        id: "payment",
        label: "Payment",
        value:
          "PayPal for sample freight; T/T bank transfer for bulk orders (freight settled per Incoterms)",
      },
      {
        id: "documents",
        label: "Export documents",
        value:
          "Form E, Commercial Invoice (CI), Packing List; TDS & RoHS available upon request for standard materials",
      },
    ],
  },
  vi: {
    heading: "Điều kiện giao dịch & xuất khẩu",
    items: [
      {
        id: "leadTime",
        label: "Thời gian giao hàng",
        value:
          "Làm mẫu 3–5 ngày; đơn hàng sản xuất tiêu chuẩn trong vòng 7 ngày",
      },
      {
        id: "incoterms",
        label: "Điều kiện thương mại",
        value:
          "EXW Thâm Quyến, FOB Thâm Quyến, hoặc báo giá DDP giao tận nơi khu vực Đông Nam Á",
      },
      {
        id: "payment",
        label: "Thanh toán",
        value:
          "PayPal cho cước gửi mẫu; chuyển khoản T/T cho đơn sản xuất (cước vận chuyển tính theo điều kiện Incoterms)",
      },
      {
        id: "documents",
        label: "Chứng từ xuất khẩu",
        value:
          "C/O Form E, Hóa đơn thương mại (CI), Phiếu đóng gói (Packing List); cấp TDS & RoHS theo yêu cầu cho vật liệu thông dụng",
      },
    ],
  },
  th: {
    heading: "เงื่อนไขการสั่งซื้อและส่งออก",
    items: [
      {
        id: "leadTime",
        label: "ระยะเวลาผลิต",
        value: "ขึ้นตัวอย่าง 3–5 วัน; งานสั่งผลิตมาตรฐานจัดส่งภายใน 7 วัน",
      },
      {
        id: "incoterms",
        label: "เงื่อนไขการค้า (Incoterms)",
        value:
          "EXW เซินเจิ้น, FOB เซินเจิ้น หรือเสนอราคา DDP ส่งตรงถึงหน้าโรงงานในเอเชียตะวันออกเฉียงใต้",
      },
      {
        id: "payment",
        label: "การชำระเงิน",
        value:
          "ค่าส่งตัวอย่างชำระผ่าน PayPal; ออเดอร์ผลิตจริงโอนเงิน T/T (ค่าขนส่งคิดตามเงื่อนไข Incoterms ที่เลือก)",
      },
      {
        id: "documents",
        label: "เอกสารส่งออก",
        value:
          "Form E (ลดหย่อนภาษีนำเข้าอาเซียน), Commercial Invoice (CI), Packing List; พร้อมเอกสาร TDS / RoHS ตามคำขอสำหรับวัสดุมาตรฐาน",
      },
    ],
  },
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
  "zh-tw": {
    heading: "外貿交易條件",
    items: [
      {
        id: "leadTime",
        label: "交期",
        value: "打樣 3–5 天，一般量產 7 天內出貨",
      },
      {
        id: "incoterms",
        label: "貿易條款",
        value: "EXW 深圳 / FOB 深圳 / 東南亞 DDP 含運到門報價",
      },
      {
        id: "payment",
        label: "付款方式",
        value:
          "樣品運費支援 PayPal；正式訂單採 T/T 銀行電匯（運費依所選貿易條款結算）",
      },
      {
        id: "documents",
        label: "可提供出口文件",
        value:
          "Form E 原產地證明、商業發票（CI）、裝箱單（Packing List）；常用材料可依需求提供 TDS / RoHS",
      },
    ],
  },
};
