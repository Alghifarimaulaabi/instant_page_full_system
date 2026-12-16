"use client";
import React, { useState, useEffect } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { ArrowRight, Menu, X, Video } from "lucide-react";

type NavLinkItem = {
  label: string;
  href: string;
};

export type WebitalkNavbarProps = {
  logoText: string;
  logoHighlight: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
};

export const navbarComponents: Config["components"] = {
  Webitalk_Navbar: {
    label: "🎓 Navbar & Navigasi (WebiTalk)",
    fields: {
      logoText: { type: "text", label: "Nama Brand Utama" },
      logoHighlight: { type: "text", label: "Teks Aksen Brand" },
      navLinks: {
        type: "array",
        label: "Menu Navigasi",
        arrayFields: {
          label: { type: "text", label: "Label Menu" },
          href: { type: "text", label: "Link Anchor (contoh: #agenda)" },
        },
        getItemSummary: (item: NavLinkItem) => item.label || "Menu",
        defaultItemProps: { label: "Menu", href: "#" },
      },
      ctaLabel: { type: "text", label: "Label Tombol CTA" },
      ctaHref: { type: "text", label: "Link Tombol CTA" },
    },
    defaultProps: {
      logoText: "Webi",
      logoHighlight: "Talk",
      navLinks: [
        { label: "Beranda", href: "#home" },
        { label: "Tentang Webinar", href: "#about" },
        { label: "Materi", href: "#syllabus" },
        { label: "Pembicara", href: "#speakers" },
        { label: "Agenda", href: "#agenda" },
        { label: "Benefit", href: "#benefits" },
        { label: "FAQ", href: "#faq" },
      ],
      ctaLabel: "Daftar Sekarang",
      ctaHref: "#pricing",
    },
    render: function WebitalkNavbarRender({
      logoText = "Webi",
      logoHighlight = "Talk",
      navLinks = [],
      ctaLabel = "Daftar Sekarang",
      ctaHref = "#pricing",
      puck,
      id,
    }: Partial<WebitalkNavbarProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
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
              ? "backdrop-blur-md shadow-lg border-b border-white/10 py-3.5"
              : "bg-transparent py-5"
          }`}
          style={{
            backgroundColor: scrolled ? "var(--wb-primary-hover, #0940B5)" : "transparent",
            color: "#FFFFFF",
          }}
        >
          <div className="wb-container flex items-center justify-between gap-6">
            {/* 1. Brand Logo */}
            <a
              href="#home"
              className="flex items-center gap-2.5 no-underline select-none group"
            >
              <div
                className="w-10 h-10 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-105 shadow-md"
                style={{
                  background: "linear-gradient(135deg, var(--wb-electric, #1060FD) 0%, var(--wb-cyan, #38BDF8) 100%)",
                  color: "#FFFFFF",
                  border: "1px solid rgba(255, 255, 255, 0.3)",
                }}
              >
                <Video className="w-5 h-5 fill-white/20 stroke-[2.2]" />
              </div>
              <div className="flex items-center text-xl font-extrabold tracking-tight text-white">
                <InlineText id={componentId} propName="logoText" value={logoText} tag="span" />
                <span className="wb-cyan-text">
                  <InlineText id={componentId} propName="logoHighlight" value={logoHighlight} tag="span" />
                </span>
              </div>
            </a>

            {/* 2. Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-white/90">
              {navLinks.map((link: NavLinkItem, idx: number) => (
                <a
                  key={idx}
                  href={link.href}
                  className="transition-colors hover:text-cyan-300 select-none"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* 3. Action CTA Button & Mobile Burger */}
            <div className="flex items-center gap-3">
              <a
                href={ctaHref}
                className="wb-btn-primary hidden sm:inline-flex text-sm py-2.5 px-6 group"
              >
                <span>
                  <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
                </span>
                <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover:translate-x-1" />
              </a>

              {/* Mobile Burger Trigger */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="md:hidden p-2 rounded-xl text-white hover:bg-white/10 transition-colors"
                aria-label="Toggle Navigation"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div
              className="md:hidden border-t border-white/10 backdrop-blur-xl px-6 py-6 space-y-4 shadow-2xl"
              style={{ backgroundColor: "var(--wb-primary-active, #0940B5)" }}
            >
              <nav className="flex flex-col space-y-3">
                {navLinks.map((link: NavLinkItem, idx: number) => (
                  <a
                    key={idx}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-base font-semibold text-white/90 hover:text-cyan-300 py-1 transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              <div className="pt-3 border-t border-white/10">
                <a
                  href={ctaHref}
                  onClick={() => setMobileMenuOpen(false)}
                  className="wb-btn-primary w-full text-center justify-center py-3 text-sm"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </header>
      );
    },
  },
};
