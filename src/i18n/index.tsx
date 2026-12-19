import { createInstance } from "i18next";
import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  type ReactNode,
} from "react";
import { I18nextProvider, initReactI18next } from "react-i18next";
import { defaultLocale, localeHtmlLang, type Locale } from "@/i18n/config";
import type { I18nMessages } from "@/i18n/messages";

const LocaleContext = createContext<Locale>(defaultLocale());

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

type I18nProviderProps = {
  locale: Locale;
  messages: I18nMessages;
  children: ReactNode;
};

export function I18nProvider({
  locale,
  messages,
  children,
}: I18nProviderProps) {
  const instance = useMemo(() => {
    const created = createInstance();
    created.use(initReactI18next);
    void created.init({
      lng: locale,
      fallbackLng: locale,
      resources: { [locale]: { common: messages } },
      ns: ["common"],
      defaultNS: "common",
      interpolation: { escapeValue: false },
      initImmediate: false,
      react: { useSuspense: false },
      lowerCaseLng: true,
    });
    return created;
  }, [locale, messages]);

  useEffect(() => {
    document.documentElement.lang = localeHtmlLang(locale);
  }, [locale]);

  return (
    <LocaleContext.Provider value={locale}>
      <I18nextProvider i18n={instance}>
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.lang=${JSON.stringify(localeHtmlLang(locale))}`,
          }}
        />
        {children}
      </I18nextProvider>
    </LocaleContext.Provider>
  );
}
