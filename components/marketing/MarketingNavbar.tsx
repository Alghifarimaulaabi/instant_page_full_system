"use client";

import React, { useState, useEffect } from "react";
import NextLink from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { useRouter, usePathname, Link } from "@/i18n/routing";
import { useSession } from "next-auth/react";

export function MarketingNavbar() {
  const t = useTranslations("Navbar");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = (localStorage.getItem("instanpage-theme") as "light" | "dark") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
  }, []);

  // Terapkan data-language attribute berdasarkan locale saat ini
  useEffect(() => {
    document.documentElement.setAttribute("data-language", locale);
  }, [locale]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("instanpage-theme", nextTheme);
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
        <div className={`nav-links ${isMenuOpen ? "open" : ""}`} id="nav-links">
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
          {session?.user ? (
            <NextLink href="/dashboard" onClick={closeMenu} className="nav-cta">
              {t("dashboard")}
            </NextLink>
          ) : (
            <>
              <Link href="/login" onClick={closeMenu}>
                {t("login")}
              </Link>
              <Link href="/register" onClick={closeMenu} className="nav-cta">
                {t("register")}
              </Link>
            </>
          )}
        </div>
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
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
}