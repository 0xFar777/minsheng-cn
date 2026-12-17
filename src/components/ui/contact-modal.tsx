import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
  X,
} from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { TradeTerms } from "@/components/ui/trade-terms";
import {
  factoryMapUrl,
  getCompanyAddress,
  site,
  trustItemsByLocale,
} from "@/content/site/company";
import { sampleFreightNote } from "@/content/site/trade";
import { useDialog } from "@/hooks/use-dialog";
import { useLocale } from "@/i18n";
import { type Locale } from "@/i18n/config";
import {
  buildWhatsappPrefill,
  copyText,
  mailtoHref,
  telHref,
  whatsappHref,
} from "@/utils/contact";

type ContactModalProps = {
  subject?: string;
  onClose: () => void;
};

type CopyField = "wechat" | "phone" | "email" | "whatsapp";

type ContactModalCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  subjectLabel: string;
  copy: string;
  copied: string;
  openWhatsapp: string;
  wechatHint: string;
  phoneHint: string;
  emailHint: string;
  whatsappHint: string;
  contactTab: string;
  termsTab: string;
};

const modalCopyByLocale: Record<Locale, ContactModalCopy> = {
  zh: {
    eyebrow: "直接对接源头工厂",
    title: "联系我们",
    subtitle: "发尺寸、厚度或旧样图过来，快速核价。",
    subjectLabel: "当前咨询",
    copy: "复制",
    copied: "已复制",
    openWhatsapp: "打开",
    wechatHint: "也支持添加微信发图或报尺寸",
    phoneHint: "点击号码可直接拨打（内地 / 香港）",
    emailHint: "适合发送 CAD / PDF 图纸与批量询价单",
    whatsappHint: "推荐 · 点击打开 WhatsApp 直接发图或报尺寸，响应最快",
    contactTab: "联系方式",
    termsTab: "交易条件",
  },
  "zh-tw": {
    eyebrow: "直接對接源頭工廠",
    title: "聯絡我們",
    subtitle: "提供尺寸、厚度或舊樣照片，快速為您報價。",
    subjectLabel: "目前諮詢",
    copy: "複製",
    copied: "已複製",
    openWhatsapp: "開啟",
    wechatHint: "也支援加入微信傳圖或提供尺寸",
    phoneHint: "點擊號碼可直接撥打（中國大陸 / 香港）",
    emailHint: "適合寄送 CAD / PDF 圖檔與大量詢價單",
    whatsappHint: "推薦 · 點擊開啟 WhatsApp 直接傳圖或提供尺寸，回覆最快",
    contactTab: "聯絡方式",
    termsTab: "交易條件",
  },
  en: {
    eyebrow: "Direct Factory Desk",
    title: "Contact us",
    subtitle:
      "Send dimensions, thickness, or a sample photo for a quick quote.",
    subjectLabel: "Product",
    copy: "Copy",
    copied: "Copied",
    openWhatsapp: "Chat",
    wechatHint: "Alternative for buyers already using WeChat",
    phoneHint: "Tap either number to call (Mainland China / Hong Kong)",
    emailHint: "Best for CAD / PDF drawings and RFQ lists",
    whatsappHint:
      "Fastest · Chat or send drawings and photos directly on WhatsApp",
    contactTab: "Contact",
    termsTab: "Terms",
  },
  vi: {
    eyebrow: "Làm việc trực tiếp với xưởng",
    title: "Liên hệ với chúng tôi",
    subtitle:
      "Gửi kích thước, độ dày hoặc ảnh mẫu thực tế để nhận báo giá nhanh.",
    subjectLabel: "Sản phẩm quan tâm",
    copy: "Sao chép",
    copied: "Đã chép",
    openWhatsapp: "Nhắn ngay",
    wechatHint: "Tùy chọn bổ sung nếu Quý khách đang dùng WeChat",
    phoneHint: "Nhấn số để gọi trực tiếp (Trung Quốc đại lục / Hồng Kông)",
    emailHint: "Phù hợp gửi bản vẽ CAD / PDF và yêu cầu báo giá (RFQ)",
    whatsappHint:
      "Nhanh nhất · Nhắn trực tiếp và gửi bản vẽ, ảnh mẫu qua WhatsApp",
    contactTab: "Liên hệ",
    termsTab: "Điều kiện",
  },
  th: {
    eyebrow: "ติดต่อโรงงานผลิตโดยตรง",
    title: "ติดต่อเรา",
    subtitle:
      "ส่งขนาด ความหนา หรือรูปถ่ายชิ้นงานตัวอย่าง เพื่อรับใบเสนอราคาอย่างรวดเร็ว",
    subjectLabel: "สินค้าที่สอบถาม",
    copy: "คัดลอก",
    copied: "คัดลอกแล้ว",
    openWhatsapp: "แชทเลย",
    wechatHint: "ช่องทางเสริมสำหรับลูกค้าที่ใช้งาน WeChat อยู่แล้ว",
    phoneHint: "แตะหมายเลขเพื่อโทรออกได้ทันที (จีนแผ่นดินใหญ่ / ฮ่องกง)",
    emailHint: "เหมาะสำหรับส่งไฟล์แบบ CAD / PDF และรายการขอใบเสนอราคา (RFQ)",
    whatsappHint:
      "ตอบเร็วที่สุด · แชทและส่งแบบหรือรูปชิ้นงานผ่าน WhatsApp ได้ทันที",
    contactTab: "ช่องทางติดต่อ",
    termsTab: "เงื่อนไขการค้า",
  },
};

export function ContactModal({ subject, onClose }: ContactModalProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const copy = modalCopyByLocale[locale];
  const trustItems = trustItemsByLocale[locale];
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);
  const [tab, setTab] = useState<"contact" | "terms">("contact");
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const timerRef = useRef<number | null>(null);

  useDialog({
    open: true,
    dialogRef,
    initialFocusRef: closeRef,
    onClose,
  });

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyValue = async (field: CopyField, value: string) => {
    await copyText(value);
    setCopiedField(field);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopiedField(null), 2000);
  };

  if (typeof document === "undefined") {
    return null;
  }

  const { wechat, phones, email, whatsapp } = site.contact;
  const address = getCompanyAddress(locale);
  const phonesText = phones.join(" / ");
  const mailHref = mailtoHref(email, subject);
  const waHref = whatsappHref(whatsapp, buildWhatsappPrefill(locale, subject));

  const wechatCard = (
    <div
      key="wechat"
      className="flex items-center justify-between gap-3 rounded-md border border-border bg-bg p-4 transition-colors duration-ui hover:border-border-hover"
    >
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-xs font-medium text-secondary">
          <Icon icon={MessageCircle} className="h-3.5 w-3.5 text-accent" />
          {t("contact.wechat")}
        </p>
        <p className="mt-1 truncate font-mono text-base font-semibold text-ink">
          {wechat}
        </p>
        <p className="mt-0.5 text-xs text-secondary">{copy.wechatHint}</p>
      </div>
      <button
        type="button"
        onClick={() => copyValue("wechat", wechat)}
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-sm border border-border bg-bg px-3 text-xs font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Icon
          icon={copiedField === "wechat" ? Check : Copy}
          className={
            copiedField === "wechat"
              ? "h-3.5 w-3.5 text-accent"
              : "h-3.5 w-3.5 text-secondary"
          }
        />
        {copiedField === "wechat" ? copy.copied : copy.copy}
      </button>
    </div>
  );

  const phoneCard = (
    <div
      key="phone"
      className="flex items-center justify-between gap-3 rounded-md border border-border bg-bg p-4 transition-colors duration-ui hover:border-border-hover"
    >
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-xs font-medium text-secondary">
          <Icon icon={Phone} className="h-3.5 w-3.5 text-accent" />
          {t("contact.phone")}
        </p>
        <div className="mt-1 flex flex-wrap items-center gap-x-1.5 gap-y-0.5 font-mono text-sm font-semibold text-ink sm:text-base">
          {phones.map((number, index) => (
            <Fragment key={number}>
              {index > 0 ? (
                <span className="font-sans text-secondary">/</span>
              ) : null}
              <a
                href={telHref(number)}
                className="transition-colors duration-ui hover:text-accent"
              >
                {number}
              </a>
            </Fragment>
          ))}
        </div>
        <p className="mt-0.5 text-xs text-secondary">{copy.phoneHint}</p>
      </div>
      <button
        type="button"
        onClick={() => copyValue("phone", phonesText)}
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-sm border border-border bg-bg px-3 text-xs font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Icon
          icon={copiedField === "phone" ? Check : Copy}
          className={
            copiedField === "phone"
              ? "h-3.5 w-3.5 text-accent"
              : "h-3.5 w-3.5 text-secondary"
          }
        />
        {copiedField === "phone" ? copy.copied : copy.copy}
      </button>
    </div>
  );

  const emailCard = (
    <div
      key="email"
      className="flex items-center justify-between gap-3 rounded-md border border-border bg-bg p-4 transition-colors duration-ui hover:border-border-hover"
    >
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-xs font-medium text-secondary">
          <Icon icon={Mail} className="h-3.5 w-3.5 text-accent" />
          {t("contact.email")}
        </p>
        <a
          href={mailHref}
          className="mt-1 block truncate font-mono text-sm font-semibold text-ink transition-colors duration-ui hover:text-accent sm:text-base"
        >
          {email}
        </a>
        <p className="mt-0.5 text-xs text-secondary">{copy.emailHint}</p>
      </div>
      <button
        type="button"
        onClick={() => copyValue("email", email)}
        className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-sm border border-border bg-bg px-3 text-xs font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:bg-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        <Icon
          icon={copiedField === "email" ? Check : Copy}
          className={
            copiedField === "email"
              ? "h-3.5 w-3.5 text-accent"
              : "h-3.5 w-3.5 text-secondary"
          }
        />
        {copiedField === "email" ? copy.copied : copy.copy}
      </button>
    </div>
  );

  const whatsappCard = (
    <div
      key="whatsapp"
      className="flex items-center justify-between gap-3 rounded-md border border-accent/25 bg-accent-soft/45 p-4"
    >
      <div className="min-w-0">
        <p className="flex items-center gap-1.5 text-xs font-medium text-secondary">
          <Icon icon={MessageSquare} className="h-3.5 w-3.5 text-accent" />
          {t("contact.whatsapp")}
        </p>
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="mt-1 inline-flex items-center gap-1 font-mono text-base font-semibold text-ink transition-colors duration-ui hover:text-accent"
        >
          {whatsapp}
          <Icon icon={ArrowUpRight} className="h-3.5 w-3.5 text-accent" />
        </a>
        <p className="mt-0.5 text-xs text-secondary">{copy.whatsappHint}</p>
      </div>
      <div className="flex shrink-0 items-center gap-1.5">
        <button
          type="button"
          onClick={() => copyValue("whatsapp", whatsapp)}
          aria-label={copiedField === "whatsapp" ? copy.copied : copy.copy}
          title={copiedField === "whatsapp" ? copy.copied : copy.copy}
          className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-border bg-bg text-ink transition-colors duration-ui hover:border-border-hover hover:bg-muted/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <Icon
            icon={copiedField === "whatsapp" ? Check : Copy}
            className={
              copiedField === "whatsapp"
                ? "h-3.5 w-3.5 text-accent"
                : "h-3.5 w-3.5 text-secondary"
            }
          />
        </button>
        <a
          href={waHref}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-9 items-center gap-1 rounded-sm bg-accent px-3.5 text-xs font-medium text-white transition-colors duration-ui hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          <span>{copy.openWhatsapp}</span>
          <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
        </a>
      </div>
    </div>
  );

  const contactCards = [whatsappCard, emailCard, phoneCard, wechatCard];

  return createPortal(
    <div
      ref={dialogRef}
      className="fixed inset-0 z-[80] flex items-stretch justify-center sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-[#2a3140]/45 backdrop-blur-[1px]"
        aria-label={t("productsSection.close")}
        onClick={onClose}
      />
      <div className="relative z-10 flex h-full w-full max-w-none flex-col overflow-hidden bg-bg sm:h-auto sm:max-h-[calc(100svh-3rem)] sm:max-w-lg sm:rounded-lg sm:border sm:border-border sm:shadow-float">
        <div className="relative shrink-0 border-b border-border bg-elevated px-5 py-5 sm:px-7">
          <div className="fine-dots pointer-events-none absolute inset-y-0 right-0 w-1/2 opacity-35 [mask-image:linear-gradient(to_left,black,transparent)]" />
          <div className="relative flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-mono text-[11px] font-medium text-accent">
                {copy.eyebrow}
              </p>
              <h2
                id="contact-modal-title"
                className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
              >
                {copy.title}
              </h2>
              <p className="mt-1.5 text-sm leading-6 text-secondary">
                {copy.subtitle}
              </p>
              {subject ? (
                <p className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-accent/20 bg-accent-soft/80 px-2.5 py-0.5 text-xs font-medium text-ink">
                  <span className="text-secondary">
                    {copy.subjectLabel}
                    {locale === "zh" || locale === "zh-tw" ? "：" : ":"}
                  </span>
                  <span>{subject}</span>
                </p>
              ) : null}
            </div>
            <button
              ref={closeRef}
              type="button"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm text-secondary transition-colors duration-ui hover:bg-muted hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              aria-label={t("productsSection.close")}
              onClick={onClose}
            >
              <Icon icon={X} className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div
          role="tablist"
          aria-label={copy.title}
          className="grid shrink-0 grid-cols-2 gap-1 border-b border-border bg-bg px-5 sm:px-7"
        >
          {(["contact", "terms"] as const).map((id) => {
            const selected = tab === id;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`contact-modal-tab-${id}`}
                aria-selected={selected}
                aria-controls={`contact-modal-panel-${id}`}
                onClick={() => setTab(id)}
                className={
                  selected
                    ? "h-9 rounded-sm bg-accent text-sm font-medium text-white"
                    : "h-9 rounded-sm text-sm font-medium text-secondary transition-colors duration-ui hover:bg-muted hover:text-ink"
                }
              >
                {id === "contact" ? copy.contactTab : copy.termsTab}
              </button>
            );
          })}
        </div>

        <div className="overflow-y-auto overscroll-y-contain px-5 py-5 [scrollbar-width:none] sm:px-7 sm:py-6 [&::-webkit-scrollbar]:hidden">
          {tab === "contact" ? (
            <div
              role="tabpanel"
              id="contact-modal-panel-contact"
              aria-labelledby="contact-modal-tab-contact"
              className="space-y-3"
            >
              {contactCards}

              <div className="rounded-md border border-border bg-elevated/70 p-4">
                <p className="flex items-center gap-1.5 text-xs font-medium text-secondary">
                  <Icon icon={MapPin} className="h-3.5 w-3.5 text-accent" />
                  {t("contact.address")}
                </p>
                <p className="mt-1.5 text-sm leading-6 text-ink">{address}</p>
                <a
                  className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-accent transition-colors duration-ui hover:text-accent-hover"
                  href={factoryMapUrl()}
                  target="_blank"
                  rel="noreferrer"
                >
                  {t("contact.openMap")}
                  <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ) : (
            <div
              role="tabpanel"
              id="contact-modal-panel-terms"
              aria-labelledby="contact-modal-tab-terms"
              className="space-y-4"
            >
              <p className="text-sm leading-6 text-ink">
                {sampleFreightNote[locale]}
              </p>
              <TradeTerms
                locale={locale}
                layout="list"
                showHeading={false}
                cardSurface="elevated"
              />
            </div>
          )}
        </div>

        <div className="shrink-0 border-t border-border bg-muted/60 px-5 py-3.5 sm:px-7">
          <ul className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-secondary">
            {trustItems.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <Icon icon={CheckCircle2} className="h-3.5 w-3.5 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>,
    document.body,
  );
}
