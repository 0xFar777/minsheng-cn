import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import dynamic from "next/dynamic";
import { Fragment, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { TradeTerms } from "@/components/ui/trade-terms";

const SwatchKitPanel = dynamic(
  () =>
    import("@/components/ui/swatch-kit-panel").then(
      (mod) => mod.SwatchKitPanel,
    ),
  { ssr: false },
);
import {
  factoryMapUrl,
  getCompanyAddress,
  site,
  trustItemsByLocale,
} from "@/content/site/company";
import type { SwatchKitId } from "@/content/site/swatch-kits";
import { sampleFreightNote } from "@/content/site/trade";
import { useDialog } from "@/hooks/use-dialog";
import { useLocale } from "@/i18n";
import { type Locale } from "@/i18n/config";
import { copyText, mailtoHref, telHref } from "@/utils/contact";

type ContactModalMode = "contact" | "swatch";

type ContactModalProps = {
  subject?: string;
  initialMode?: ContactModalMode;
  defaultSwatchKitId?: SwatchKitId;
  onClose: () => void;
};

type CopyField = "wechat" | "phone" | "email";

type ContactModalCopy = {
  eyebrow: string;
  title: string;
  subtitle: string;
  swatchSubtitle: string;
  subjectLabel: string;
  copy: string;
  copied: string;
  wechatHint: string;
  phoneHint: string;
  emailHint: string;
  swatchTab: string;
  contactTab: string;
  termsTab: string;
};

const modalCopyByLocale: Record<Locale, ContactModalCopy> = {
  zh: {
    eyebrow: "直接对接源头工厂",
    title: "联系我们",
    subtitle: "发尺寸、厚度或旧样图过来，快速核价。",
    swatchSubtitle:
      "还没画好 CAD？选好样卡与贴合材质，一键复制清单加微信即可安排寄样。",
    subjectLabel: "当前咨询",
    copy: "复制",
    copied: "已复制",
    wechatHint: "推荐 · 复制微信号添加微信发图或报尺寸，响应最快",
    phoneHint: "点击号码可直接拨打深圳工厂热线",
    emailHint: "适合发送 CAD / PDF 图纸与批量询价单",
    swatchTab: "申领样卡",
    contactTab: "联系方式",
    termsTab: "合作与交付",
  },
};

export function ContactModal({
  subject,
  initialMode = "contact",
  defaultSwatchKitId,
  onClose,
}: ContactModalProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const copy = modalCopyByLocale[locale];
  const trustItems = trustItemsByLocale[locale];
  const hasSwatchTab = Boolean(defaultSwatchKitId);
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);
  const [tab, setTab] = useState<"swatch" | "contact" | "terms">(
    hasSwatchTab && initialMode === "swatch" ? "swatch" : "contact",
  );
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
    const ok = await copyText(value);
    if (!ok) {
      return;
    }
    setCopiedField(field);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopiedField(null), 2000);
  };

  if (typeof document === "undefined") {
    return null;
  }

  const { wechat, phones, email } = site.contact;
  const address = getCompanyAddress(locale);
  const phonesText = phones.join(" / ");
  const mailHref = mailtoHref(email, subject);

  const wechatCard = (
    <div
      key="wechat"
      className="flex items-center justify-between gap-3 rounded-md border border-accent/25 bg-accent-soft/45 p-4 transition-colors duration-ui hover:border-accent/40"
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

  const contactCards = [wechatCard, phoneCard, emailCard];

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
        tabIndex={-1}
        className="absolute inset-0 bg-[#2a3140]/45 backdrop-blur-[1px]"
        aria-label={t("productsSection.close")}
        onClick={onClose}
      />
      <div
        className={`relative z-10 flex h-full w-full max-w-none flex-col overflow-hidden bg-bg sm:h-auto sm:max-h-[calc(100svh-3rem)] sm:rounded-lg sm:border sm:border-border sm:shadow-float ${
          tab === "swatch" ? "sm:max-w-xl" : "sm:max-w-lg"
        }`}
      >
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
                {tab === "swatch" ? copy.swatchSubtitle : copy.subtitle}
              </p>
              {subject ? (
                <p className="mt-3 inline-flex max-w-full items-center gap-1.5 rounded-full border border-accent/20 bg-accent-soft/80 px-2.5 py-0.5 text-xs font-medium text-ink">
                  <span className="shrink-0 text-secondary">
                    {copy.subjectLabel}：
                  </span>
                  <span className="truncate">{subject}</span>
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
          className={`grid shrink-0 gap-1 border-b border-border bg-bg px-5 py-2 sm:px-7 ${
            hasSwatchTab ? "grid-cols-3" : "grid-cols-2"
          }`}
        >
          {(hasSwatchTab
            ? (["swatch", "contact", "terms"] as const)
            : (["contact", "terms"] as const)
          ).map((id, idx, tabs) => {
            const selected = tab === id;
            const label =
              id === "swatch"
                ? copy.swatchTab
                : id === "contact"
                  ? copy.contactTab
                  : copy.termsTab;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                id={`contact-modal-tab-${id}`}
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls={
                  selected ? `contact-modal-panel-${id}` : undefined
                }
                onClick={() => setTab(id)}
                onKeyDown={(event) => {
                  let nextIdx: number | null = null;
                  if (event.key === "ArrowRight") {
                    nextIdx = (idx + 1) % tabs.length;
                  } else if (event.key === "ArrowLeft") {
                    nextIdx = (idx - 1 + tabs.length) % tabs.length;
                  } else if (event.key === "Home") {
                    nextIdx = 0;
                  } else if (event.key === "End") {
                    nextIdx = tabs.length - 1;
                  }
                  if (nextIdx === null) return;
                  event.preventDefault();
                  const nextTab = tabs[nextIdx];
                  if (!nextTab) return;
                  setTab(nextTab);
                  document
                    .getElementById(`contact-modal-tab-${nextTab}`)
                    ?.focus();
                }}
                className={
                  selected
                    ? "h-10 rounded-sm bg-accent text-sm font-medium text-white sm:h-11"
                    : "h-10 rounded-sm text-sm font-medium text-secondary transition-colors duration-ui hover:bg-muted hover:text-ink sm:h-11"
                }
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="overflow-y-auto overscroll-y-contain px-5 py-5 [scrollbar-width:none] sm:px-7 sm:py-6 [&::-webkit-scrollbar]:hidden">
          {tab === "swatch" ? (
            <div
              role="tabpanel"
              id="contact-modal-panel-swatch"
              aria-labelledby="contact-modal-tab-swatch"
            >
              <SwatchKitPanel
                variant="compact"
                defaultSwatchKitId={defaultSwatchKitId}
              />
            </div>
          ) : tab === "contact" ? (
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
                  rel="noopener noreferrer"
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
