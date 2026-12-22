import Document, { Head, Html, Main, NextScript } from "next/document";
import { defaultLocale, localeHtmlLang } from "@/i18n/config";

export default class AppDocument extends Document {
  render() {
    return (
      <Html lang={localeHtmlLang(defaultLocale())}>
        <Head>
          <link rel="icon" href="/favicon.ico" sizes="32x32" />
          <link
            rel="icon"
            href="/favicon-32.png"
            type="image/png"
            sizes="32x32"
          />
          <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
