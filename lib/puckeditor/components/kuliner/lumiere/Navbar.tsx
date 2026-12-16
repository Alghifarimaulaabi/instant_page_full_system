"use client";
import React, { useState, useEffect } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Menu, X } from "lucide-react";

// ==========================================================================
// Lumiere_Navbar — elegant dark navbar for café & resto.
// Transparent over the hero, turns solid glass-dark on scroll.
// Serif logo + letter-spaced uppercase nav + outlined "Reserve a Table" pill.
// ==========================================================================

type NavLinkItem = {
  label: string;
  href: string;
};

export type LumiereNavbarProps = {
  logoTitle: string;
  logoSubtitle: string;
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
};

export const navbarComponents: Config["components"] = {
  Lumiere_Navbar: {
    label: "☕ Navbar & Header (Lumière)",
    fields: {
      logoTitle: { type: "text", label: "Nama Brand (Logo Utama)" },
      logoSubtitle: { type: "text", label: "Sub-judul Brand (di bawah logo)" },
      navLinks: {
        type: "array",
        label: "Menu Navigasi",
        arrayFields: {
          label: { type: "text", label: "Label Menu" },
          href: { type: "text", label: "Link Tujuan (contoh: #menu)" },
        },
        getItemSummary: (item: NavLinkItem) => item.label || "Nav Link",
        defaultItemProps: { label: "Menu Item", href: "#" },
        max: 8,
      },
      ctaLabel: { type: "text", label: "Label Tombol Reservasi" },
      ctaHref: { type: "text", label: "Link Tombol Reservasi" },
    },
    defaultProps: {
      logoTitle: "LUMIÈRE",
      logoSubtitle: "CAFÉ & RESTO",
      navLinks: [
        { label: "Home", href: "#home" },
        { label: "Menu", href: "#menu" },
        { label: "About", href: "#about" },
        { label: "Gallery", href: "#gallery" },
        { label: "Reservation", href: "#reservation" },
        { label: "Contact", href: "#footer" },
      ],
      ctaLabel: "RESERVE A TABLE",
      ctaHref: "#reservation",
    },
    render: function LumiereNavbarRender({
      logoTitle = "",
      logoSubtitle = "",
      navLinks = [],
      ctaLabel = "",
      ctaHref = "",
      puck,
      id,
    }: Partial<LumiereNavbarProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const [scrolled, setScrolled] = useState(false);
      const [mobileOpen, setMobileOpen] = useState(false);
      const componentId = id || puck?.id;

      useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
      }, []);

      return (
        <header
          className="lm-navbar"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            zIndex: 100,
            backgroundColor: scrolled ? "color-mix(in srgb, var(--lm-bg, #0B1424) 92%, transparent)" : "transparent",
            backdropFilter: scrolled ? "blur(14px)" : "none",
            borderBottom: scrolled
              ? "1px solid var(--lm-border, rgba(242,235,221,0.12))"
              : "1px solid transparent",
            transition: "all 0.35s ease",
          }}
        >
          <div
            className="lm-navbar-inner"
            style={{
              maxWidth: "1280px",
              margin: "0 auto",
              padding: scrolled ? "0.9rem 2rem" : "1.4rem 2rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1.5rem",
              transition: "padding 0.35s ease",
            }}
          >
            {/* Brand — serif wordmark + letter-spaced subtitle */}
            <a
              href="#home"
              className="lm-logo"
              style={{
                display: "flex",
                flexDirection: "column",
                textDecoration: "none",
                lineHeight: 1.1,
              }}
            >
              <span
                style={{
                  fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                  fontSize: "1.45rem",
                  fontWeight: 600,
                  letterSpacing: "0.16em",
                  color: "var(--lm-cream, #F2EBDD)",
                }}
              >
                <InlineText id={componentId} propName="logoTitle" value={logoTitle} tag="span" />
              </span>
              <span
                style={{
                  fontSize: "0.58rem",
                  fontWeight: 500,
                  letterSpacing: "0.46em",
                  color: "var(--lm-gold, #C9A876)",
                  marginTop: "3px",
                  textTransform: "uppercase",
                }}
              >
                <InlineText id={componentId} propName="logoSubtitle" value={logoSubtitle} tag="span" />
              </span>
            </a>

            {/* Desktop nav links */}
            <nav
              className="lm-nav-links"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2rem",
              }}
            >
              {navLinks.map((link: NavLinkItem, i: number) => (
                <a
                  key={i}
                  href={link.href}
                  className="lm-nav-link"
                  style={{
                    fontSize: "0.66rem",
                    fontWeight: 500,
                    letterSpacing: "0.24em",
                    textTransform: "uppercase",
                    color: "var(--lm-cream-muted, rgba(242,235,221,0.72))",
                    textDecoration: "none",
                    padding: "0.4rem 0",
                    borderBottom: "1px solid transparent",
                    transition: "all 0.25s ease",
                    whiteSpace: "nowrap",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "var(--lm-cream, #F2EBDD)";
                    e.currentTarget.style.borderBottomColor = "var(--lm-gold, #C9A876)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "var(--lm-cream-muted, rgba(242,235,221,0.72))";
                    e.currentTarget.style.borderBottomColor = "transparent";
                  }}
                >
                  {link.label}
                </a>
              ))}
            </nav>

            {/* Reserve CTA — outlined pill */}
            <a
              href={ctaHref || "#reservation"}
              className="lm-btn-outline open-booking-modal"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.7rem 1.6rem",
                borderRadius: "999px",
                border: "1px solid var(--lm-border-strong, rgba(242,235,221,0.4))",
                fontSize: "0.64rem",
                fontWeight: 600,
                letterSpacing: "0.22em",
                textTransform: "uppercase",
                color: "var(--lm-cream, #F2EBDD)",
                textDecoration: "none",
                whiteSpace: "nowrap",
                transition: "all 0.3s ease",
                background: "transparent",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = "var(--lm-gold, #C9A876)";
                e.currentTarget.style.borderColor = "var(--lm-gold, #C9A876)";
                e.currentTarget.style.color = "var(--lm-bg, #0B1424)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = "transparent";
                e.currentTarget.style.borderColor = "var(--lm-border-strong, rgba(242,235,221,0.4))";
                e.currentTarget.style.color = "var(--lm-cream, #F2EBDD)";
              }}
            >
              <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
            </a>

            {/* Mobile hamburger */}
            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lm-menu-toggle"
              style={{
                display: "none",
                alignItems: "center",
                justifyContent: "center",
                width: "42px",
                height: "42px",
                borderRadius: "10px",
                border: "1px solid var(--lm-border, rgba(242,235,221,0.12))",
                background: "var(--lm-cream-06, rgba(242,235,221,0.06))",
                color: "var(--lm-cream, #F2EBDD)",
                cursor: "pointer",
              }}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile slide-down menu */}
          {mobileOpen && (
            <div
              className="lm-mobile-menu"
              style={{
                backgroundColor: "color-mix(in srgb, var(--lm-bg, #0B1424) 98%, transparent)",
                borderTop: "1px solid var(--lm-border, rgba(242,235,221,0.12))",
                padding: "1.25rem 2rem 1.75rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.35rem",
              }}
            >
              {navLinks.map((link: NavLinkItem, i: number) => (
                <a
                  key={i}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  style={{
                    fontSize: "0.78rem",
                    fontWeight: 500,
                    letterSpacing: "0.22em",
                    textTransform: "uppercase",
                    color: "var(--lm-cream-muted, rgba(242,235,221,0.72))",
                    textDecoration: "none",
                    padding: "0.7rem 0.5rem",
                    borderBottom: "1px solid var(--lm-border, rgba(242,235,221,0.08))",
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={ctaHref || "#reservation"}
                onClick={() => setMobileOpen(false)}
                className="lm-btn-gold"
                style={{
                  marginTop: "1rem",
                  display: "inline-flex",
                  justifyContent: "center",
                  alignItems: "center",
                  padding: "0.85rem 1.6rem",
                  borderRadius: "999px",
                  backgroundColor: "var(--lm-gold, #C9A876)",
                  color: "var(--lm-bg, #0B1424)",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.22em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                }}
              >
                {ctaLabel}
              </a>
            </div>
          )}
        </header>
      );
    },
  },
};