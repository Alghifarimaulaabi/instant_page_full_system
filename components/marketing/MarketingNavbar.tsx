"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";

export function MarketingNavbar() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [lang, setLang] = useState<"id" | "en">("id");

  useEffect(() => {
    const savedTheme = (localStorage.getItem("instanpage-theme") as "light" | "dark") || "light";
    const savedLang = (localStorage.getItem("instanpage-language") as "id" | "en") || "id";
    setTheme(savedTheme);
    setLang(savedLang);
    document.documentElement.setAttribute("data-theme", savedTheme);
    document.documentElement.setAttribute("data-language", savedLang);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("instanpage-theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const toggleLang = () => {
    const nextLang = lang === "id" ? "en" : "id";
    setLang(nextLang);
    localStorage.setItem("instanpage-language", nextLang);
    document.documentElement.setAttribute("data-language", nextLang);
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
        <Link href="/" className="brand" onClick={closeMenu} aria-label="Instanpage, kembali ke beranda">
          <img
            className="brand-logo brand-logo-light"
            src="/assets/logo/logo-light.svg"
            alt="Instan[page]"
            width="480"
            height="107"
          />
          <img
            className="brand-logo brand-logo-dark"
            src="/assets/logo/logo-dark.png"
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
            Tentang
          </Link>
          <Link
            href="/fitur"
            onClick={closeMenu}
            className={pathname === "/fitur" ? "active" : ""}
          >
            Fitur
          </Link>
          <Link
            href="/harga"
            onClick={closeMenu}
            className={pathname === "/harga" ? "active" : ""}
          >
            Harga
          </Link>
          <Link
            href="/faq"
            onClick={closeMenu}
            className={pathname === "/faq" ? "active" : ""}
          >
            FAQ
          </Link>
          {session?.user ? (
            <Link href="/dashboard" onClick={closeMenu} className="nav-cta">
              Dashboard
            </Link>
          ) : (
            <>
              <Link href="/login" onClick={closeMenu}>
                Masuk
              </Link>
              <Link href="/register" onClick={closeMenu} className="nav-cta">
                Daftar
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
            aria-label="Switch language"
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
            aria-label="Buka menu"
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
