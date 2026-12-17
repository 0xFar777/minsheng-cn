import { getGuideIds } from "@/content/guides/catalog";
import { getProductIds } from "@/content/products/catalog";
import type { Locale } from "@/i18n/config";

const TOTAL_PRODUCTS = getProductIds().length;
const TOTAL_GUIDES = getGuideIds().length;

type PageSeo = {
  title: string;
  description: string;
};

export const brandNameByLocale: Record<Locale, string> = {
  en: "Shenzhen Minsheng Technology",
  vi: "Shenzhen Minsheng Technology",
  th: "Shenzhen Minsheng Technology",
  "zh-tw": "深圳市閩盛科技有限公司",
  zh: "深圳市闽盛科技有限公司",
};

export const shortBrandByLocale: Record<Locale, string> = {
  en: "Minsheng",
  vi: "Minsheng",
  th: "Minsheng",
  "zh-tw": "閩盛科技",
  zh: "闽盛科技",
};

export const homeSeoByLocale: Record<Locale, PageSeo> = {
  en: {
    title: "Custom Die-Cut Tape Converter & Manufacturer | Minsheng",
    description:
      "15-year Shenzhen converter die-cutting custom gaskets, EVA foam, 3M VHB/9448A tapes, silicone feet, PET films & fish paper in-house. Free samples.",
  },
  vi: {
    title: "Xưởng gia công bế phụ liệu điện tử theo quy cách | Minsheng",
    description:
      "Xưởng bế trực tiếp 15 năm tại Thâm Quyến, gia công mút EVA, băng keo 3M VHB/9448A, chân đế silicone, màng PET và giấy cách điện pin. Mẫu miễn phí.",
  },
  th: {
    title: "โรงงานรับตัดไดคัทวัสดุอิเล็กทรอนิกส์ตามแบบ | Minsheng",
    description:
      "โรงงานไดคัทเซินเจิ้น 15 ปี ผลิตโฟม EVA เทป 3M VHB/9448A ยางซิลิโคนกันลื่น ฟิล์ม PET และแผ่นฉนวน Fish Paper ครบวงจรในโรงงาน ตัวอย่างฟรี",
  },
  "zh-tw": {
    title: "深圳電子輔料模切廠_EVA泡棉雙面膠客製 - 深圳市閩盛科技有限公司",
    description:
      "深圳市閩盛科技有限公司，15年深圳寶安源頭模切廠，10台設備5條產線日產80萬件，直供EVA泡棉、PE-1600T、3M VHB/9448A雙面膠、導熱膠、矽膠腳墊、PET保護膜與青稞紙墊片。樣品免費。",
  },
  zh: {
    title: "深圳模切厂_电子辅料EVA泡棉双面胶定制 - 深圳市闽盛科技有限公司",
    description:
      "深圳市闽盛科技有限公司，15年深圳宝安源头模切厂，10台设备5条产线日产80万件，直供EVA泡棉、PE-1600T、3M VHB/9448A双面胶、导热胶、硅胶脚垫、PET保护膜与青稞纸垫片。样品免费。",
  },
};

export const privacySeoByLocale: Record<Locale, PageSeo> = {
  en: {
    title: "Privacy Policy | Shenzhen Minsheng Technology",
    description:
      "Privacy policy for Shenzhen Minsheng Technology covering B2B inquiry records, CAD/PDF drawing confidentiality, data retention, and deletion requests.",
  },
  vi: {
    title: "Chính sách quyền riêng tư | Shenzhen Minsheng Technology",
    description:
      "Chính sách quyền riêng tư của Shenzhen Minsheng Technology về bảo mật thông tin liên hệ B2B, bản vẽ CAD/PDF, mẫu thực tế và quyền yêu cầu xóa dữ liệu.",
  },
  th: {
    title: "นโยบายความเป็นส่วนตัว | Shenzhen Minsheng Technology",
    description:
      "นโยบายความเป็นส่วนตัวของ Shenzhen Minsheng Technology ครอบคลุมการคุ้มครองข้อมูลติดต่อ B2B ความลับไฟล์แบบ CAD/PDF การจัดเก็บ และสิทธิขอลบข้อมูล",
  },
  "zh-tw": {
    title: "隱私政策 - 深圳市閩盛科技有限公司",
    description:
      "深圳市閩盛科技有限公司企業官網隱私政策，說明商務聯絡資訊、CAD/PDF圖檔與實物樣品的保密範圍、儲存期限及客戶查閱刪除權利。",
  },
  zh: {
    title: "隐私政策 - 深圳市闽盛科技有限公司",
    description:
      "深圳市闽盛科技有限公司企业官网隐私政策，说明商务联系信息、CAD/PDF图纸与实物样品的保密范围、存储期限及客户查阅删除权利。",
  },
};

export const productsSeoByLocale: Record<Locale, PageSeo> = {
  en: {
    title: `All ${TOTAL_PRODUCTS} Custom Die-Cut Tapes & Foam Materials`,
    description:
      `Browse all ${TOTAL_PRODUCTS} custom die-cut products across 8 categories: 3M/tesa/DIC tapes, VHB, EVA/PE/PU/EPDM foams, silicone & insulation films. Free samples.`,
  },
  vi: {
    title: `Danh mục ${TOTAL_PRODUCTS} sản phẩm băng keo & vật liệu bế`,
    description:
      `Xem trọn ${TOTAL_PRODUCTS} sản phẩm gia công bế thuộc 8 nhóm: băng keo 3M/tesa/DIC, VHB, xốp EVA/PE/PU/EPDM, silicone & màng cách điện. Nhận mẫu miễn phí.`,
  },
  th: {
    title: `สินค้างานไดคัทและเทปอุตสาหกรรม ${TOTAL_PRODUCTS} รุ่น`,
    description:
      `รวมสินค้างานไดคัทครบ ${TOTAL_PRODUCTS} รุ่น 8 หมวดหมู่: เทป 3M/tesa/DIC, VHB, โฟม EVA/PE/PU/EPDM, ยางซิลิโคน และแผ่นฉนวนไฟฟ้า สั่งตัดตามแบบ ขอตัวอย่างฟรี`,
  },
  "zh-tw": {
    title: `全部 ${TOTAL_PRODUCTS} 款模切產品與雙面膠目錄`,
    description:
      `瀏覽深圳閩盛科技 8 大類共 ${TOTAL_PRODUCTS} 款模切產品：3M/tesa/DIC雙面膠、VHB 結構膠、EVA/PE/PU/EPDM 泡棉、矽膠墊與絕緣膜，支援來圖客製與免費打樣。`,
  },
  zh: {
    title: `全部 ${TOTAL_PRODUCTS} 款模切产品与双面胶目录`,
    description:
      `浏览深圳闽盛科技 8 大类共 ${TOTAL_PRODUCTS} 款模切产品：3M/tesa/DIC双面胶、VHB 结构胶、EVA/PE/PU/EPDM 泡棉、硅胶垫与绝缘膜，支持来图定制与免费打样。`,
  },
};

export const guidesSeoByLocale: Record<Locale, PageSeo> = {
  en: {
    title: "Die-Cut Tape Selection Guides & Comparisons | Minsheng",
    description:
      `${TOTAL_GUIDES} engineering tape & die-cut guides: 467MP/468MP, 9471LE/9472LE, 9495LE/4965, 9448A/9080A, VHB, high-temp masking, foams & CAD.`,
  },
  vi: {
    title: "Hướng dẫn chọn băng keo & kỹ thuật bế khuôn | Minsheng",
    description:
      `${TOTAL_GUIDES} cẩm nang chọn keo & bế khuôn: 467MP/468MP, 9471LE/9472LE, 9495LE/4965, VHB, băng chịu nhiệt, xốp & bản vẽ CAD. Mẫu miễn phí.`,
  },
  th: {
    title: "คู่มือเลือกเทปและงานไดคัทวิศวกรรม | Minsheng",
    description:
      `${TOTAL_GUIDES} คู่มือเลือกเทปและไดคัท: 467MP/468MP, 9471LE/9472LE, 9495LE/4965, VHB, เทปทนร้อน, โฟม 4 ชนิด, ซิลิโคน & แบบ CAD ตัวอย่างฟรี`,
  },
  "zh-tw": {
    title: "電子輔料模切選型與對比指南 - 閩盛科技",
    description:
      `彙整 ${TOTAL_GUIDES} 篇模切實戰選型：467MP/468MP、9471LE/9472LE、9495LE/4965、VHB、高溫遮蔽、泡棉與 CAD 交付指南。免費試樣。`,
  },
  zh: {
    title: "电子辅料模切选型与对比指南 - 闽盛科技",
    description:
      `汇总 ${TOTAL_GUIDES} 篇模切实战选型：467MP/468MP、9471LE/9472LE、9495LE/4965、VHB、高温遮蔽、泡棉与 CAD 交付指南。免费试样。`,
  },
};

export const capabilitiesSeoByLocale: Record<Locale, PageSeo> = {
  en: {
    title: "Die-Cut, Lamination & Slitting Capabilities | Minsheng",
    description:
      "In-house die-cutting, multi-shaft lamination, precision slitting, and clean inspection across 10 machines & 5 lines (800,000 pcs/day). Free samples.",
  },
  vi: {
    title: "Năng lực gia công cắt bế, cán keo & chia cuộn | Minsheng",
    description:
      "10 máy gia công và 5 dây chuyền tự động đạt 800,000 SP/ngày: bế đứt/bế demi, cán ghép màng keo, chia cuộn và đóng gói xuất khẩu. Mẫu miễn phí.",
  },
  th: {
    title: "ศักยภาพการตัดไดคัท ลามิเนต และสลิทม้วน | Minsheng",
    description:
      "เครื่องจักร 10 เครื่อง 5 สายการผลิต กำลังผลิต 800,000 ชิ้น/วัน: ไดคัททะลุ/คิสคัท ลามิเนตกาว กรอสลิตม้วน พร้อมคลังม้วนแม่ 3M แท้ ขอตัวอย่างฟรี",
  },
  "zh-tw": {
    title: "模切加工、背膠貼合與分條工藝實力 - 閩盛科技",
    description:
      "深圳寶安源頭模切廠：10台設備5條產線日產80萬件，廠內一貫完成半斷全斷模切、多軸貼合、母捲分條與排廢包裝，打樣3-5天。免費試樣。",
  },
  zh: {
    title: "模切加工、复胶贴合与分切工艺实力 - 闽盛科技",
    description:
      "深圳宝安源头模切厂：10台设备5条产线日产80万件，自主完成半断全断模切、多轴复胶贴合、母卷分条与排废包装，打样3-5天。免费试样。",
  },
};

export const contactSeoByLocale: Record<Locale, PageSeo> = {
  en: {
    title: "Contact Factory & Request Free Die-Cut Samples | Minsheng",
    description:
      "Direct Bao'an Shenzhen die-cut factory contact: send CAD drawings or samples for 3-5 day prototyping & 7-day bulk delivery. EXW/FOB/DDP & Form E.",
  },
  vi: {
    title: "Liên hệ xưởng & Yêu cầu mẫu bế miễn phí | Minsheng",
    description:
      "Liên hệ trực tiếp xưởng Thâm Quyến qua WhatsApp, Email, WeChat: làm mẫu 3-5 ngày, đại trà 7 ngày, hỗ trợ EXW/FOB/DDP Đông Nam Á và C/O Form E.",
  },
  th: {
    title: "ติดต่อโรงงานและขอตัวอย่างไดคัทฟรี | Minsheng",
    description:
      "ติดต่อโรงงานเซินเจิ้นโดยตรง ส่งไฟล์แบบ CAD เพื่อรับตัวอย่างใน 3-5 วัน ผลิตล็อตจริง 7 วัน รองรับ EXW/FOB/DDP เอเชียตะวันออกเฉียงใต้และ Form E",
  },
  "zh-tw": {
    title: "聯絡工廠與免費打樣報價流程 - 閩盛科技",
    description:
      "直連深圳閩盛模切工廠：WhatsApp/微信/信箱快速報價，CAD圖檔嚴格保密，打樣3-5天量產7天，支援EXW/FOB/東南亞DDP與Form E。",
  },
  zh: {
    title: "联系工厂与免费打样报价流程 - 闽盛科技",
    description:
      "直连深圳闽盛模切工厂：WhatsApp/微信/邮箱快速核价，CAD图纸严格保密，打样3-5天大货7天，支持EXW/FOB/东南亚DDP及Form E。",
  },
};

export const applicationsSeoByLocale: Record<Locale, PageSeo> = {
  en: {
    title: "Die-Cut Tape & Gasket Industry Applications | Minsheng",
    description:
      "Custom die-cut solutions for EV battery insulation, 3C electronics cushioning & FPC reflow, outdoor EPDM sealing, and LED thermal masking. Free samples.",
  },
  vi: {
    title: "Ứng dụng cắt bế theo ngành: Pin EV, 3C, Ô tô & LED | Minsheng",
    description:
      "Giải pháp vật liệu cắt bế cho cách điện pin EV, đệm xốp & FPC 260°C, gioăng EPDM ngoài trời, tản nhiệt LED & che sơn tĩnh điện. Mẫu miễn phí.",
  },
  th: {
    title: "โซลูชันไดคัทตามอุตสาหกรรม: แบตเตอรี่ 3C ยานยนต์ LED | Minsheng",
    description:
      "รวมโซลูชันไดคัทสำหรับฉนวนแบตเตอรี่ EV โฟมและ FPC 260°C ซีล EPDM กลางแจ้ง เทปนำความร้อน LED และจุดบังพ่นสีฝุ่น ตัวอย่างฟรี",
  },
  "zh-tw": {
    title: "行業模切應用方案：電池絕緣、消費電子、戶外密封與LED - 閩盛科技",
    description:
      "依行業工況挑選模切方案：鋰電池青稞紙與麥拉絕緣、3C泡棉與260°C回焊FPC、戶外EPDM防水密封、LED導熱與高溫烤漆遮蔽。免費打樣。",
  },
  zh: {
    title: "行业模切应用方案：电池绝缘、消费电子、户外密封与LED - 闽盛科技",
    description:
      "按行业工况匹配模切方案：锂电池青稞纸与麦拉绝缘、3C泡棉与260°C回流焊FPC、户外EPDM防水密封、LED导热与高温烤漆遮蔽。免费打样。",
  },
};
