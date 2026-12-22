import {
  BookOpen,
  Building2,
  Cpu,
  Factory,
  House,
  LayoutGrid,
  Menu,
  Phone,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { getCompanyName } from "@/content/site/company";
import { useDialog } from "@/hooks/use-dialog";
import { useLocale } from "@/i18n";
import { localizeHref, unlocalizedPath } from "@/i18n/config";
import { cn } from "@/utils/cn";
import { isNavActive } from "@/utils/nav-active";

const nav = [
  { href: "/", label: "nav.home", icon: House },
  { href: "/products", label: "nav.products", icon: LayoutGrid },
  { href: "/capabilities", label: "nav.manufacturing", icon: Factory },
  { href: "/applications", label: "nav.applications", icon: Cpu },
  { href: "/guides", label: "nav.guides", icon: BookOpen },
  { href: "/about", label: "nav.about", icon: Building2 },
];

export function Header() {
  const { t } = useTranslation("common");
  const locale = useLocale();
  const router = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const path = unlocalizedPath(
    (router.asPath || "/").split("#")[0].split("?")[0] || "/",
  );

  useDialog({
    open: menuOpen,
    dialogRef: drawerRef,
    initialFocusRef: closeButtonRef,
    returnFocusRef: menuButtonRef,
    onClose: () => setMenuOpen(false),
  });

  useEffect(() => {
    const closeOnRouteChange = () => setMenuOpen(false);
    router.events.on("routeChangeStart", closeOnRouteChange);
    return () => {
      router.events.off("routeChangeStart", closeOnRouteChange);
    };
  }, [router.events]);

  useEffect(() => {
    if (!menuOpen || typeof window === "undefined") {
      return;
    }
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };
    if (mq.matches) {
      setMenuOpen(false);
      return;
    }
    mq.addEventListener("change", onChange);
    return () => {
      mq.removeEventListener("change", onChange);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur-header">
      <div className="mx-auto flex h-14 max-w-matrix items-center justify-between gap-2 px-4 md:h-16 md:gap-4">
        <Link
          href={localizeHref(locale, "/")}
          className="flex min-w-0 items-center gap-2 md:gap-2.5"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/mark.webp"
            alt=""
            aria-hidden="true"
            width={96}
            height={96}
            decoding="async"
            className="h-8 w-8 shrink-0 object-contain md:h-10 md:w-10"
          />
          <span className="truncate text-sm font-semibold tracking-tight text-ink">
            {getCompanyName(locale)}
          </span>
        </Link>
        <nav
          className="hidden items-center gap-4 text-sm md:flex lg:gap-6"
          aria-label={t("nav.main")}
        >
          {nav.map((item) => (
            <Link
              key={item.href}
              href={localizeHref(locale, item.href)}
              className={cn(
                "inline-flex items-center gap-1.5 whitespace-nowrap border-b-2 border-transparent py-1 font-medium text-secondary transition-colors duration-ui hover:text-ink",
                isNavActive(path, item.href) && "border-accent text-ink",
              )}
            >
              <Icon icon={item.icon} className="h-3.5 w-3.5" />
              {t(item.label)}
            </Link>
          ))}
          <Button href={localizeHref(locale, "/contact")} className="gap-1.5">
            <Icon icon={Phone} className="h-3.5 w-3.5" />
            {t("nav.contact")}
          </Button>
        </nav>
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            ref={menuButtonRef}
            className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-border"
            aria-label={menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "site-menu" : undefined}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <Icon icon={menuOpen ? X : Menu} />
          </button>
        </div>
      </div>
      {menuOpen
        ? createPortal(
            <div
              ref={drawerRef}
              id="site-menu"
              role="dialog"
              aria-modal="true"
              aria-label={t("nav.mobile")}
              className="fixed inset-0 z-[70] md:hidden"
            >
              <button
                type="button"
                tabIndex={-1}
                className="absolute inset-0 bg-[#2a3140]/45"
                aria-label={t("nav.closeMenu")}
                onClick={closeMenu}
              />
              <nav
                className="drawer-in absolute inset-y-0 right-0 flex w-[min(18rem,86vw)] flex-col border-l border-border bg-bg px-4 py-4 shadow-float outline-none"
                aria-label={t("nav.mobile")}
              >
                <div className="mb-3 flex items-center justify-between border-b border-border pb-3">
                  <span className="truncate text-sm font-semibold text-ink">
                    {t("nav.mobile")}
                  </span>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-border text-ink transition-colors hover:bg-muted focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    aria-label={t("nav.closeMenu")}
                    onClick={closeMenu}
                  >
                    <Icon icon={X} className="h-5 w-5" />
                  </button>
                </div>
                <div className="flex flex-col gap-1">
                  {nav.map((item) => (
                    <Link
                      key={item.href}
                      href={localizeHref(locale, item.href)}
                      onClick={closeMenu}
                      className={cn(
                        "inline-flex items-center gap-2 rounded-sm px-2 py-3 text-sm font-medium text-secondary",
                        isNavActive(path, item.href) && "bg-muted text-ink",
                      )}
                    >
                      <Icon icon={item.icon} className="h-4 w-4" />
                      {t(item.label)}
                    </Link>
                  ))}
                  <Button
                    href={localizeHref(locale, "/contact")}
                    className="mt-2 w-full gap-1.5"
                    onClick={closeMenu}
                  >
                    <Icon icon={Phone} className="h-3.5 w-3.5" />
                    {t("nav.contact")}
                  </Button>
                </div>
              </nav>
            </div>,
            document.body,
          )
        : null}
    </header>
  );
}
