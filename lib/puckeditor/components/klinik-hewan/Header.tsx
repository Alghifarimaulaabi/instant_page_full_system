"use client";
import React, { useState } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";

// ==========================================================================
// HeaderNav — sticky top navigation with logo, phone, "Book Now" CTA,
// and a slide-in mobile menu (self-contained, no external app.js needed).
// ==========================================================================

type NavLinkItem = {
  label: string;
  href: string;
};

export type HeaderNavProps = {
  logoTextDark: string;
  logoTextHighlight: string;
  phoneNumber: string;
  phoneHref: string;
  bookNowLabel: string;
  bookNowHref: string;
  navLinks: NavLinkItem[];
};

export const headerComponents: Config["components"] = {
  HeaderNav: {
    label: "Header / Navigation",
    fields: {
      logoTextDark: { type: "text", label: "Logo Text (dark part)" },
      logoTextHighlight: { type: "text", label: "Logo Text (highlight part)" },
      phoneNumber: { type: "text", label: "Phone Number (display)" },
      phoneHref: { type: "text", label: "Phone Number (tel: link)" },
      bookNowLabel: { type: "text", label: "Book Now Button Label" },
      bookNowHref: { type: "text", label: "Book Now Button Link" },
      navLinks: {
        type: "array",
        label: "Navigation Links",
        arrayFields: {
          label: { type: "text", label: "Label" },
          href: { type: "text", label: "Link (e.g. #services)" },
        },
        getItemSummary: (item: NavLinkItem) => item.label || "Nav Link",
        defaultItemProps: { label: "Menu Item", href: "#" },
        max: 8,
      },
    },
    defaultProps: {
      logoTextDark: "Pet",
      logoTextHighlight: "Care",
      phoneNumber: "+62 231 23 2324",
      phoneHref: "tel:+62231232324",
      bookNowLabel: "Book Now",
      bookNowHref: "#book",
      navLinks: [
        { label: "Home", href: "#hero" },
        { label: "Services", href: "#services" },
        { label: "About Us", href: "#why-us" },
        { label: "Reviews", href: "#reviews" },
        { label: "Our Doctors", href: "#professionals" },
        { label: "Contact", href: "#footer" },
      ],
    },
    render: function HeaderNavRender({
      logoTextDark = "",
      logoTextHighlight = "",
      phoneNumber = "",
      phoneHref = "",
      bookNowLabel = "",
      bookNowHref = "",
      navLinks = [],
      puck,
      id,
    }: Partial<HeaderNavProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const [menuOpen, setMenuOpen] = useState(false);
      const componentId = id || puck?.id;

      return (
        <>
          <header className="main-header">
            <div className="header-container">
              <a href="#" className="logo">
                <svg
                  className="logo-icon"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <ellipse cx="12" cy="17" rx="5.5" ry="4.5" />
                  <ellipse cx="5.2" cy="10.5" rx="2.1" ry="2.7" transform="rotate(-25 5.2 10.5)" />
                  <ellipse cx="9.7" cy="6.3" rx="2.1" ry="2.8" transform="rotate(-8 9.7 6.3)" />
                  <ellipse cx="14.3" cy="6.3" rx="2.1" ry="2.8" transform="rotate(8 14.3 6.3)" />
                  <ellipse cx="18.8" cy="10.5" rx="2.1" ry="2.7" transform="rotate(25 18.8 10.5)" />
                </svg>
                <span className="logo-text">
                  <InlineText id={componentId} propName="logoTextDark" value={logoTextDark} tag="span" />
                  <InlineText id={componentId} propName="logoTextHighlight" value={logoTextHighlight} tag="span" className="logo-highlight" />
                </span>
              </a>

              <div className="header-right">
                <a href={phoneHref} className="phone-link">
                  <InlineText id={componentId} propName="phoneNumber" value={phoneNumber} tag="span" className="phone-number" />
                </a>
                <a className="btn btn-terracotta btn-book-now open-booking-modal" href={bookNowHref || "#book"}>
                  <InlineText id={componentId} propName="bookNowLabel" value={bookNowLabel} tag="span" />
                </a>
                <button
                  className="menu-toggle"
                  aria-label="Open Menu"
                  onClick={() => setMenuOpen(true)}
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="3" y1="12" x2="21" y2="12"></line>
                    <line x1="3" y1="6" x2="21" y2="6"></line>
                    <line x1="3" y1="18" x2="21" y2="18"></line>
                  </svg>
                </button>
              </div>
            </div>
          </header>

          <nav className={`mobile-nav${menuOpen ? " active" : ""}`}>
            <button className="close-menu" aria-label="Close Menu" onClick={() => setMenuOpen(false)}>
              &times;
            </button>
            <ul className="mobile-menu-links">
              {navLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="nav-link" onClick={() => setMenuOpen(false)}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-nav-footer">
              <p>Contact Us:</p>
              <a href={phoneHref} className="mobile-phone">{phoneNumber}</a>
            </div>
          </nav>
        </>
      );
    },
  },
};

