import type { Locale } from "@/i18n/config";
import type { ProductGroupId } from "@/types/product";

type FooterCategoryLink = {
  id: ProductGroupId;
  label: string;
};

type FooterProductLink = {
  id: string;
  label: string;
};

type FooterGuideLink = {
  slug: string;
  label: string;
};

export const footerCategoriesByLocale: Record<
  Locale,
  readonly FooterCategoryLink[]
> = {
  en: [
    { id: "die-cut-materials", label: "Foams, Silicone & Felt Parts" },
    { id: "tissue-nonwoven-tapes", label: "Tissue / Non-Woven Tapes" },
    { id: "transfer-tapes", label: "Adhesive Transfer Tapes" },
    { id: "film-tapes", label: "PET Film Tapes" },
    { id: "foam-tapes", label: "Foam Double-Sided Tapes" },
    { id: "vhb-tapes", label: "3M VHB Structural Tapes" },
    { id: "nano-gel-tapes", label: "Removable Nano Gel Tape" },
    { id: "functional-tapes", label: "Thermal, High-Temp & Films" },
  ],
  zh: [
    { id: "die-cut-materials", label: "泡棉、硅胶与功能模切件" },
    { id: "tissue-nonwoven-tapes", label: "棉纸 / 无纺布双面胶带" },
    { id: "transfer-tapes", label: "无基材转移胶" },
    { id: "film-tapes", label: "PET 薄膜双面胶" },
    { id: "foam-tapes", label: "泡棉双面胶" },
    { id: "vhb-tapes", label: "VHB 结构胶带" },
    { id: "nano-gel-tapes", label: "可移凝胶胶带" },
    { id: "functional-tapes", label: "高温、导热与保护膜" },
  ],
  "zh-tw": [
    { id: "die-cut-materials", label: "泡棉、矽膠與功能模切件" },
    { id: "tissue-nonwoven-tapes", label: "棉紙 / 不織布雙面膠帶" },
    { id: "transfer-tapes", label: "無基材轉移膠" },
    { id: "film-tapes", label: "PET 薄膜雙面膠" },
    { id: "foam-tapes", label: "泡棉雙面膠" },
    { id: "vhb-tapes", label: "VHB 結構膠帶" },
    { id: "nano-gel-tapes", label: "可移凝膠膠帶" },
    { id: "functional-tapes", label: "高溫、導熱與保護膜" },
  ],
  vi: [
    { id: "die-cut-materials", label: "Xốp, Silicon & Vật liệu cắt bế" },
    { id: "tissue-nonwoven-tapes", label: "Băng keo giấy Tissue / Không dệt" },
    { id: "transfer-tapes", label: "Băng keo chuyển lớp không nền" },
    { id: "film-tapes", label: "Băng keo màng PET" },
    { id: "foam-tapes", label: "Băng keo xốp hai mặt" },
    { id: "vhb-tapes", label: "Băng keo cường lực 3M VHB" },
    { id: "nano-gel-tapes", label: "Băng keo gel Nano tái sử dụng" },
    { id: "functional-tapes", label: "Chịu nhiệt, Tản nhiệt & Màng bảo vệ" },
  ],
  th: [
    { id: "die-cut-materials", label: "โฟม ซิลิโคน และชิ้นงานไดคัท" },
    { id: "tissue-nonwoven-tapes", label: "เทปกาวเนื้อทิชชู่ / นอนวูฟเวน" },
    { id: "transfer-tapes", label: "เทปกาวถ่ายโอนไร้แกน" },
    { id: "film-tapes", label: "เทปกาวฟิล์ม PET" },
    { id: "foam-tapes", label: "เทปโฟมกาวสองหน้า" },
    { id: "vhb-tapes", label: "เทปกาวโครงสร้าง 3M VHB" },
    { id: "nano-gel-tapes", label: "เทปเจลนาโนลอกซ้ำได้" },
    { id: "functional-tapes", label: "เทปทนร้อน นำความร้อน & ฟิล์มกันรอย" },
  ],
};

export const footerPopularProductsByLocale: Record<
  Locale,
  readonly FooterProductLink[]
> = {
  en: [
    { id: "3m-9448a", label: "3M 9448A" },
    { id: "3m-467mp", label: "3M 467MP" },
    { id: "3m-9495le", label: "3M 9495LE" },
    { id: "tesa-4965", label: "tesa 4965" },
    { id: "dic-8800ch", label: "DIC 8800CH" },
    { id: "3m-vhb-black", label: "3M VHB Black" },
    { id: "eva-foam", label: "EVA Foam" },
    { id: "silicone-pad", label: "Silicone Rubber Pad" },
  ],
  zh: [
    { id: "3m-9448a", label: "3M 9448A" },
    { id: "3m-467mp", label: "3M 467MP" },
    { id: "3m-9495le", label: "3M 9495LE" },
    { id: "tesa-4965", label: "tesa 4965" },
    { id: "dic-8800ch", label: "DIC 8800CH" },
    { id: "3m-vhb-black", label: "3M VHB 黑色结构胶带" },
    { id: "eva-foam", label: "EVA 泡棉" },
    { id: "silicone-pad", label: "硅胶垫" },
  ],
  "zh-tw": [
    { id: "3m-9448a", label: "3M 9448A" },
    { id: "3m-467mp", label: "3M 467MP" },
    { id: "3m-9495le", label: "3M 9495LE" },
    { id: "tesa-4965", label: "tesa 4965" },
    { id: "dic-8800ch", label: "DIC 8800CH" },
    { id: "3m-vhb-black", label: "3M VHB 黑色結構膠帶" },
    { id: "eva-foam", label: "EVA 泡棉" },
    { id: "silicone-pad", label: "矽膠墊" },
  ],
  vi: [
    { id: "3m-9448a", label: "3M 9448A" },
    { id: "3m-467mp", label: "3M 467MP" },
    { id: "3m-9495le", label: "3M 9495LE" },
    { id: "tesa-4965", label: "tesa 4965" },
    { id: "dic-8800ch", label: "DIC 8800CH" },
    { id: "3m-vhb-black", label: "3M VHB Đen" },
    { id: "eva-foam", label: "Xốp EVA" },
    { id: "silicone-pad", label: "Đệm cao su Silicon" },
  ],
  th: [
    { id: "3m-9448a", label: "3M 9448A" },
    { id: "3m-467mp", label: "3M 467MP" },
    { id: "3m-9495le", label: "3M 9495LE" },
    { id: "tesa-4965", label: "tesa 4965" },
    { id: "dic-8800ch", label: "DIC 8800CH" },
    { id: "3m-vhb-black", label: "3M VHB สีดำ" },
    { id: "eva-foam", label: "โฟม EVA" },
    { id: "silicone-pad", label: "แผ่นยางซิลิโคน" },
  ],
};

export const footerGuidesByLocale: Record<Locale, readonly FooterGuideLink[]> =
  {
    en: [
      { slug: "3m-467mp-vs-468mp", label: "3M 467MP vs 468MP (2 mil vs 5 mil)" },
      { slug: "3m-9495le-vs-tesa-4965", label: "3M 9495LE vs tesa 4965" },
      { slug: "3m-9448a-vs-9080a", label: "3M 9448A vs 9080A Tissue Tape" },
      { slug: "3m-vhb-selection-guide", label: "3M VHB 4 Color Series Guide" },
      {
        slug: "eva-vs-pe-vs-pu-vs-epdm-foam",
        label: "EVA vs PE vs PU vs EPDM Foam",
      },
      {
        slug: "how-to-bond-silicone-rubber",
        label: "How to Bond Silicone Rubber",
      },
      {
        slug: "high-temp-masking-tapes-guide",
        label: "High-Temp Masking Tapes Guide",
      },
      {
        slug: "die-cut-cad-drawing-delivery-guide",
        label: "CAD Drawing & Delivery Guide",
      },
    ],
    zh: [
      { slug: "3m-467mp-vs-468mp", label: "3M 467MP vs 468MP 转移胶对比" },
      { slug: "3m-9495le-vs-tesa-4965", label: "3M 9495LE vs tesa 4965 对比" },
      { slug: "3m-9448a-vs-9080a", label: "3M 9448A vs 9080A 棉纸胶选型" },
      { slug: "3m-vhb-selection-guide", label: "3M VHB 四大色系选型指南" },
      {
        slug: "eva-vs-pe-vs-pu-vs-epdm-foam",
        label: "EVA / PE / PU / EPDM 泡棉对比",
      },
      { slug: "how-to-bond-silicone-rubber", label: "硅胶垫背胶与底涂选型指南" },
      { slug: "high-temp-masking-tapes-guide", label: "高温遮蔽胶带选型对比" },
      { slug: "die-cut-cad-drawing-delivery-guide", label: "模切 CAD 与交付形态指南" },
    ],
    "zh-tw": [
      { slug: "3m-467mp-vs-468mp", label: "3M 467MP vs 468MP 轉移膠對比" },
      { slug: "3m-9495le-vs-tesa-4965", label: "3M 9495LE vs tesa 4965 對比" },
      { slug: "3m-9448a-vs-9080a", label: "3M 9448A vs 9080A 棉紙膠選型" },
      { slug: "3m-vhb-selection-guide", label: "3M VHB 四大色系選型指南" },
      {
        slug: "eva-vs-pe-vs-pu-vs-epdm-foam",
        label: "EVA / PE / PU / EPDM 泡棉對比",
      },
      { slug: "how-to-bond-silicone-rubber", label: "矽膠墊背膠與底塗選型指南" },
      { slug: "high-temp-masking-tapes-guide", label: "高溫遮蔽膠帶選型對比" },
      { slug: "die-cut-cad-drawing-delivery-guide", label: "模切 CAD 與交付型態指南" },
    ],
    vi: [
      { slug: "3m-467mp-vs-468mp", label: "So sánh 3M 467MP vs 468MP" },
      { slug: "3m-9495le-vs-tesa-4965", label: "3M 9495LE vs tesa 4965" },
      { slug: "3m-9448a-vs-9080a", label: "3M 9448A vs 9080A Tissue" },
      { slug: "3m-vhb-selection-guide", label: "Chọn 4 dòng màu 3M VHB" },
      {
        slug: "eva-vs-pe-vs-pu-vs-epdm-foam",
        label: "So sánh xốp EVA, PE, PU & EPDM",
      },
      {
        slug: "how-to-bond-silicone-rubber",
        label: "Giải pháp dán cao su Silicone",
      },
      {
        slug: "high-temp-masking-tapes-guide",
        label: "Băng keo che chắn chịu nhiệt",
      },
      {
        slug: "die-cut-cad-drawing-delivery-guide",
        label: "Bản vẽ CAD & quy cách bế",
      },
    ],
    th: [
      { slug: "3m-467mp-vs-468mp", label: "เปรียบเทียบ 3M 467MP vs 468MP" },
      { slug: "3m-9495le-vs-tesa-4965", label: "3M 9495LE vs tesa 4965" },
      { slug: "3m-9448a-vs-9080a", label: "3M 9448A vs 9080A เทปทิชชู่" },
      { slug: "3m-vhb-selection-guide", label: "คู่มือเลือก 3M VHB 4 กลุ่มสี" },
      {
        slug: "eva-vs-pe-vs-pu-vs-epdm-foam",
        label: "เทียบโฟม EVA, PE, PU และ EPDM",
      },
      {
        slug: "how-to-bond-silicone-rubber",
        label: "วิธีติดกาวแผ่นยางซิลิโคน",
      },
      {
        slug: "high-temp-masking-tapes-guide",
        label: "เทียบเทปกันพ่นสีทนร้อน",
      },
      {
        slug: "die-cut-cad-drawing-delivery-guide",
        label: "แบบ CAD & รูปแบบส่งมอบไดคัท",
      },
    ],
  };
