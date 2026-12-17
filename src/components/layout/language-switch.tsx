import { Check, Globe, X } from "lucide-react";
import { useRouter } from "next/router";
import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Icon } from "@/components/ui/icon";
import { useDialog } from "@/hooks/use-dialog";
import {
  localeNativeName,
  locales,
  localizeHref,
  unlocalizedPath,
  type Locale,
} from "@/i18n/config";
import { useLocale } from "@/i18n";
import { cn } from "@/utils/cn";

const shortLabel: Record<Locale, string> = {
  en: "EN",
  vi: "VI",
  th: "TH",
  zh: "简",
  "zh-tw": "繁",
};

export function LanguageSwitch({ boxed = false }: { boxed?: boolean }) {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState<Locale>(locale);
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setSelected(locale);
    setOpen(false);
  };

  useDialog({
    open,
    dialogRef,
    initialFocusRef: closeRef,
    onClose: close,
  });

  const confirm = () => {
    if (selected === locale) {
      close();
      return;
    }
    const asPath = router.asPath || "/";
    const hashIndex = asPath.indexOf("#");
    const hash = hashIndex >= 0 ? asPath.slice(hashIndex) : "";
    const beforeHash = hashIndex >= 0 ? asPath.slice(0, hashIndex) : asPath;
    const queryIndex = beforeHash.indexOf("?");
    const query = queryIndex >= 0 ? beforeHash.slice(queryIndex) : "";
    const pathname = unlocalizedPath(
      queryIndex >= 0 ? beforeHash.slice(0, queryIndex) : beforeHash,
    );
    const localized = localizeHref(selected, pathname);
    setOpen(false);
    void router.push(`${localized}${query}${hash}`);
  };

  return (
    <>
      <button
        type="button"
        className={cn(
          "font-medium text-secondary hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
          "inline-flex items-center gap-1.5",
          boxed
            ? "h-11 min-w-11 justify-center rounded-sm border border-border px-3 text-sm"
            : "border-b-2 border-transparent py-1 text-sm",
        )}
        aria-label={t("language.label")}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => {
          setSelected(locale);
          setOpen(true);
        }}
      >
        <Icon icon={Globe} className="h-3.5 w-3.5" />
        {shortLabel[locale]}
      </button>
      {open
        ? createPortal(
            <div
              ref={dialogRef}
              className="fixed inset-0 z-[80] flex items-center justify-center p-4"
              role="dialog"
              aria-modal="true"
              aria-labelledby="language-modal-title"
            >
              <button
                type="button"
                className="absolute inset-0 bg-[#2a3140]/45"
                aria-label={t("productsSection.close")}
                onClick={close}
              />
              <div className="relative z-10 w-full max-w-sm rounded-lg border border-border bg-bg p-5 shadow-float">
                <div className="mb-6 flex items-start justify-between gap-4">
                  <h2
                    id="language-modal-title"
                    className="text-xl font-semibold tracking-tight text-ink"
                  >
                    {t("language.title")}
                  </h2>
                  <button
                    ref={closeRef}
                    type="button"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-2xl leading-none text-secondary hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    aria-label={t("productsSection.close")}
                    onClick={close}
                  >
                    <Icon icon={X} className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex flex-col">
                  {locales.map((item) => {
                    const active = item === selected;
                    return (
                      <button
                        key={item}
                        type="button"
                        aria-pressed={active}
                        className={cn(
                          "flex items-center justify-between gap-3 border-l-2 py-3 pl-4 text-left text-lg tracking-tight focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
                          active
                            ? "border-accent font-medium text-ink"
                            : "border-transparent text-secondary hover:text-ink",
                        )}
                        onClick={() => setSelected(item)}
                      >
                        {localeNativeName[item]}
                        {active ? (
                          <Icon icon={Check} className="h-4 w-4 text-accent" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
                <button
                  type="button"
                  className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-sm border border-transparent bg-accent px-4 text-sm font-medium text-white hover:bg-accent-hover focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  onClick={confirm}
                >
                  {t("language.confirm")}
                </button>
              </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
