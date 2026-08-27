"use client";

import React, { useState, useEffect } from "react";
import { Link } from "@/i18n/routing";
import { useTranslations } from "next-intl";
import { Moon, Sun } from "lucide-react";

export function MarketingFooter() {
  const t = useTranslations("Footer");
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = (localStorage.getItem("instanpage-theme") as "light" | "dark") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("instanpage-theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  return (
    <footer>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-intro">
            <Link href="/" className="brand" aria-label={t("brandLabel")}>
              <img
                className="brand-logo brand-logo-light"
                src="/assets/logo/logo-dark.svg"
                alt="Instan[page]"
                width="480"
                height="107"
              />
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
            <Link href="/register">{t("register")}</Link>
            <Link href="/login">{t("login")}</Link>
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
