"use client";
import React, { useEffect, useState } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";

// ==========================================================================
// Navbar â€” fixed glass-pill navbar with mobile burger toggle.
// Uses original classes: navbar, nav-pill-menu, nav-link, btn-contact-us...
// (see styles/vetcare-theme.css). Scroll state adds the "scrolled" class,
// burger toggle adds "nav-open" on the navbar itself, matching script.js.
// ==========================================================================

type NavLinkItem = {
  label: string;
  href: string;
};

export type NavbarProps = {
  logoText: string;
  navLinks: NavLinkItem[];
  contactLabel: string;
  contactHref: string;
};

export const navbarComponents: Config["components"] = {
  Navbar: {
    label: "Navbar (Glass Pill)",
    fields: {
      logoText: { type: "text", label: "Logo Text" },
      navLinks: {
        type: "array",
        label: "Navigation Links",
        arrayFields: {
          label: { type: "text", label: "Label" },
          href: { type: "text", label: "Link (e.g. #about)" },
        },
        getItemSummary: (item: NavLinkItem) => item.label || "Nav Link",
        defaultItemProps: { label: "Menu Item", href: "#" },
        max: 8,
      },
      contactLabel: { type: "text", label: "Contact Button Label" },
      contactHref: { type: "text", label: "Contact Button Link" },
    },
    defaultProps: {
      logoText: "VetCare",
      navLinks: [
        { label: "Home", href: "#home" },
        { label: "About Us", href: "#about" },
        { label: "Gallery", href: "#gallery" },
        { label: "Service", href: "#service" },
      ],
      contactLabel: "Contact Us",
      contactHref: "#contact",
    },
    render: function VetcareNavbarRender({
      logoText = "",
      navLinks = [],
      contactLabel = "",
      contactHref = "",
      puck,
      id,
    }: Partial<NavbarProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const [scrolled, setScrolled] = useState(false);
      const [navOpen, setNavOpen] = useState(false);

      useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
      }, []);

      return (
        <nav
          className={`navbar${scrolled ? " scrolled" : ""}${navOpen ? " nav-open" : ""}`}
        >
          <div className="nav-left-group">
            <a href="#home" className="logo">
              <svg
                className="logo-icon"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 5.5A2.5 2.5 0 1 0 12 10.5 2.5 2.5 0 1 0 12 5.5Z" />
                <path d="M6 8A2 2 0 1 0 6 12 2 2 0 1 0 6 8Z" />
                <path d="M18 8A2 2 0 1 0 18 12 2 2 0 1 0 18 8Z" />
                <path d="M4 14.5A2 2 0 1 0 4 18.5 2 2 0 1 0 4 14.5Z" />
                <path d="M20 14.5A2 2 0 1 0 20 18.5 2 2 0 1 0 20 14.5Z" />
                <path d="M12 13c-3.5 0-6.5 2-6.5 5 0 1.5 1.5 2.5 3.5 2.5h6c2 0 3.5-1 3.5-2.5 0-3-3-5-6.5-5Z" />
              </svg>
              <InlineText id={componentId} propName="logoText" value={logoText} tag="span" />
            </a>

            <div className="nav-divider" />

            <div className="nav-pill-menu">
              {navLinks.map((link, i) => (
                <a
                  key={i}
                  href={link.href}
                  className={`nav-link${i === 0 ? " active" : ""}`}
                  onClick={() => setNavOpen(false)}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="nav-right-group">
            <a href={contactHref} className="btn-contact-us">
              <InlineText id={componentId} propName="contactLabel" value={contactLabel} tag="span" />
            </a>

            <button
              className="nav-toggle"
              aria-label="Toggle navigation menu"
              aria-expanded={navOpen}
              onClick={() => setNavOpen((v) => !v)}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
          </div>
        </nav>
      );
    },
  },
};


