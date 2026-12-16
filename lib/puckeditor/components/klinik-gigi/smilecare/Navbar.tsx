"use client";
import React, { useState, useEffect } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Calendar, Menu, X, PhoneCall, MapPin } from "lucide-react";

type NavLinkItem = {
  label: string;
  href: string;
};

export type SmilecareNavbarProps = {
  topbarText: string;
  emergencyPhone: string;
  logoTitle: string;
  logoSubtitle: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
};

export const navbarComponents: Config["components"] = {
  Smilecare_Navbar: {
    label: "🦷 Navbar & Header (SmileCare)",
    fields: {
      topbarText: { type: "text", label: "Teks Info Bar Atas (Jam & Lokasi)" },
      emergencyPhone: { type: "text", label: "Nomor Hotline / Darurat" },
      logoTitle: { type: "text", label: "Nama Klinik (Utama)" },
      logoSubtitle: { type: "text", label: "Sub-judul / Spesialisasi Klinik" },
      navLinks: {
        type: "array",
        label: "Menu Navigasi",
        arrayFields: {
          label: { type: "text", label: "Label Menu" },
          href: { type: "text", label: "Link Tujuan (contoh: #layanan)" },
        },
        getItemSummary: (item: NavLinkItem) => item.label || "Menu Link",
        defaultItemProps: { label: "Menu Baru", href: "#" },
        max: 8,
      },
      ctaLabel: { type: "text", label: "Label Tombol Booking" },
      ctaHref: { type: "text", label: "Link Tombol Booking" },
    },
    defaultProps: {
      topbarText: "Kebayoran Baru, Jakarta Selatan • Buka Setiap Hari (08:00 - 20:00 WIB)",
      emergencyPhone: "0812-3456-7890",
      logoTitle: "SmileCare",
      logoSubtitle: "Dental & Implant Center",
      navLinks: [
        { label: "Beranda", href: "#home" },
        { label: "Keunggulan", href: "#about" },
        { label: "Layanan & Biaya", href: "#services" },
        { label: "Dokter Spesialis", href: "#doctors" },
        { label: "Fasilitas", href: "#gallery" },
        { label: "FAQ", href: "#faq" },
      ],
      ctaLabel: "Reservasi Jadwal",
      ctaHref: "#appointment",
    },
    render: function SmilecareNavbarRender({
      topbarText = "",
      emergencyPhone = "",
      logoTitle = "",
      logoSubtitle = "",
      navLinks = [],
      ctaLabel = "",
      ctaHref = "",
      puck,
      id,
    }: Partial<SmilecareNavbarProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const [scrolled, setScrolled] = useState(false);
      const [mobileOpen, setMobileOpen] = useState(false);
      const componentId = id || puck?.id;

      useEffect(() => {
        const handleScroll = () => {
          setScrolled(window.scrollY > 15);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);

      return (
        <header className="sticky top-0 z-50 w-full transition-all duration-300">
          {/* Top Micro-Bar for Clinic Hours & Emergency Contact */}
          <div
            className="hidden sm:block text-xs py-1.5 border-b transition-colors"
            style={{
              backgroundColor: "var(--sc-bg-alt, #f1f5f9)",
              borderColor: "var(--sc-border, #e2e8f0)",
              color: "var(--sc-text-muted, #64748b)",
            }}
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1.5 font-medium">
                  <MapPin className="w-3.5 h-3.5" style={{ color: "var(--sc-primary, #00685f)" }} />
                  <InlineText id={componentId} propName="topbarText" value={topbarText} tag="span" />
                </div>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={`tel:${(emergencyPhone || "081234567890").replace(/\D/g, "")}`}
                  className="flex items-center gap-1.5 font-semibold hover:underline"
                  style={{ color: "var(--sc-primary, #00685f)", textDecoration: "none" }}
                >
                  <PhoneCall className="w-3 h-3" />
                  <span>Hotline: <InlineText id={componentId} propName="emergencyPhone" value={emergencyPhone} tag="span" /></span>
                </a>
              </div>
            </div>
          </div>

          {/* Main Navigation Bar */}
          <div
            className="sc-navbar transition-all duration-300"
            style={{
              backgroundColor: "var(--sc-card-bg, rgba(255, 255, 255, 0.96))",
              backdropFilter: "blur(12px)",
              borderBottom: "1px solid var(--sc-border, #e2e8f0)",
              paddingTop: scrolled ? "0.625rem" : "0.875rem",
              paddingBottom: scrolled ? "0.625rem" : "0.875rem",
            }}
          >
            <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between">
              {/* Brand Identity */}
              <a href="#home" className="flex items-center gap-2.5 text-decoration-none group" style={{ textDecoration: "none" }}>
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shadow-xs transition-transform group-hover:scale-105"
                  style={{
                    backgroundColor: "var(--sc-primary, #00685f)",
                    color: "#ffffff",
                  }}
                >
                  <svg
                    className="w-5 h-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2C8.5 2 6 4.5 6 8c0 3 1.5 6 2.5 9 .7 2.1 1.8 4 3.5 4s2.8-1.9 3.5-4c1-3 2.5-6 2.5-9 0-3.5-2.5-6-6-6z" />
                    <path d="M9 8c.5 1 1.5 2 3 2s2.5-1 3-2" />
                  </svg>
                </div>
                <div className="flex flex-col text-left">
                  <span
                    className="text-base sm:text-lg font-black tracking-tight leading-none"
                    style={{ color: "var(--sc-text, #0f172a)", fontWeight: 900 }}
                  >
                    <InlineText id={componentId} propName="logoTitle" value={logoTitle} tag="span" />
                  </span>
                  <span
                    className="text-[11px] font-semibold tracking-wide uppercase"
                    style={{ color: "var(--sc-primary, #00685f)", marginTop: "2px" }}
                  >
                    <InlineText id={componentId} propName="logoSubtitle" value={logoSubtitle} tag="span" />
                  </span>
                </div>
              </a>

              {/* Desktop Navigation Links */}
              <nav className="flex items-center gap-6 text-sm font-semibold">
                {navLinks.map((link: NavLinkItem, index: number) => (
                  <a
                    key={index}
                    href={link.href}
                    className="transition-colors py-1"
                    style={{
                      color: "var(--sc-text-variant, #334155)",
                      textDecoration: "none",
                      fontWeight: 600,
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </nav>

              {/* Desktop CTA Button */}
              <div className="flex items-center gap-3">
                <a
                  href={ctaHref || "#appointment"}
                  className="sc-btn-primary open-booking-modal"
                >
                  <Calendar className="w-4 h-4" />
                  <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
                </a>
              </div>

              {/* Mobile Hamburger Toggle — hidden in editor canvas */}
              <button
                type="button"
                onClick={() => setMobileOpen(!mobileOpen)}
                className="hidden p-2 rounded-lg cursor-pointer"
                style={{
                  color: "var(--sc-primary, #00685f)",
                  backgroundColor: "var(--sc-primary-light, #e6f6f4)",
                  border: "1px solid var(--sc-border-brand, rgba(0,104,95,0.16))",
                }}
                aria-label="Toggle mobile menu"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

            {/* Mobile Slide-Down Menu */}
            {mobileOpen && (
              <div
                className="md:hidden px-4 pt-3 pb-5 mt-2 border-t space-y-3 shadow-lg"
                style={{
                  borderColor: "var(--sc-border, #e2e8f0)",
                  backgroundColor: "var(--sc-card-bg, #ffffff)",
                }}
              >
                <div className="flex flex-col space-y-1">
                  {navLinks.map((link: NavLinkItem, index: number) => (
                    <a
                      key={index}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="px-3 py-2 rounded-lg text-sm font-semibold transition"
                      style={{
                        color: "var(--sc-text, #0f172a)",
                        textDecoration: "none",
                      }}
                    >
                      {link.label}
                    </a>
                  ))}
                </div>
                <div className="pt-2 border-t" style={{ borderColor: "var(--sc-border, #e2e8f0)" }}>
                  <a
                    href={ctaHref || "#appointment"}
                    onClick={() => setMobileOpen(false)}
                    className="w-full sc-btn-primary open-booking-modal"
                    style={{ width: "100%" }}
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{ctaLabel}</span>
                  </a>
                </div>
              </div>
            )}
          </div>
        </header>
      );
    },
  },
};
