"use client";
import React, { useState, useEffect } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveWhatsAppHref } from "@/lib/social-links";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";

type NavLinkItem = {
  label: string;
  href: string;
};

export type ModeNavbarProps = {
  logoText: string;
  navLinks: NavLinkItem[];
  cartCount: number;
  cartBadgeLabel: string;
  whatsappNumber: string;
  whatsappPrefillText: string;
};

export const navbarComponents: Config["components"] = {
  Mode_Navbar: {
    label: "👗 Navbar & Menu (MODE.)",
    fields: {
      logoText: { type: "text", label: "Logo / Nama Brand" },
      navLinks: {
        type: "array",
        label: "Menu Navigasi",
        arrayFields: {
          label: { type: "text", label: "Label Menu" },
          href: { type: "text", label: "Link Tujuan (contoh: #collection)" },
        },
        getItemSummary: (item: NavLinkItem) => item.label || "Nav Link",
        defaultItemProps: { label: "Menu", href: "#" },
      },
      cartCount: { type: "number", label: "Jumlah Item di Bag (Badge)" },
      cartBadgeLabel: { type: "text", label: "Tooltip / Label Bag" },
      whatsappNumber: { type: "text", label: "Nomor WhatsApp Order (+62)" },
      whatsappPrefillText: { type: "text", label: "Pesan Awal WhatsApp" },
    },
    defaultProps: {
      logoText: "MODE.",
      navLinks: [
        { label: "HOME", href: "#home" },
        { label: "COLLECTION", href: "#collection" },
        { label: "SHOP", href: "#shop" },
        { label: "ABOUT", href: "#about" },
        { label: "JOURNAL", href: "#lookbook" },
      ],
      cartCount: 2,
      cartBadgeLabel: "Shopping Bag (2 Items)",
      whatsappNumber: "6281234567890",
      whatsappPrefillText: "Halo MODE., saya ingin bertanya ketersediaan koleksi terbaru.",
    },
    render: function ModeNavbarRender({
      logoText = "MODE.",
      navLinks = [],
      cartCount = 2,
      whatsappNumber = "6281234567890",
      whatsappPrefillText = "Halo MODE.",
      puck,
      id,
    }: Partial<ModeNavbarProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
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

      const { socialWhatsapp } = useSiteSocial();
      const waLink = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propPhone: whatsappNumber,
        fallbackPhone: "6281234567890",
        prefillText: whatsappPrefillText || "Halo MODE.",
      });

      return (
        <header
          className={`mode-navbar sticky top-0 z-50 transition-all duration-300 ${
            scrolled
              ? "backdrop-blur-md shadow-xs border-b py-3"
              : "py-4.5"
          }`}
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            color: "var(--mode-text, #1A1918)",
            borderColor: "var(--mode-border, rgba(26,25,24,0.08))",
          }}
        >
          <div className="mode-container flex items-center justify-between gap-4">
            {/* 1. Brand Logo */}
            <div className="flex items-center">
              <a
                href="#home"
                className="mode-serif text-2xl sm:text-3xl font-bold tracking-[0.04em] uppercase text-inherit no-underline select-none"
                style={{
                  fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)",
                  color: "var(--mode-text, #1A1918)",
                }}
              >
                <InlineText id={componentId} propName="logoText" value={logoText} tag="span" />
              </a>
            </div>

            {/* 2. Desktop Navigation Center */}
            <nav className="hidden lg:flex items-center gap-7">
              {navLinks.map((item: NavLinkItem, idx: number) => {
                const isHome = idx === 0;
                return (
                  <a
                    key={idx}
                    href={item.href || "#"}
                    className="relative text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors duration-200 py-1"
                    style={{
                      color: isHome ? "var(--mode-text, #1A1918)" : "var(--mode-text-muted, rgba(26,25,24,0.7))",
                    }}
                  >
                    <span>{item.label}</span>
                    {isHome && (
                      <span
                        className="absolute bottom-0 left-0 w-full h-[1.5px] rounded-full"
                        style={{ backgroundColor: "var(--mode-text, #1A1918)" }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* 3. Right Utility Icons & Actions */}
            <div className="flex items-center gap-3 sm:gap-4.5">
              {/* Search Icon */}
              <a
                href="#shop"
                aria-label="Search Collection"
                className="p-1.5 text-inherit hover:opacity-70 transition-opacity"
                title="Cari Koleksi"
              >
                <Search className="w-4 h-4 stroke-[1.8]" />
              </a>

              {/* User / Profile Icon */}
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Member Account"
                className="p-1.5 text-inherit hover:opacity-70 transition-opacity"
                title="VIP Member Concierge"
              >
                <User className="w-4 h-4 stroke-[1.8]" />
              </a>

              {/* Shopping Bag with Counter Badge */}
              <a
                href="#shop"
                aria-label="Shopping Bag"
                className="relative p-1.5 text-inherit hover:opacity-70 transition-opacity"
                title="Lihat Keranjang Belanja"
              >
                <ShoppingBag className="w-4.5 h-4.5 stroke-[1.8]" />
                {cartCount > 0 && (
                  <span
                    className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center text-[9px] font-extrabold text-white"
                    style={{ backgroundColor: "var(--mode-secondary, #1A1918)" }}
                  >
                    {cartCount}
                  </span>
                )}
              </a>

              {/* Mobile Hamburger Toggle */}
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-1.5 text-inherit hover:opacity-70 transition-opacity"
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Mobile Drawer Menu */}
          {mobileMenuOpen && (
            <div
              className="lg:hidden border-t px-6 py-6 space-y-4"
              style={{
                backgroundColor: "var(--mode-bg, #F6F4F0)",
                borderColor: "var(--mode-border, rgba(26,25,24,0.1))",
              }}
            >
              <nav className="flex flex-col space-y-3">
                {navLinks.map((item: NavLinkItem, idx: number) => (
                  <a
                    key={idx}
                    href={item.href || "#"}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-xs font-bold tracking-[0.16em] uppercase py-1 border-b pb-2"
                    style={{
                      color: "var(--mode-text, #1A1918)",
                      borderColor: "var(--mode-border, rgba(26,25,24,0.06))",
                    }}
                  >
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="pt-2">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mode-btn-primary w-full text-center"
                >
                  Order via WhatsApp ↗
                </a>
              </div>
            </div>
          )}
        </header>
      );
    },
  },
};
