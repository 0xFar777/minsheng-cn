import Link from "next/link";
import { Fragment, useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  ListOrdered,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquare,
  Phone,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import dynamic from "next/dynamic";
import { useTranslation } from "react-i18next";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { Reveal } from "@/components/ui/reveal";
import { TradeTerms } from "@/components/ui/trade-terms";
import {
  factoryMapUrl,
  getCompanyAddress,
  getCompanyName,
  site,
} from "@/content/site/company";
import { useLocale } from "@/i18n";
import { localizeHref } from "@/i18n/config";
import { copyText, mailtoHref, telHref, whatsappHref } from "@/utils/contact";

const LazySiteMap = dynamic(
  () => import("@/features/home/site-map").then((mod) => mod.SiteMap),
  { ssr: false },
);

function linkValue(href: string, label: string) {
  return (
    <a className="text-ink hover:text-accent" href={href}>
      {label}
    </a>
  );
}

type Step = { title: string; detail: string };

function readSteps(value: unknown): Step[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    if (typeof row.title !== "string" || typeof row.detail !== "string")
      return [];
    return [{ title: row.title, detail: row.detail }];
  });
}

export function Contact() {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const steps = readSteps(t("contact.steps", { returnObjects: true }));
  const { wechat, phones, email, whatsapp } = site.contact;
  const companyName = getCompanyName(locale);
  const address = getCompanyAddress(locale);
  const mapHref = factoryMapUrl();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [mapInView, setMapInView] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [copiedWechat, setCopiedWechat] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    const node = mapContainerRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setMapInView(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapInView(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px 0px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyWechat = async () => {
    await copyText(wechat);
    setCopiedWechat(true);
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setCopiedWechat(false), 2000);
  };

  const wechatRow: { label: string; icon: LucideIcon; value: ReactNode } = {
    label: t("contact.wechat"),
    icon: MessageCircle,
    value: (
      <span className="flex items-center justify-between gap-2 sm:inline">
        <span>{wechat}</span>
        <button
          type="button"
          onClick={copyWechat}
          className="inline-flex h-7 shrink-0 items-center gap-1 rounded-sm border border-border bg-bg px-2 text-[11px] font-medium text-ink transition-colors duration-ui hover:border-border-hover sm:hidden"
        >
          <Icon
            icon={copiedWechat ? Check : Copy}
            className="h-3 w-3 text-accent"
          />
          {copiedWechat ? t("contact.copied") : t("contact.copy")}
        </button>
      </span>
    ),
  };

  const phoneRow: { label: string; icon: LucideIcon; value: ReactNode } = {
    label: t("contact.phone"),
    icon: Phone,
    value: (
      <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
        {phones.map((number, index) => (
          <Fragment key={number}>
            {index > 0 ? <span className="text-secondary">/</span> : null}
            {linkValue(telHref(number), number)}
          </Fragment>
        ))}
      </span>
    ),
  };

  const emailRow: { label: string; icon: LucideIcon; value: ReactNode } = {
    label: t("contact.email"),
    icon: Mail,
    value: linkValue(mailtoHref(email), email),
  };

  const whatsappRow: { label: string; icon: LucideIcon; value: ReactNode } = {
    label: t("contact.whatsapp"),
    icon: MessageSquare,
    value: (
      <a
        className="inline-flex items-center gap-1 text-ink hover:text-accent"
        href={whatsappHref(whatsapp)}
        target="_blank"
        rel="noreferrer"
      >
        {whatsapp}
        <Icon icon={ArrowUpRight} className="h-3.5 w-3.5 text-accent" />
      </a>
    ),
  };

  const addressRow: { label: string; icon: LucideIcon; value: ReactNode } = {
    label: t("contact.address"),
    icon: MapPin,
    value: (
      <span className="flex flex-col items-start gap-1">
        <span>{address}</span>
        <a
          className="inline-flex items-center gap-1 text-accent hover:text-accent-hover"
          href={mapHref}
          target="_blank"
          rel="noreferrer"
        >
          {t("contact.openMap")}
          <Icon icon={ArrowUpRight} className="h-3.5 w-3.5" />
        </a>
      </span>
    ),
  };

  const rows = [whatsappRow, emailRow, phoneRow, wechatRow, addressRow];

  return (
    <section id="contact" className="scroll-mt-16 py-12 sm:py-section">
      <Container wide>
        <Reveal>
          <div className="overflow-hidden rounded-lg border border-border bg-elevated shadow-card">
            <div className="grid lg:grid-cols-2">
              <div className="relative flex flex-col justify-center px-4 py-7 sm:px-10 sm:py-10 lg:px-14 lg:py-16">
                <div className="fine-dots pointer-events-none absolute inset-0 opacity-40" />
                <div className="relative">
                  <p className="font-mono text-xs text-secondary">
                    {t("contact.eyebrow")}
                  </p>
                  <h2 className="display-balance mt-3 max-w-md text-2xl font-medium leading-tight tracking-[-0.03em] text-ink sm:mt-5 sm:text-3xl lg:text-4xl">
                    {t("contact.heading")}
                  </h2>
                  <p className="mt-2.5 max-w-md text-sm leading-6 text-secondary sm:mt-5 sm:text-base sm:leading-7">
                    {t("contact.intro")}
                  </p>
                  <dl className="mt-6 border-t border-border sm:mt-10">
                    {rows.map((row) => (
                      <div
                        key={row.label}
                        className="grid gap-1 border-b border-border py-3 last:border-b-0 sm:grid-cols-[9rem_1fr] sm:items-start sm:gap-6 sm:py-4"
                      >
                        <dt className="flex items-center gap-2 text-xs font-medium leading-6 text-secondary">
                          <Icon
                            icon={row.icon}
                            className="h-3.5 w-3.5 shrink-0 text-accent"
                          />
                          {row.label}
                        </dt>
                        <dd className="text-sm font-medium leading-6 text-ink">
                          {row.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
              <div
                ref={mapContainerRef}
                className="relative aspect-square overflow-hidden border-t border-border bg-muted lg:self-center lg:border-l lg:border-t-0"
                aria-label={t("contact.map")}
              >
                {mapInView && !mapFailed ? (
                  <LazySiteMap
                    name={companyName}
                    address={address}
                    onUnavailable={() => setMapFailed(true)}
                  />
                ) : (
                  <div className="fine-dots flex h-full w-full flex-col items-center justify-center p-8 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-accent-soft text-accent">
                      <Icon icon={MapPin} className="h-5 w-5" />
                    </span>
                    <p className="mt-4 text-base font-semibold text-ink">
                      {companyName}
                    </p>
                    <p className="mt-2 max-w-xs text-sm leading-6 text-secondary">
                      {address}
                    </p>
                    <a
                      className="mt-5 inline-flex h-10 items-center gap-1.5 rounded-sm bg-accent px-4 text-sm font-medium text-white transition-colors duration-ui hover:bg-accent-hover"
                      href={mapHref}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t("contact.openMap")}
                      <Icon icon={ArrowUpRight} className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
            <div className="border-t border-border px-4 py-6 sm:px-10 sm:py-8 lg:px-14">
              <p className="inline-flex items-center gap-2 text-sm font-semibold text-ink">
                <Icon icon={ListOrdered} className="text-accent" />
                {t("contact.process")}
              </p>
              <ol className="-mx-4 mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-2 md:mx-0 md:mt-5 md:grid md:grid-cols-4 md:gap-x-8 md:gap-y-6 md:overflow-visible md:px-0 md:pb-0">
                {steps.map((step, index) => (
                  <li
                    key={step.title}
                    className="w-[62vw] max-w-[14rem] shrink-0 snap-start rounded-md border border-border bg-bg p-3.5 md:w-auto md:max-w-none md:rounded-none md:border-0 md:bg-transparent md:p-0"
                  >
                    <p className="font-mono text-xs text-accent">
                      {String(index + 1).padStart(2, "0")}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-ink md:mt-2 md:text-base">
                      {step.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-secondary md:text-sm md:leading-6">
                      {step.detail}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
            <TradeTerms
              locale={locale}
              cardSurface="bg"
              className="border-t border-border px-4 py-6 sm:px-10 sm:py-8 lg:px-14"
            />
            <div className="flex justify-center border-t border-border bg-bg/60 px-4 py-4 sm:px-10 lg:px-14">
              <Link
                href={localizeHref(locale, "/contact")}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent transition-colors duration-ui hover:text-accent-hover"
              >
                <span>{t("contact.viewFullContact")}</span>
                <Icon icon={ArrowRight} className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
