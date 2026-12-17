import Document, {
  Head,
  Html,
  Main,
  NextScript,
  type DocumentContext,
  type DocumentInitialProps,
} from "next/document";
import { defaultLocale, localeHtmlLang } from "@/i18n/config";

type DocumentProps = DocumentInitialProps & { lang: string };

export default class AppDocument extends Document<DocumentProps> {
  static async getInitialProps(ctx: DocumentContext): Promise<DocumentProps> {
    const initialProps = await Document.getInitialProps(ctx);
    const matched = initialProps.html.match(
      /document\.documentElement\.lang="([^"]+)"/,
    );
    return {
      ...initialProps,
      lang: matched?.[1] ?? localeHtmlLang(defaultLocale()),
    };
  }

  render() {
    return (
      <Html lang={this.props.lang}>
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
