import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MessageCircle,
  MessageSquare,
  Phone,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { site } from "@/content/site/company";
import { sampleFreightNote } from "@/content/site/trade";
import { useLocale } from "@/i18n";
import type { LocalizedProduct, ProductDetail } from "@/types/product";
import { cn } from "@/utils/cn";
import {
  buildWhatsappPrefill,
  copyText,
  mailtoHref,
  telHref,
  whatsappHref,
} from "@/utils/contact";

type CtaStep = { title: string; detail: string };

function readCtaSteps(value: unknown): CtaStep[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    if (typeof row.title !== "string" || typeof row.detail !== "string") {
      return [];
    }
    return [{ title: row.title, detail: row.detail }];
  });
}

type DetailCtaSectionProps = {
  product: LocalizedProduct;
  detail: ProductDetail;
  sectionNumber: string;
  onOpenContact: () => void;
};

export function DetailCtaSection({
  product,
  detail,
  sectionNumber,
  onOpenContact,
}: DetailCtaSectionProps) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const [copiedWechat, setCopiedWechat] = useState(false);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyWechat = async () => {
    await copyText(site.contact.wechat);
    setCopiedWechat(true);
    if (copyTimerRef.current) {
      clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = setTimeout(() => setCopiedWechat(false), 2000);
  };

  const steps = readCtaSteps(
    t("productDetail.ctaDefaultSteps", { returnObjects: true }),
  );
  const waLink = whatsappHref(
    site.contact.whatsapp,
    buildWhatsappPrefill(locale, product.name),
  );
  const emailLink = mailtoHref(
    site.contact.email,
    t("productDetail.ctaEmailSubject", { name: product.name }),
  );
  const phone = site.contact.phones[0];

  return (
    <section
      id="detail-cta"
      className="scroll-mt-[112px] rounded-lg border border-border bg-bg p-3.5 sm:p-7 lg:scroll-mt-20"
      aria-labelledby="cta-heading"
    >
      <div className="grid gap-4 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
        <div>
          <p className="font-mono text-xs font-medium text-accent">
            {sectionNumber} / {t("productDetail.ctaSectionLabel")}
          </p>
          <h2
            id="cta-heading"
            className="mt-1.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl"
          >
            {detail.ctaHeading ??
              t("productDetail.ctaDefaultHeading", { name: product.name })}
          </h2>
          <p className="mt-2 text-sm leading-6 text-secondary">
            {detail.ctaSubtitle ?? t("productDetail.ctaDefaultSubtitle")}
          </p>

          <ol className="mt-3.5 grid gap-2 sm:mt-5 sm:grid-cols-3 sm:gap-3">
            {steps.map((step, idx) => (
              <li
                key={step.title}
                className="rounded-md border border-border bg-elevated p-3 sm:p-3.5"
              >
                <span className="font-mono text-[11px] font-semibold text-accent">
                  STEP 0{idx + 1}
                </span>
                <p className="mt-1 text-xs font-semibold text-ink">
                  {step.title}
                </p>
                <p className="mt-1 text-xs leading-5 text-secondary">
                  {step.detail}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-3 text-xs text-secondary sm:mt-4">
            {sampleFreightNote[locale] ?? sampleFreightNote.zh}
          </p>
        </div>

        <div className="rounded-md border border-border bg-elevated p-3.5 sm:p-5">
          <p className="text-xs font-semibold text-ink">
            {t("productDetail.ctaDirectFactory")}
          </p>
          <div className="mt-2.5 flex flex-col gap-2 sm:mt-3 sm:gap-2.5">
            <button
              type="button"
              onClick={onOpenContact}
              className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-sm bg-accent px-4 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
            >
              <span>{t("productDetail.ctaOpenContact")}</span>
              <Icon icon={ArrowRight} className="h-4 w-4" />
            </button>

            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-10 w-full items-center justify-between rounded-sm border border-border bg-bg px-3.5 text-xs font-medium text-ink transition-colors hover:border-border-hover"
            >
              <span className="inline-flex items-center gap-2">
                <Icon icon={MessageCircle} className="h-4 w-4 text-accent" />
                WhatsApp · {site.contact.whatsapp}
              </span>
              <Icon
                icon={ArrowUpRight}
                className="h-3.5 w-3.5 text-secondary"
              />
            </a>

            <button
              type="button"
              onClick={handleCopyWechat}
              className="inline-flex h-10 w-full items-center justify-between rounded-sm border border-border bg-bg px-3.5 text-xs font-medium text-ink transition-colors hover:border-border-hover"
            >
              <span className="inline-flex items-center gap-2">
                <Icon icon={MessageSquare} className="h-4 w-4 text-accent" />
                {t("productDetail.ctaWechatLabel")} · {site.contact.wechat}
              </span>
              <span
                className={cn(
                  "inline-flex items-center gap-1 text-[11px] font-semibold",
                  copiedWechat ? "text-emerald-600" : "text-accent",
                )}
              >
                <Icon
                  icon={copiedWechat ? Check : Copy}
                  className="h-3.5 w-3.5"
                />
                {copiedWechat
                  ? t("productDetail.copied")
                  : t("productDetail.copyWechat")}
              </span>
            </button>

            {phone ? (
              <a
                href={telHref(phone)}
                className="inline-flex h-10 w-full items-center justify-between rounded-sm border border-border bg-bg px-3.5 text-xs font-medium text-ink transition-colors hover:border-border-hover"
              >
                <span className="inline-flex items-center gap-2">
                  <Icon icon={Phone} className="h-4 w-4 text-accent" />
                  {t("productDetail.ctaPhoneLabel")} · {phone}
                </span>
                <Icon
                  icon={ArrowUpRight}
                  className="h-3.5 w-3.5 text-secondary"
                />
              </a>
            ) : null}

            <a
              href={emailLink}
              className="inline-flex h-10 w-full items-center justify-between rounded-sm border border-border bg-bg px-3.5 text-xs font-medium text-ink transition-colors hover:border-border-hover"
            >
              <span className="inline-flex items-center gap-2">
                <Icon icon={Mail} className="h-4 w-4 text-accent" />
                {t("productDetail.ctaEmailLabel")} · {site.contact.email}
              </span>
              <Icon
                icon={ArrowUpRight}
                className="h-3.5 w-3.5 text-secondary"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
