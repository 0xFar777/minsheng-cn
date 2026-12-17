import { Shield } from "lucide-react";
import { Fragment, type ReactNode } from "react";
import { useTranslation } from "react-i18next";
import { breadcrumbJsonLd, PageMeta } from "@/components/seo/page-meta";
import { Container } from "@/components/ui/container";
import { Icon } from "@/components/ui/icon";
import { privacySeoByLocale } from "@/content/site/seo";
import { getCompanyAddress, getCompanyName, site } from "@/content/site/company";
import { localizeHref } from "@/i18n/config";
import { useLocale } from "@/i18n";
import { mailtoHref, telHref, whatsappHref } from "@/utils/contact";

type PrivacySection = { title: string; paragraphs: string[] };

type ContactFact = {
  key: string;
  label: string;
  value: ReactNode;
  valueClassName?: string;
};

function readSections(value: unknown): PrivacySection[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const row = item as Record<string, unknown>;
    if (typeof row.title !== "string" || !Array.isArray(row.paragraphs))
      return [];
    const paragraphs = row.paragraphs.filter(
      (paragraph): paragraph is string => typeof paragraph === "string",
    );
    return paragraphs.length > 0 ? [{ title: row.title, paragraphs }] : [];
  });
}

export function PrivacyPage() {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const companyName = getCompanyName(locale);
  const address = getCompanyAddress(locale);
  const intro = t("privacy.intro", { company: companyName });
  const sections = readSections(t("privacy.sections", { returnObjects: true }));
  const { wechat, phones, email, whatsapp } = site.contact;
  const pagePath = localizeHref(locale, "/privacy");
  const intlSeo = privacySeoByLocale[locale];
  const phoneNumbers = phones.map((number, index) => (
    <Fragment key={number}>
      {index > 0 ? <span className="text-secondary">/</span> : null}
      <a className="text-ink hover:text-accent" href={telHref(number)}>
        {number}
      </a>
    </Fragment>
  ));
  const contactFacts: Record<
    "wechat" | "phone" | "email" | "whatsapp",
    ContactFact
  > = {
    wechat: {
      key: "wechat",
      label: t("contact.wechat"),
      value: wechat,
      valueClassName: "text-secondary",
    },
    phone: {
      key: "phone",
      label: t("contact.phone"),
      value: phoneNumbers,
      valueClassName: "flex flex-wrap items-center gap-x-1.5 gap-y-0.5",
    },
    email: {
      key: "email",
      label: t("contact.email"),
      value: (
        <a className="text-ink hover:text-accent" href={mailtoHref(email)}>
          {email}
        </a>
      ),
    },
    whatsapp: {
      key: "whatsapp",
      label: t("contact.whatsapp"),
      value: (
        <a
          className="text-ink hover:text-accent"
          href={whatsappHref(whatsapp)}
          target="_blank"
          rel="noreferrer"
        >
          {whatsapp}
        </a>
      ),
    },
  };
  const contactOrder = ["whatsapp", "email", "phone", "wechat"] as const;
  const orderedContactRows = contactOrder.map((key) => contactFacts[key]);

  return (
    <article className="py-section">
      <PageMeta
        title={intlSeo.title}
        description={intlSeo.description}
        path={pagePath}
        jsonLd={breadcrumbJsonLd([
          { name: t("nav.home"), path: localizeHref(locale, "/") },
          { name: t("privacy.heading"), path: pagePath },
        ])}
      />
      <Container wide>
        <header className="grid gap-4 border-b border-border pb-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-12">
          <div>
            <h1 className="inline-flex items-center gap-2 text-3xl font-semibold tracking-tight text-ink">
              <Icon icon={Shield} className="h-6 w-6 text-accent" />
              {t("privacy.heading")}
            </h1>
            <p className="mt-3 text-sm text-secondary">
              {t("privacy.updated")}
            </p>
          </div>
          <p className="max-w-3xl text-sm leading-7 text-secondary lg:pt-1">
            {intro}
          </p>
        </header>

        <div className="divide-y divide-border">
          {sections.map((section, index) => (
            <section
              key={section.title}
              className="grid gap-3 py-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-12"
            >
              <h2 className="flex items-baseline gap-2.5 text-base font-semibold tracking-tight text-ink">
                <span className="font-mono text-xs font-medium text-accent">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{section.title}</span>
              </h2>
              <div className="max-w-3xl space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-sm leading-7 text-secondary"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}

          <section className="grid gap-3 py-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-x-12">
            <h2 className="flex items-baseline gap-2.5 text-base font-semibold tracking-tight text-ink">
              <span className="font-mono text-xs font-medium text-accent">
                {String(sections.length + 1).padStart(2, "0")}
              </span>
              <span>{t("privacy.contactHeading")}</span>
            </h2>
            <dl className="grid max-w-3xl gap-y-2 text-sm leading-7 sm:grid-cols-[7rem_minmax(0,1fr)] sm:gap-x-6">
              <dt className="font-medium text-ink">
                {t("privacy.companyLabel")}
              </dt>
              <dd className="text-secondary">{companyName}</dd>
              {orderedContactRows.map((row) => (
                <Fragment key={row.key}>
                  <dt className="font-medium text-ink">{row.label}</dt>
                  <dd className={row.valueClassName}>{row.value}</dd>
                </Fragment>
              ))}
              <dt className="font-medium text-ink">{t("contact.address")}</dt>
              <dd className="text-secondary">{address}</dd>
            </dl>
          </section>
        </div>
      </Container>
    </article>
  );
}
