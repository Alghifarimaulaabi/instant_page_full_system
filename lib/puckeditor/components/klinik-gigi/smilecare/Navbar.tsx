// @ts-nocheck
"use client";
import React, { useState, useEffect } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Calendar, Menu, X } from "lucide-react";

type NavLinkItem = {
  label: string;
  href: string;
};

export type SmilecareNavbarProps = {
  logoText: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
};

export const navbarComponents: Config["components"] = {
  Smilecare_Navbar: {
    label: "🦷 Navbar (SmileCare)",
    fields: {
      logoText: { type: "text", label: "Nama / Logo Klinik" },
      navLinks: {
        type: "array",
        label: "Menu Navigasi",
        arrayFields: {
          label: { type: "text", label: "Label Menu" },
          href: { type: "text", label: "Link Tujuan (contoh: #services)" },
        },
        getItemSummary: (item: NavLinkItem) => item.label || "Menu Link",
        defaultItemProps: { label: "Menu Baru", href: "#" },
        max: 8,
      },
      ctaLabel: { type: "text", label: "Label Tombol Booking" },
      ctaHref: { type: "text", label: "Link Tombol Booking" },
    },
    defaultProps: {
      logoText: "SmileCare Dental Clinic",
      navLinks: [
        { label: "Home", href: "#home" },
        { label: "About", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Doctors", href: "#doctors" },
        { label: "Gallery", href: "#gallery" },
        { label: "FAQ", href: "#faq" },
      ],
      ctaLabel: "Book Appointment",
      ctaHref: "#appointment",
    },
    render: ({
      logoText,
      navLinks = [],
      ctaLabel,
      ctaHref,
      puck,
      id,
    }: any) => {
      const [scrolled, setScrolled] = useState(false);
      const [mobileOpen, setMobileOpen] = useState(false);
      const componentId = id || puck?.id;

      useEffect(() => {
        const handleScroll = () => {
          setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);

      return (
        <header
          className="sc-navbar sticky top-0 z-50 w-full transition-all duration-300"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: scrolled ? "var(--sc-bg, #f8f9ff)" : "var(--sc-bg, #f8f9ff)",
            borderBottom: "1px solid var(--sc-border, rgba(0,104,95,0.12))",
            paddingTop: scrolled ? "0.75rem" : "1rem",
            paddingBottom: scrolled ? "0.75rem" : "1rem",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between" style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            {/* Brand Logo */}
            <a href="#home" className="flex items-center gap-2 text-decoration-none group" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-md transition-transform group-hover:scale-105"
                style={{
                  width: "2.5rem",
                  height: "2.5rem",
                  borderRadius: "0.75rem",
                  backgroundColor: "var(--sc-primary, #00685f)",
                  color: "#ffffff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg
                  className="w-6 h-6"
                  style={{ width: "1.5rem", height: "1.5rem" }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 2C8.5 2 6 4.5 6 8c0 3 1.5 6 2.5 9 .7 2.1 1.8 4 3.5 4s2.8-1.9 3.5-4c1-3 2.5-6 2.5-9 0-3.5-2.5-6-6-6z" />
                  <path d="M9 8c.5 1 1.5 2 3 2s2.5-1 3-2" />
                </svg>
              </div>
              <span
                className="text-base sm:text-lg font-black tracking-tight"
                style={{
                  color: "var(--sc-primary, #00685f)",
                  fontWeight: 900,
                  fontSize: "1.125rem",
                }}
              >
                <InlineText id={componentId} propName="logoText" value={logoText} tag="span" />
              </span>
            </a>

            {/* Desktop Navigation Links */}
            <nav className="hidden md:flex items-center gap-6 text-sm font-semibold" style={{ gap: "1.5rem" }}>
              {navLinks.map((link: NavLinkItem, index: number) => (
                <a
                  key={index}
                  href={link.href}
                  className="transition-colors py-1 hover:opacity-80"
                  style={{
                    color: "var(--sc-text-muted, #576065)",
                    textDecoration: "none",
                    fontWeight: 600,
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Desktop CTA Action */}
            <div className="hidden md:flex items-center gap-3">
              <a
                href={ctaHref || "#appointment"}
                className="sc-btn-primary open-booking-modal"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  backgroundColor: "var(--sc-primary, #00685f)",
                  color: "#ffffff",
                  padding: "0.625rem 1.25rem",
                  borderRadius: "9999px",
                  fontWeight: 700,
                  fontSize: "0.875rem",
                  boxShadow: "0 4px 14px rgba(0, 104, 95, 0.2)",
                  textDecoration: "none",
                }}
              >
                <Calendar className="w-4 h-4" />
                <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
              </a>
            </div>

            {/* Mobile Burger Button */}
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl cursor-pointer"
              style={{
                color: "var(--sc-primary, #00685f)",
                backgroundColor: "var(--sc-primary-light, #e5eeff)",
                border: "none",
                borderRadius: "0.75rem",
                padding: "0.5rem",
              }}
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Slide-down Menu */}
          {mobileOpen && (
            <div
              className="md:hidden px-4 pt-3 pb-6 border-t space-y-3"
              style={{
                borderColor: "var(--sc-border, rgba(0,104,95,0.12))",
                backgroundColor: "var(--sc-bg, #f8f9ff)",
              }}
            >
              <div className="flex flex-col space-y-2">
                {navLinks.map((link: NavLinkItem, index: number) => (
                  <a
                    key={index}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 rounded-lg text-sm font-bold transition"
                    style={{
                      color: "var(--sc-text, #0b1c30)",
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="pt-2 border-t" style={{ borderColor: "var(--sc-border, rgba(0,104,95,0.12))" }}>
                <a
                  href={ctaHref || "#appointment"}
                  onClick={() => setMobileOpen(false)}
                  className="w-full inline-flex items-center justify-center gap-2 text-white py-3 rounded-full font-bold text-sm shadow-md open-booking-modal"
                  style={{
                    backgroundColor: "var(--sc-primary, #00685f)",
                    color: "#ffffff",
                    textDecoration: "none",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    borderRadius: "9999px",
                  }}
                >
                  <Calendar className="w-4 h-4" />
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
