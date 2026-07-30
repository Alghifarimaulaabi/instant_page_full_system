"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState<"ID" | "EN">("ID");
  const [activeMenu, setActiveMenu] = useState<string>("Tentang");

  const navLinks = [
    { label: "Tentang", href: "#tentang" },
    { label: "Fitur", href: "#fitur" },
    { label: "Template", href: "#template" },
    { label: "Harga", href: "#harga" },
  ];

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "ID" ? "EN" : "ID"));
  };

  return (
    <header className="sticky top-0 z-50 w-full pt-4 px-2 sm:2x-6 lg:px-8">
      {/* Floating Navbar Container */}
      <div className="mx-auto max-w-7xl">
        <nav
          className="relative flex h-[68px] md:h-[58px] items-center justify-between rounded-full bg-ip-surface/90 px-2 sm:px-6 backdrop-blur-md border border-ip-primary/10 shadow-sm transition-all duration-200"
          aria-label="Main Navigation"
        >
          {/* SECTION 1: LOGO (LEFT) */}
          <Link
            href="/"
            className="flex items-center gap-2.5 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ip-secondary"
            aria-label="Instanpage Homepage"
          >
            {/* Logo Icon */}
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ip-primary text-ip-surface shadow-xs">
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
              >
                <path
                  d="M13 2L3 14H12L11 22L21 10H12L13 2Z"
                  fill="currentColor"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            {/* Logo Text */}
            <span className="text-lg font-bold tracking-tight text-ip-primary">
              Instan<span className="text-ip-secondary">[page]</span>
            </span>
          </Link>

          {/* SECTION 2: NAVIGATION MENU (CENTER - DESKTOP ONLY) */}
          <ul className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => {
              const isActive = activeMenu === link.label;
              return (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => setActiveMenu(link.label)}
                    className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ip-secondary ${
                      isActive
                        ? "text-ip-primary font-semibold"
                        : "text-ip-muted hover:text-ip-primary"
                    }`}
                  >
                    {link.label}
                    {/* Active State Indicator Dot */}
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-ip-secondary rounded-full" />
                    )}
                  </Link>
                </li>
              );
            })}
            {/* Masuk Button */}
            <Link
              href="/login"
              className="px-3 py-2 text-sm font-medium text-ip-primary hover:text-ip-secondary transition-colors duration-200 rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ip-secondary"
            >
              Masuk
            </Link>

            {/* Button Daftar (Primary Pill Button) */}
            <Link
              href="/register"
              className="inline-flex h-11 items-center justify-center rounded-full bg-ip-primary px-6 text-sm font-semibold text-ip-surface transition-all duration-200 hover:bg-ip-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ip-secondary active:scale-[0.98] shadow-xs"
            >
              Daftar
            </Link>

          </ul>

          {/* SECTION 3: RIGHT SECTION (DESKTOP) */}
          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            {/* Language Switch Toggle */}
            <button
              type="button"
              onClick={toggleLanguage}
              aria-label={`Ganti bahasa. Bahasa saat ini: ${language}`}
              className="flex items-center justify-between min-h-[44px] cursor-pointer rounded-full bg-ip-bg p-1 text-xs font-semibold border border-ip-primary/10 hover:border-ip-primary/20 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ip-secondary"
            >
              <span
                className={`px-2 py-1 rounded-full transition-all duration-200 ${
                  language === "ID"
                    ? "bg-ip-surface text-ip-primary shadow-xs"
                    : "text-ip-muted"
                }`}
              >
                ID
              </span>
              <span
                className={`px-2 py-1 rounded-full transition-all duration-200 ${
                  language === "EN"
                    ? "bg-ip-surface text-ip-primary shadow-xs"
                    : "text-ip-muted"
                }`}
              >
                EN
              </span>
            </button>
          </div>

          {/* MOBILE HAMBURGER BUTTON */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-ip-primary hover:bg-ip-bg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ip-secondary"
              aria-expanded={isMobileMenuOpen}
              aria-label="Buka menu navigasi"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </nav>

        {/* MOBILE MENU DROPDOWN */}
        {isMobileMenuOpen && (
          <div className="mt-2 overflow-hidden rounded-3xl bg-ip-surface p-5 border border-ip-primary/10 shadow-lg md:hidden animate-in slide-in-from-top-2 duration-200">
            <ul className="flex flex-col gap-1 pb-4 border-b border-ip-bg">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    onClick={() => {
                      setActiveMenu(link.label);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`block py-2.5 px-4 rounded-xl text-base font-medium transition-colors ${
                      activeMenu === link.label
                        ? "bg-ip-bg text-ip-primary font-semibold"
                        : "text-ip-muted hover:text-ip-primary hover:bg-ip-bg/50"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Mobile Actions */}
            <div className="pt-4 flex flex-col gap-3">
              <div className="flex items-center justify-between px-2">
                <span className="text-sm font-medium text-ip-muted">Bahasa</span>
                <button
                  type="button"
                  onClick={toggleLanguage}
                  aria-label={`Ganti bahasa. Bahasa saat ini: ${language}`}
                  className="flex items-center min-h-[44px] cursor-pointer rounded-full bg-ip-bg p-1 text-xs font-semibold border border-ip-primary/10"
                >
                  <span
                    className={`px-3 py-1 rounded-full transition-all ${
                      language === "ID"
                        ? "bg-ip-surface text-ip-primary shadow-xs"
                        : "text-ip-muted"
                    }`}
                  >
                    ID
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full transition-all ${
                      language === "EN"
                        ? "bg-ip-surface text-ip-primary shadow-xs"
                        : "text-ip-muted"
                    }`}
                  >
                    EN
                  </span>
                </button>
              </div>

              <Link
                href="/login"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center text-sm font-semibold text-ip-primary border border-ip-primary/10 rounded-full hover:bg-ip-bg transition-colors"
              >
                Masuk
              </Link>

              <Link
                href="/register"
                onClick={() => setIsMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center justify-center text-sm font-semibold text-ip-surface bg-ip-primary rounded-full hover:bg-ip-primary/90 transition-colors shadow-xs"
              >
                Daftar
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}