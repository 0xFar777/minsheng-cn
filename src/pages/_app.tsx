import type { AppProps } from "next/app";
import { SiteLayout } from "@/components/layout/site-layout";
import { defaultLocale, isLocale } from "@/i18n/config";
import { I18nProvider } from "@/i18n";
import type { I18nMessages } from "@/i18n/messages";
import { inter } from "@/styles/fonts";
import "@/styles/globals.css";

type PageProps = {
  locale?: string;
  messages?: I18nMessages;
};

export default function App({ Component, pageProps }: AppProps<PageProps>) {
  const locale =
    pageProps.locale && isLocale(pageProps.locale)
      ? pageProps.locale
      : defaultLocale();

  const content = (
    <div className={`${inter.variable} font-sans`}>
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
