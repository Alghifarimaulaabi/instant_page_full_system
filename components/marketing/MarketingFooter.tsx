"use client";

import React, { useEffect } from "react";
import NextLink from "next/link";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { useSession } from "next-auth/react";
import { Moon, Sun } from "lucide-react";
import { useSyncedLocalStorage } from "@/lib/use-local-storage-value";

export function MarketingFooter() {
  const t = useTranslations("Footer");
  const { data: session, status } = useSession();
  const [storedTheme, setStoredTheme] = useSyncedLocalStorage("instanpage-theme", "light");
  const theme: "light" | "dark" = storedTheme === "dark" ? "dark" : "light";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setStoredTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <Link href="/" className="brand" aria-label={t("brandLabel")}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="brand-logo brand-logo-light"
                src="/assets/logo/logo-dark.svg"
                alt="Instan[page]"
                width="480"
                height="107"
              />
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="brand-logo brand-logo-dark"
                src="/assets/logo/logo-light.svg"
                alt="Instan[page]"
                width="480"
                height="107"
              />
            </Link>
            <p>{t("intro")}</p>
          </div>
          <div className="footer-column">
            <h3>{t("colProduct")}</h3>
            <Link href="/fitur">{t("features")}</Link>
            <Link href="/template">{t("templates")}</Link>
            <Link href="/harga">{t("pricing")}</Link>
          </div>
          <div className="footer-column">
            <h3>{t("colNav")}</h3>
            <Link href="/tentang">{t("about")}</Link>
            {status === "authenticated" && session?.user ? (
              <NextLink href="/dashboard">{t("dashboard")}</NextLink>
            ) : status === "unauthenticated" ? (
              <>
                <Link href="/register">{t("register")}</Link>
                <Link href="/login">{t("login")}</Link>
              </>
            ) : null}
          </div>
          <div className="footer-column">
            <h3>{t("colHelp")}</h3>
            <Link href="/faq">{t("faq")}</Link>
            <Link href="/terms-of-service">{t("terms")}</Link>
            <Link href="/privacy-policy">{t("privacy")}</Link>
            <Link href="/kontak">{t("contact")}</Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>{t("copyright")}</span>
          <div className="footer-preferences">
            <span>{t("tagline")}</span>
            <button
              className="icon-btn"
              id="theme-toggle"
              type="button"
              onClick={toggleTheme}
              aria-label={t("toggleTheme")}
            >
              {theme === "dark" ? (
                <Sun className="w-4.5 h-4.5 text-amber-300" />
              ) : (
                <Moon className="w-4.5 h-4.5 text-slate-700" />
              )}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
