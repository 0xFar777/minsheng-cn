import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  ClipboardCheck,
  Copy,
  Layers,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import {
  breadcrumbJsonLd,
  contactPageJsonLd,
  PageMeta,
} from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { SwatchKitPanel } from "@/components/ui/swatch-kit-panel";
import { TradeTerms } from "@/components/ui/trade-terms";
import { factoryMapUrl, getCompanyAddress, site } from "@/content/site/company";
import { contactSeoByLocale } from "@/content/site/seo";
import {
  isSwatchKitId,
  type SwatchKitId,
} from "@/content/site/swatch-kits";
import {
  drawingReviewNoteByLocale,
  sampleFreightNote,
} from "@/content/site/trade";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import type { ContactPageContent } from "@/types/site-pages";
import { cn } from "@/utils/cn";
import { copyText, mailtoHref, telHref } from "@/utils/contact";
import { splitStepLabel } from "@/utils/step-label";

type CopyField = "email" | "wechat";

export function ContactPage({ content }: { content: ContactPageContent }) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const seo = contactSeoByLocale[locale];
  const pagePath = localizeHref(locale, "/contact");
  const { wechat, phones, email } = site.contact;
  const address = getCompanyAddress(locale);
  const mapHref = factoryMapUrl();

  const router = useRouter();
  const [copiedField, setCopiedField] = useState<CopyField | null>(null);
  const [urlKitId, setUrlKitId] = useState<SwatchKitId>("custom-mix");
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const search = router.isReady
      ? (router.asPath.split("#")[0]?.split("?")[1] ?? "")
      : window.location.search;
    const kitParam = new URLSearchParams(search).get("kit")?.trim().toLowerCase() ?? "";
    setUrlKitId(isSwatchKitId(kitParam) ? kitParam : "custom-mix");
  }, [router.asPath, router.isReady]);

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

  const renderCopyButton = (
    field: CopyField,
    value: string,
    className?: string,
  ) => {
    const isCopied = copiedField === field;
    return (
      <button
        type="button"
        onClick={() => copyValue(field, value)}
        className={cn(
          "inline-flex h-8 shrink-0 items-center gap-1 rounded-sm border border-border bg-bg px-2.5 text-xs font-medium text-ink transition-colors duration-ui hover:border-border-hover",
          className,
        )}
      >
        <Icon icon={isCopied ? Check : Copy} className="h-3 w-3 text-accent" />
        {isCopied ? t("contact.copied") : t("contact.copy")}
      </button>
    );
  };

  const rows: Array<{
    label: string;
    icon: LucideIcon;
    value: ReactNode;
    highlight?: boolean;
  }> = [
    {
      label: t("contact.wechat"),
      icon: MessageCircle,
      highlight: true,
      value: (
        <span className="flex items-center justify-between gap-2 sm:inline-flex sm:flex-wrap sm:justify-start">
          <span className="font-mono font-semibold sm:font-sans sm:font-medium">
            {wechat}
          </span>
          {renderCopyButton(
            "wechat",
            wechat,
            "border-accent/25 sm:h-7 sm:px-2 sm:text-[11px]",
          )}
        </span>
      ),
    },
    {
      label: t("contact.phone"),
      icon: Phone,
      value: (
        <span className="flex flex-wrap items-center gap-2 sm:inline-flex sm:gap-x-1.5 sm:gap-y-0.5">
          {phones.map((number, index) => (
            <Fragment key={number}>
              {index > 0 ? (
                <span className="hidden text-secondary sm:inline">/</span>
              ) : null}
              <a
                className="inline-flex h-8 items-center rounded-sm border border-border bg-bg px-2.5 font-mono text-xs font-medium text-ink transition-colors duration-ui hover:border-border-hover hover:text-accent sm:h-auto sm:border-0 sm:bg-transparent sm:p-0 sm:font-sans sm:text-sm"
                href={telHref(number)}
              >
                {number}
              </a>
            </Fragment>
          ))}
        </span>
      ),
    },
    {
      label: t("contact.email"),
      icon: Mail,
      value: (
        <span className="flex items-center justify-between gap-2 sm:inline-flex">
          <a
            className="break-all text-ink hover:text-accent sm:break-normal"
            href={mailtoHref(email)}
          >
            {email}
          </a>
          {renderCopyButton("email", email, "sm:hidden")}
        </span>
      ),
    },
    {
      label: t("contact.address"),
      icon: MapPin,
      value: (
        <span className="flex flex-col items-start gap-1">
          <span className="text-[13px] leading-5 sm:text-sm sm:leading-6">
            {address}
          </span>
          <a
            className="mt-1.5 inline-flex h-8 items-center gap-1 rounded-sm border border-accent/25 bg-bg px-2.5 text-xs font-medium text-accent transition-colors duration-ui hover:border-accent hover:text-accent-hover sm:mt-0 sm:h-auto sm:border-0 sm:bg-transparent sm:p-0 sm:text-sm"
            href={mapHref}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t("contact.openMap")}
            <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
          </a>
        </span>
      ),
    },
  ];

  return (
    <>
      <PageMeta
        title={seo.title}
        description={seo.description}
        keywords={seo.keywords}
        path={pagePath}
        jsonLd={[
          contactPageJsonLd({
            name: content.heading,
            description: seo.description,
            path: pagePath,
            locale,
          }),
          breadcrumbJsonLd([
            { name: t("nav.home"), path: localizeHref(locale, "/") },
            { name: t("nav.contact"), path: pagePath },
          ]),
        ]}
      />

      <article className="border-b border-border bg-muted pb-10 pt-3 sm:py-10">
        <Container wide>
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href={localizeHref(locale, "/")}
              className="-ml-1 inline-flex items-center gap-1 text-sm font-medium text-secondary transition-colors duration-ui hover:text-ink sm:ml-0"
            >
              <Icon icon={ChevronLeft} className="h-4 w-4" />
              {t("nav.home")}
            </Link>

            <nav
              aria-label={t("productDetail.breadcrumbAria")}
              className="hidden items-center gap-2 text-xs text-secondary sm:inline-flex"
            >
              <Link href={localizeHref(locale, "/")} className="hover:text-ink">
                {t("nav.home")}
              </Link>
              <span className="opacity-40">/</span>
              <span className="font-medium text-ink">{t("nav.contact")}</span>
            </nav>
          </div>

          <div className="mt-3 space-y-4 sm:mt-6 sm:space-y-8">
            {/* Hero */}
            <header className="rounded-lg border border-border bg-bg p-5 text-center sm:p-7 lg:px-10 lg:py-9">
              <p className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-accent sm:text-sm">
                <Icon icon={Phone} className="h-4 w-4" />
                {content.eyebrow}
              </p>
              <h1 className="display-balance mx-auto mt-2 max-w-3xl text-[22px] font-semibold leading-snug tracking-[-0.03em] text-ink sm:mt-2.5 sm:text-3xl sm:leading-tight lg:text-4xl">
                {content.heading}
              </h1>
              <p className="mx-auto mt-2.5 max-w-2xl text-[13px] leading-6 text-secondary sm:mt-3 sm:text-base sm:leading-7">
                {content.lead}
              </p>
            </header>

            {/* 01 / Direct Channels & Factory Address */}
            <section
              aria-labelledby="contact-channels-heading"
              className="rounded-lg border border-border bg-bg p-4 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-medium text-accent">
                  {content.channelsLabel}
                </p>
                <h2
                  id="contact-channels-heading"
                  className="display-balance mt-1.5 text-lg font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.channelsHeading}
                </h2>
              </div>

              <dl className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3">
                {rows.map((row) => (
                  <div
                    key={row.label}
                    className={cn(
                      "rounded-md border p-4 sm:p-5",
                      row.highlight
                        ? "border-accent/25 bg-accent-soft/45"
                        : "border-border bg-elevated/70",
                    )}
                  >
                    <dt className="flex items-center gap-1.5 text-xs font-medium text-secondary">
                      <Icon
                        icon={row.icon}
                        className="h-3.5 w-3.5 shrink-0 text-accent"
                      />
                      {row.label}
                    </dt>
                    <dd className="mt-2 text-sm font-medium leading-6 text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            {/* 02 / 4-Item Fast-Quote Checklist */}
            <section
              aria-labelledby="contact-checklist-heading"
              className="rounded-lg border border-border bg-bg p-4 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                  <Icon icon={ClipboardCheck} className="h-3.5 w-3.5" />
                  {content.checklistLabel}
                </p>
                <h2
                  id="contact-checklist-heading"
                  className="display-balance mt-1.5 text-lg font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.checklistHeading}
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-[13px] leading-6 text-secondary sm:text-sm">
                  {content.checklistLead}
                </p>
              </div>

              <div className="mt-4 grid gap-2.5 sm:mt-6 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
                {content.checklistItems.map((item) => {
                  const { code, title } = splitStepLabel(item.title);
                  return (
                    <article
                      key={item.title}
                      className="grid grid-cols-[auto_1fr_auto] items-center gap-x-2 gap-y-1.5 rounded-md border border-border bg-elevated p-3.5 sm:grid-cols-[1fr_auto] sm:grid-rows-[auto_auto_1fr] sm:items-start sm:gap-x-2 sm:gap-y-0 sm:p-5"
                    >
                      {code ? (
                        <span className="inline-flex h-5 items-center rounded-sm bg-accent-soft px-1.5 font-mono text-[11px] font-semibold text-accent sm:col-start-1 sm:row-start-1 sm:h-auto sm:bg-transparent sm:p-0 sm:text-xs">
                          {code}
                        </span>
                      ) : (
                        <span className="sm:col-start-1 sm:row-start-1" />
                      )}
                      <h3
                        className={cn(
                          "min-w-0 text-sm font-semibold leading-snug text-ink sm:col-span-2 sm:row-start-2",
                          code ? "sm:mt-2.5" : "sm:mt-2",
                        )}
                      >
                        {title}
                      </h3>
                      <Icon
                        icon={CheckCircle2}
                        className="h-4 w-4 shrink-0 text-accent sm:col-start-2 sm:row-start-1 sm:justify-self-end"
                      />
                      <p className="col-span-3 text-xs leading-5 text-secondary sm:col-span-2 sm:row-start-3 sm:mt-1.5 sm:text-sm sm:leading-6">
                        {item.detail}
                      </p>
                    </article>
                  );
                })}
              </div>
            </section>

            {/* 常备对比样卡快速申领 */}
            <section
              id="swatch"
              aria-labelledby="contact-swatch-heading"
              className="scroll-mt-20 rounded-lg border border-border bg-bg p-4 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="inline-flex items-center justify-center gap-1.5 font-mono text-xs font-medium text-accent">
                  <Icon icon={Layers} className="h-3.5 w-3.5" />
                  <span>常备对比样卡快速申领</span>
                </p>
                <h2
                  id="contact-swatch-heading"
                  className="display-balance mt-1.5 text-lg font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  还没画好 CAD？先选样卡清单，一键复制加微信寄样
                </h2>
                <p className="mx-auto mt-2 max-w-2xl text-[13px] leading-6 text-secondary sm:text-sm">
                  选好常备样卡包与待贴合材质，自动生成申领话术，复制发送给工厂微信或一键发起邮件即可安排试贴。
                </p>
              </div>

              <div className="mx-auto mt-5 max-w-3xl sm:mt-6">
                <SwatchKitPanel variant="full" defaultSwatchKitId={urlKitId} />
              </div>
            </section>

            {/* 03 / Sample Policy, Confidentiality & Domestic Terms */}
            <section
              aria-labelledby="contact-policy-heading"
              className="rounded-lg border border-border bg-bg p-4 sm:p-7 lg:p-8"
            >
              <div className="mx-auto max-w-3xl text-center">
                <p className="font-mono text-xs font-medium text-accent">
                  {content.samplePolicyLabel}
                </p>
                <h2
                  id="contact-policy-heading"
                  className="display-balance mt-1.5 text-lg font-semibold tracking-tight text-ink sm:text-2xl"
                >
                  {content.samplePolicyHeading}
                </h2>
              </div>

              <div className="mt-4 grid gap-2.5 sm:mt-6 sm:gap-3 md:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-md border border-accent/25 bg-accent-soft/50 p-3.5 text-[13px] leading-5 text-ink sm:gap-3 sm:p-4 sm:text-sm sm:leading-6">
                  <Icon
                    icon={CheckCircle2}
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent sm:mt-1"
                  />
                  <p>{sampleFreightNote[locale]}</p>
                </div>
                <div className="flex items-start gap-2.5 rounded-md border border-border bg-elevated p-3.5 text-[13px] leading-5 text-ink sm:gap-3 sm:p-4 sm:text-sm sm:leading-6">
                  <Icon
                    icon={ShieldCheck}
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent sm:mt-1"
                  />
                  <div className="space-y-1.5">
                    <p>{content.confidentialityNote}</p>
                    <p className="text-xs leading-5 text-secondary">
                      {drawingReviewNoteByLocale[locale]}
                    </p>
                  </div>
                </div>
              </div>

              <TradeTerms
                locale={locale}
                cardSurface="elevated"
                showHeading={false}
                className="mt-4 sm:mt-5"
              />
            </section>
          </div>
        </Container>
      </article>
    </>
  );
}
