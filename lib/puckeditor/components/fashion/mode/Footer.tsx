"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useEditorContext } from "@/lib/puckeditor/EditorContext";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import {
  formatWhatsAppDisplay,
  normalizeWhatsAppDigits,
  resolveInstagramHref,
  resolveWhatsAppHref,
} from "@/lib/social-links";
import { Mail, Phone, MapPin } from "lucide-react";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export type ModeFooterProps = {
  brandName: string;
  tagline: string;
  atelierAddress: string;
  whatsappNumber: string;
  emailAddress: string;
  operatingHours: string;
  copyrightText: string;
  newsletterHeading: string;
  newsletterSubtext: string;
};

export const footerComponents: Config["components"] = {
  Mode_Footer: {
    label: "👗 Footer & Atelier Contact (MODE.)",
    fields: {
      brandName: { type: "text", label: "Nama Brand (Logo)" },
      tagline: { type: "text", label: "Tagline / Slogan Brand" },
      atelierAddress: { type: "text", label: "Alamat Atelier / Boutique" },
      whatsappNumber: { type: "text", label: "WhatsApp Concierge (+62)" },
      emailAddress: { type: "text", label: "Email Layanan Pelanggan" },
      operatingHours: { type: "text", label: "Jam Operasional" },
      copyrightText: { type: "text", label: "Hak Cipta (Copyright)" },
      newsletterHeading: { type: "text", label: "Judul Newsletter VIP" },
      newsletterSubtext: { type: "text", label: "Subtext Newsletter VIP" },
    },
    defaultProps: {
      brandName: "MODE.",
      tagline: "Timeless style crafted for confidence.",
      atelierAddress: "Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan",
      whatsappNumber: "6281234567890",
      emailAddress: "concierge@mode-atelier.com",
      operatingHours: "Senin – Minggu: 10:00 – 21:00 WIB",
      copyrightText: "© 2026 MODE. All rights reserved.",
      newsletterHeading: "Join the Atelier Private Society",
      newsletterSubtext: "Dapatkan undangan eksklusif private viewing, rilis katalog rahasia, dan diskon drop perdana langsung ke inbox Anda.",
    },
    render: function ModeFooterRender({
      brandName = "MODE.",
      tagline = "Timeless style crafted...",
      atelierAddress = "Jl. Senopati No. 42...",
      whatsappNumber = "6281234567890",
      emailAddress = "concierge@mode-atelier.com",
      operatingHours = "Senin – Minggu...",
      copyrightText = "© 2026 MODE. All rights reserved.",
      newsletterHeading = "Join the Atelier Private Society",
      newsletterSubtext = "Dapatkan undangan eksklusif...",
      puck,
      id,
    }: Partial<ModeFooterProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { isEditing } = useEditorContext();
      const { socialWhatsapp, socialInstagram } = useSiteSocial();
      const waLink = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propPhone: whatsappNumber,
        fallbackPhone: "6281234567890",
        prefillText: "Halo MODE. saya ingin berkonsultasi dengan stylist.",
      });
      const resolvedInstagramHref = resolveInstagramHref({
        siteInstagram: socialInstagram,
        fallbackHref: "https://instagram.com",
      });
      const hasSiteWa = Boolean(normalizeWhatsAppDigits(socialWhatsapp));

      return (
        <footer
          id="footer"
          className="relative pt-16 sm:pt-24 pb-12 overflow-hidden border-t"
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            borderColor: "var(--mode-border, rgba(26,25,24,0.1))",
            color: "var(--mode-text, #1A1918)",
          }}
        >
          {/* Subtle giant typographic watermark background */}
          <div
            className="absolute bottom-6 left-1/2 -translate-x-1/2 select-none pointer-events-none opacity-[0.035] mode-serif text-[18vw] font-black leading-none uppercase tracking-widest"
            style={{
              fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)",
              color: "var(--mode-text, #1A1918)",
            }}
          >
            {brandName}
          </div>

          <div className="mode-container relative z-10 space-y-16 sm:space-y-20">
            {/* Top Newsletter Card */}
            <div
              className="rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-8 shadow-xs"
              style={{
                backgroundColor: "var(--mode-surface, #FFFFFF)",
                border: "1px solid var(--mode-border, rgba(26,25,24,0.08))",
              }}
            >
              <div className="space-y-2 max-w-xl text-center md:text-left">
                <span className="text-[10px] font-bold tracking-[0.24em] uppercase" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                  VIP NEWSLETTER
                </span>
                <h3
                  className="mode-serif text-2xl sm:text-3xl font-normal leading-tight"
                  style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                >
                  <InlineText id={componentId} propName="newsletterHeading" value={newsletterHeading} tag="span" />
                </h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.70))" }}>
                  <InlineText id={componentId} propName="newsletterSubtext" value={newsletterSubtext} tag="span" />
                </p>
              </div>

              {/* Form Subscribe Input */}
              <div className="w-full md:w-auto flex flex-col sm:flex-row items-center gap-3">
                <input
                  type="email"
                  placeholder="Masukkan email Anda..."
                  className="w-full sm:w-80 px-5 py-3.5 text-xs rounded-none border outline-hidden transition"
                  style={{
                    backgroundColor: "var(--mode-bg, #F6F4F0)",
                    borderColor: "var(--mode-border, rgba(26,25,24,0.2))",
                    color: "var(--mode-text, #1A1918)",
                  }}
                />
                <button
                  type="button"
                  className="mode-btn-primary w-full sm:w-auto shrink-0 shadow-md"
                >
                  SUBSCRIBE
                </button>
              </div>
            </div>

            {/* Middle Main Footer Links & Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
              {/* Brand Column (4 col) */}
              <div className="lg:col-span-4 space-y-4">
                <a
                  href="#home"
                  className="mode-serif text-3xl font-bold tracking-[0.04em] uppercase text-inherit no-underline"
                  style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                >
                  <InlineText id={componentId} propName="brandName" value={brandName} tag="span" />
                </a>
                <p className="text-xs leading-relaxed max-w-sm" style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.70))" }}>
                  <InlineText id={componentId} propName="tagline" value={tagline} tag="span" multiline />
                </p>
                <div className="pt-2 flex items-center gap-3">
                  <a
                    href={resolvedInstagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full border flex items-center justify-center transition-opacity hover:opacity-80"
                    style={{
                      borderColor: "var(--mode-border, rgba(26,25,24,0.15))",
                      color: "var(--mode-text, #1A1918)",
                    }}
                    aria-label="Instagram"
                  >
                    <InstagramIcon className="w-4 h-4" />
                  </a>
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-full border flex items-center justify-center transition-opacity hover:opacity-80"
                    style={{
                      borderColor: "var(--mode-border, rgba(26,25,24,0.15))",
                      color: "var(--mode-text, #1A1918)",
                    }}
                    aria-label="WhatsApp"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${emailAddress}`}
                    className="w-9 h-9 rounded-full border flex items-center justify-center transition-opacity hover:opacity-80"
                    style={{
                      borderColor: "var(--mode-border, rgba(26,25,24,0.15))",
                      color: "var(--mode-text, #1A1918)",
                    }}
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Navigation Links (2 col) */}
              <div className="lg:col-span-2 space-y-3">
                <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: "var(--mode-text, #1A1918)" }}>
                  COLLECTION
                </h4>
                <ul className="space-y-2 text-xs list-none p-0 m-0" style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.70))" }}>
                  <li><a href="#collection" className="hover:underline">Outerwear</a></li>
                  <li><a href="#collection" className="hover:underline">Knitwear</a></li>
                  <li><a href="#collection" className="hover:underline">Trousers</a></li>
                  <li><a href="#collection" className="hover:underline">Leather Goods</a></li>
                  <li><a href="#lookbook" className="hover:underline">Lookbook Vol. 04</a></li>
                </ul>
              </div>

              {/* Client Concierge (3 col) */}
              <div className="lg:col-span-3 space-y-3">
                <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: "var(--mode-text, #1A1918)" }}>
                  CLIENT SERVICES
                </h4>
                <ul className="space-y-2 text-xs list-none p-0 m-0" style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.70))" }}>
                  <li><a href={waLink} target="_blank" rel="noopener noreferrer" className="hover:underline">Personal Stylist Consultation</a></li>
                  <li><a href={waLink} target="_blank" rel="noopener noreferrer" className="hover:underline">Bespoke Fitting & Tailoring</a></li>
                  <li><a href={waLink} target="_blank" rel="noopener noreferrer" className="hover:underline">Complimentary Express Delivery</a></li>
                  <li><a href={waLink} target="_blank" rel="noopener noreferrer" className="hover:underline">Size & Measurement Guide</a></li>
                  <li><a href={waLink} target="_blank" rel="noopener noreferrer" className="hover:underline">Care Instructions & Fabric Guide</a></li>
                </ul>
              </div>

              {/* Atelier Address & Hours (3 col) */}
              <div className="lg:col-span-3 space-y-3">
                <h4 className="text-[11px] font-bold tracking-[0.2em] uppercase" style={{ color: "var(--mode-text, #1A1918)" }}>
                  ATELIER BOUTIQUE
                </h4>
                <div className="space-y-2 text-xs" style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.70))" }}>
                  <div className="flex items-start gap-2">
                    <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: "var(--mode-primary, #B38B6D)" }} />
                    <p><InlineText id={componentId} propName="atelierAddress" value={atelierAddress} tag="span" multiline /></p>
                  </div>
                  <div className="flex items-center gap-2 pt-1">
                    <Phone className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--mode-primary, #B38B6D)" }} />
                    <a href={waLink} target="_blank" rel="noopener noreferrer" className="font-medium hover:underline">
                      {!isEditing && hasSiteWa ? (
                        <span>{formatWhatsAppDisplay(socialWhatsapp)}</span>
                      ) : (
                        <InlineText id={componentId} propName="whatsappNumber" value={whatsappNumber} tag="span" />
                      )}
                    </a>
                  </div>
                  <p className="text-[11px] pt-1" style={{ color: "var(--mode-text-subtle, rgba(26,25,24,0.50))" }}>
                    <InlineText id={componentId} propName="operatingHours" value={operatingHours} tag="span" />
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Copyright Bar */}
            <div
              className="pt-8 border-t flex flex-col sm:flex-row items-center justify-between gap-4 text-xs"
              style={{
                borderColor: "var(--mode-border, rgba(26,25,24,0.08))",
                color: "var(--mode-text-subtle, rgba(26,25,24,0.50))",
              }}
            >
              <p>
                <InlineText id={componentId} propName="copyrightText" value={copyrightText} tag="span" />
              </p>
              <div className="flex items-center gap-6 text-[11px] uppercase tracking-wider">
                <a href="#privacy" className="hover:underline">Privacy Policy</a>
                <a href="#terms" className="hover:underline">Terms of Service</a>
                <a href="#home" className="hover:underline font-bold flex items-center gap-1" style={{ color: "var(--mode-text, #1A1918)" }}>
                  Back to Top ↑
                </a>
              </div>
            </div>
          </div>
        </footer>
      );
    },
  },
};
