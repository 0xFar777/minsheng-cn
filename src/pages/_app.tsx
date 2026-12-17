import type { AppProps } from "next/app";
import { ClarityAnalytics } from "@/components/analytics/clarity";
import { SiteLayout } from "@/components/layout/site-layout";
import { defaultLocale, isLocale } from "@/i18n/config";
import { I18nProvider } from "@/i18n";
import type { Messages } from "@/i18n/messages";
import { inter, interVietnamese } from "@/styles/fonts";
import "@/styles/globals.css";

type PageProps = {
  locale?: string;
  messages?: Messages;
};

export default function App({ Component, pageProps }: AppProps<PageProps>) {
  const locale =
    pageProps.locale && isLocale(pageProps.locale)
      ? pageProps.locale
      : defaultLocale();

  const content = (
    <div
      className={`${inter.variable} ${interVietnamese.variable} font-sans`}
    >
      <ClarityAnalytics />
      {pageProps.messages ? (
        <SiteLayout>
          <Component {...pageProps} />
        </SiteLayout>
      ) : (
        <Component {...pageProps} />
      )}
    </div>
  );

  if (!pageProps.messages) {
    return content;
  }

  return (
    <I18nProvider locale={locale} messages={pageProps.messages}>
      {content}
    </I18nProvider>
  );
}
