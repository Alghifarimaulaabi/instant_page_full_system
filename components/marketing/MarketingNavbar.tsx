"use client";

import React, { useState, useEffect } from "react";
import NextLink from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname, Link } from "@/i18n/routing";
import { useSession } from "next-auth/react";
import { Menu, X, Moon, Sun } from "lucide-react";
import { useSyncedLocalStorage } from "@/lib/use-local-storage-value";

export function MarketingNavbar() {
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { data: session, status } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [storedTheme, setStoredTheme] = useSyncedLocalStorage("instanpage-theme", "light");
  const theme: "light" | "dark" = storedTheme === "dark" ? "dark" : "light";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  // Terapkan data-language attribute berdasarkan locale saat ini
  useEffect(() => {
    document.documentElement.setAttribute("data-language", locale);
  }, [locale]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setStoredTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const toggleLang = () => {
    const nextLocale = locale === "id" ? "en" : "id";
    // Pertahankan path saat mengganti bahasa: /id/tentang → /en/tentang
    router.replace(pathname, { locale: nextLocale });
  };

  const toggleMenu = () => {
    const next = !isMenuOpen;
    setIsMenuOpen(next);
    if (next) {
      document.body.classList.add("menu-open");
    } else {
      document.body.classList.remove("menu-open");
    }
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
    document.body.classList.remove("menu-open");
  };

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Navigasi utama">
        <Link href="/" className="brand" onClick={closeMenu} aria-label={t("brandLabel")}>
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

        {/* Desktop Navigation Links */}
        <div className="nav-links desktop-nav" id="nav-links">
          <Link
            href="/tentang"
            onClick={closeMenu}
            className={pathname === "/tentang" || pathname === "/about" ? "active" : ""}
          >
            {t("about")}
          </Link>
          <Link
            href="/fitur"
            onClick={closeMenu}
            className={pathname === "/fitur" || pathname === "/features" ? "active" : ""}
          >
            {t("features")}
          </Link>
          <Link
            href="/template"
            onClick={closeMenu}
            className={pathname === "/template" || pathname === "/templates" ? "active" : ""}
          >
            {t("templates")}
          </Link>
          <Link
            href="/harga"
            onClick={closeMenu}
            className={pathname === "/harga" || pathname === "/pricing" ? "active" : ""}
          >
            {t("pricing")}
          </Link>
          <Link
            href="/faq"
            onClick={closeMenu}
            className={pathname === "/faq" ? "active" : ""}
          >
            {t("faq")}
          </Link>
          {status === "authenticated" && session?.user ? (
            <NextLink href="/dashboard" onClick={closeMenu} className="nav-cta">
              {t("dashboard")}
            </NextLink>
          ) : status === "unauthenticated" ? (
            <>
              <Link href="/login" onClick={closeMenu}>
                {t("login")}
              </Link>
              <Link href="/register" onClick={closeMenu} className="nav-cta">
                {t("register")}
              </Link>
            </>
          ) : null}
        </div>

        {/* Action Controls (Language, Theme, Menu Toggle) */}
        <div className="nav-actions">
          <button
            className="language-toggle"
            id="language-toggle"
            type="button"
            onClick={toggleLang}
            aria-label={t("switchLanguage")}
          >
            <span aria-hidden="true">ID</span>
            <span className="language-toggle-track">
              <i />
            </span>
            <span aria-hidden="true">EN</span>
          </button>
          <button
            className="icon-btn menu-toggle"
            id="menu-toggle"
            type="button"
            onClick={toggleMenu}
            aria-label={t("openMenu")}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <X className="w-5 h-5 text-current" />
            ) : (
              <Menu className="w-5 h-5 text-current" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Navigation Overlay */}
      <div className={`mobile-nav-overlay ${isMenuOpen ? "open" : ""}`} aria-hidden={!isMenuOpen}>
        <div className="mobile-nav-header">
          <Link href="/" className="brand" onClick={closeMenu} aria-label={t("brandLabel")}>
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
          <button
            type="button"
            className="icon-btn mobile-close-btn"
            onClick={closeMenu}
            aria-label="Tutup menu navigasi"
          >
            <X className="w-5 h-5 text-current" />
          </button>
        </div>

        <div className="mobile-nav-body">
          <div className="mobile-nav-links">
            <Link
              href="/tentang"
              onClick={closeMenu}
              className={`mobile-nav-item ${pathname === "/tentang" || pathname === "/about" ? "active" : ""}`}
            >
              <span>{t("about")}</span>
              <span className="mobile-arrow">→</span>
            </Link>
            <Link
              href="/fitur"
              onClick={closeMenu}
              className={`mobile-nav-item ${pathname === "/fitur" || pathname === "/features" ? "active" : ""}`}
            >
              <span>{t("features")}</span>
              <span className="mobile-arrow">→</span>
            </Link>
            <Link
              href="/template"
              onClick={closeMenu}
              className={`mobile-nav-item ${pathname === "/template" || pathname === "/templates" ? "active" : ""}`}
            >
              <span>{t("templates")}</span>
              <span className="mobile-arrow">→</span>
            </Link>
            <Link
              href="/harga"
              onClick={closeMenu}
              className={`mobile-nav-item ${pathname === "/harga" || pathname === "/pricing" ? "active" : ""}`}
            >
              <span>{t("pricing")}</span>
              <span className="mobile-arrow">→</span>
            </Link>
            <Link
              href="/faq"
              onClick={closeMenu}
              className={`mobile-nav-item ${pathname === "/faq" ? "active" : ""}`}
            >
              <span>{t("faq")}</span>
              <span className="mobile-arrow">→</span>
            </Link>
          </div>

          <div className="mobile-nav-auth">
            {status === "authenticated" && session?.user ? (
              <NextLink href="/dashboard" onClick={closeMenu} className="btn btn-primary mobile-cta-btn">
                {t("dashboard")}
              </NextLink>
            ) : status === "unauthenticated" ? (
              <>
                <Link href="/register" onClick={closeMenu} className="btn btn-primary mobile-cta-btn">
                  {t("register")}
                </Link>
                <Link href="/login" onClick={closeMenu} className="btn btn-secondary mobile-login-btn">
                  {t("login")}
                </Link>
              </>
            ) : null}
          </div>

          <div className="mobile-nav-footer">
            <div className="mobile-pref-group">
              <span className="mobile-pref-label">{t("switchLanguage")}</span>
              <button
                className="language-toggle"
                type="button"
                onClick={toggleLang}
                aria-label={t("switchLanguage")}
              >
                <span aria-hidden="true">ID</span>
                <span className="language-toggle-track">
                  <i />
                </span>
                <span aria-hidden="true">EN</span>
              </button>
            </div>

            <div className="mobile-pref-group">
              <span className="mobile-pref-label">Tema</span>
              <button
                className="icon-btn theme-toggle-btn"
                type="button"
                onClick={toggleTheme}
                aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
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
      </div>
    </header>
  );
}