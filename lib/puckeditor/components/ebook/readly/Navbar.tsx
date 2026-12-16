"use client";
import React, { useState, useEffect } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { BookOpen, ShoppingBag, Menu, X } from "lucide-react";

type NavLinkItem = {
  label: string;
  href: string;
};

export type ReadlyNavbarProps = {
  logoText: string;
  logoSubtext: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
};

export const navbarComponents: Config["components"] = {
  Readly_Navbar: {
    label: "📖 Navbar & Navigasi (Readly)",
    fields: {
      logoText: { type: "text", label: "Nama Brand Utama" },
      logoSubtext: { type: "text", label: "Sub-label Brand (EBOOKS)" },
      navLinks: {
        type: "array",
        label: "Menu Navigasi",
        arrayFields: {
          label: { type: "text", label: "Label Menu" },
          href: { type: "text", label: "Link Anchor (contoh: #pricing)" },
        },
        getItemSummary: (item: NavLinkItem) => item.label || "Menu",
        defaultItemProps: { label: "Menu", href: "#" },
      },
      ctaLabel: { type: "text", label: "Label Tombol CTA" },
      ctaHref: { type: "text", label: "Link Tombol CTA" },
    },
    defaultProps: {
      logoText: "Readly",
      logoSubtext: "EBOOKS",
      navLinks: [
        { label: "Beranda", href: "#home" },
        { label: "Tentang", href: "#problem-solution" },
        { label: "Daftar Isi", href: "#whats-inside" },
        { label: "Preview", href: "#preview" },
        { label: "Penulis", href: "#author" },
        { label: "Testimoni", href: "#testimonials" },
        { label: "Harga", href: "#pricing" },
      ],
      ctaLabel: "Dapatkan Ebook",
      ctaHref: "#pricing",
    },
    render: function ReadlyNavbarRender({
      logoText = "Readly",
      logoSubtext = "EBOOKS",
      navLinks = [],
      ctaLabel = "Dapatkan Ebook",
      ctaHref = "#pricing",
      puck,
      id,
    }: Partial<ReadlyNavbarProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
      const [scrolled, setScrolled] = useState(false);

      useEffect(() => {
        const handleScroll = () => {
          setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);

      return (
        <header
          className={`sticky top-0 z-50 transition-all duration-300 ${
            scrolled
              ? "bg-white/90 backdrop-blur-md shadow-xs border-b border-slate-200/80 py-3.5"
              : "bg-white/80 backdrop-blur-xs py-5"
          }`}
          style={{
            color: "var(--rd-text, #0F172A)",
          }}
        >
          <div className="rd-container flex items-center justify-between gap-6">
            {/* 1. Brand Logo */}
            <a
              href="#home"
              className="flex items-center gap-2.5 no-underline select-none group"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center transition-transform group-hover:scale-105"
                style={{
                  backgroundColor: "var(--rd-lavender-badge, #EEF2FF)",
                  color: "var(--rd-primary, #4F46E5)",
                  border: "1px solid rgba(79, 70, 229, 0.15)",
                }}
              >
                <BookOpen className="w-5 h-5 stroke-[2.2]" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-xl font-extrabold tracking-tight text-slate-900">
                  <InlineText id={componentId} propName="logoText" value={logoText} tag="span" />
                </span>
                <span className="text-[10px] font-bold tracking-[0.2em] text-indigo-600 uppercase mt-0.5">
                  <InlineText id={componentId} propName="logoSubtext" value={logoSubtext} tag="span" />
                </span>
              </div>
            </a>

            {/* 2. Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-7 lg:gap-8 text-sm font-medium text-slate-600">
              {navLinks.map((link: NavLinkItem, idx: number) => (
                <a
                  key={idx}
                  href={link.href}
                  className="transition-colors hover:text-indigo-600 select-none"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* 3. Action CTA Button & Mobile Burger */}
            <div className="flex items-center gap-3">
              <a
                href={ctaHref}
                className="rd-btn-primary hidden sm:inline-flex text-sm py-2.5 px-5"
              >
                <ShoppingBag className="w-4 h-4 stroke-[2.2]" />
                <span>
                  <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
                </span>
              </a>

              {/* Mobile Burger Trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden border-t border-slate-100 bg-white/98 backdrop-blur-lg px-6 py-6 space-y-4 shadow-xl">
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link: NavLinkItem, idx: number) => (
                  <a
                    key={idx}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-semibold text-slate-700 hover:text-indigo-600 py-1 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="pt-3 border-t border-slate-100">
                <a
                  href={ctaHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rd-btn-primary w-full text-center justify-center py-3 text-sm"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>{ctaLabel}</span>
                </a>
              </div>
            </div>
          )}
        </header>
      );
    },
  },
};
