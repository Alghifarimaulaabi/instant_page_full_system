// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { MapPin, Clock, MessageSquare } from "lucide-react";

type FooterLink = {
  label: string;
  href: string;
};

export type SmilecareFooterProps = {
  brandName: string;
  brandDescription: string;
  copyrightText: string;
  address: string;
  operatingHours: string;
  quickLinks: FooterLink[];
  whatsappText: string;
  whatsappHref: string;
};

export const footerComponents: Config["components"] = {
  Smilecare_Footer: {
    label: "🦷 Footer (SmileCare)",
    fields: {
      brandName: { type: "text", label: "Nama Brand / Klinik" },
      brandDescription: { type: "textarea", label: "Deskripsi Singkat Footer" },
      copyrightText: { type: "text", label: "Teks Hak Cipta (Copyright)" },
      address: { type: "text", label: "Alamat Klinik" },
      operatingHours: { type: "textarea", label: "Jam Operasional" },
      quickLinks: {
        type: "array",
        label: "Tautan Cepat (Quick Links)",
        arrayFields: {
          label: { type: "text", label: "Label Link" },
          href: { type: "text", label: "URL Link" },
        },
        getItemSummary: (item: FooterLink) => item.label || "Link",
      },
      whatsappText: { type: "text", label: "Label WhatsApp Support" },
      whatsappHref: { type: "text", label: "Link / Nomor WhatsApp" },
    },
    defaultProps: {
      brandName: "SmileCare Dental Clinic",
      brandDescription:
        "Providing premium, world-class compassionate dental care and aesthetic smile makeover for the whole family.",
      copyrightText: "© 2026 SmileCare Dental Clinic. All rights reserved.",
      address: "Jl. Kesehatan Medika No. 123, Jakarta Selatan",
      operatingHours: "Senin - Jumat: 08:00 - 20:00 WIB\nSabtu: 09:00 - 16:00 WIB",
      quickLinks: [
        { label: "Home", href: "#home" },
        { label: "About Us", href: "#about" },
        { label: "Services", href: "#services" },
        { label: "Our Doctors", href: "#doctors" },
        { label: "Patient FAQ", href: "#faq" },
      ],
      whatsappText: "Konsultasi WhatsApp 24/7",
      whatsappHref: "https://wa.me/6281234567890",
    },
    render: ({
      brandName,
      brandDescription,
      copyrightText,
      address,
      operatingHours,
      quickLinks = [],
      whatsappText,
      whatsappHref,
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <footer
          className="sc-footer pt-14 pb-8 border-t"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-footer-bg, #dbe4ea)",
            color: "var(--sc-text, #0b1c30)",
            borderColor: "var(--sc-border, rgba(0,104,95,0.15))",
            paddingTop: "3.5rem",
            paddingBottom: "2rem",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div
              className="grid grid-cols-1 md:grid-cols-4 gap-10 pb-12 border-b"
              style={{
                display: "grid",
                gap: "2.5rem",
                paddingBottom: "3rem",
                borderColor: "var(--sc-border, rgba(0,104,95,0.15))",
              }}
            >
              {/* Column 1: Brand Info */}
              <div className="md:col-span-1 space-y-4" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
                <div className="flex items-center gap-2" style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center text-white"
                    style={{
                      width: "2rem",
                      height: "2rem",
                      borderRadius: "0.5rem",
                      backgroundColor: "var(--sc-primary, #00685f)",
                      color: "#ffffff",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      className="w-5 h-5"
                      style={{ width: "1.25rem", height: "1.25rem" }}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M12 2C8.5 2 6 4.5 6 8c0 3 1.5 6 2.5 9 .7 2.1 1.8 4 3.5 4s2.8-1.9 3.5-4c1-3 2.5-6 2.5-9 0-3.5-2.5-6-6-6z" />
                    </svg>
                  </div>
                  <span
                    className="font-black text-base"
                    style={{ color: "var(--sc-primary, #00685f)", fontWeight: 900 }}
                  >
                    <InlineText id={componentId} propName="brandName" value={brandName} tag="span" />
                  </span>
                </div>
                <p
                  className="text-xs leading-relaxed"
                  style={{ color: "var(--sc-text-muted, #576065)", margin: 0, lineHeight: 1.6 }}
                >
                  <InlineText
                    id={componentId}
                    propName="brandDescription"
                    value={brandDescription}
                    tag="span"
                    multiline
                  />
                </p>
              </div>

              {/* Column 2: Visit Us */}
              <div className="space-y-3" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <h4 className="font-extrabold text-sm" style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 800, margin: 0 }}>
                  Kunjungi Klinik
                </h4>
                <div className="space-y-2.5 text-xs" style={{ display: "flex", flexDirection: "column", gap: "0.625rem", color: "var(--sc-text-muted, #576065)" }}>
                  <div className="flex items-start gap-2" style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                    <MapPin className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--sc-primary, #00685f)" }} />
                    <InlineText id={componentId} propName="address" value={address} tag="span" />
                  </div>
                  <div className="flex items-start gap-2" style={{ display: "flex", alignItems: "flex-start", gap: "0.5rem" }}>
                    <Clock className="w-4 h-4 shrink-0 mt-0.5" style={{ color: "var(--sc-primary, #00685f)" }} />
                    <div className="whitespace-pre-line leading-relaxed">
                      <InlineText
                        id={componentId}
                        propName="operatingHours"
                        value={operatingHours}
                        tag="span"
                        multiline
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 3: Quick Links */}
              <div className="space-y-3" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <h4 className="font-extrabold text-sm" style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 800, margin: 0 }}>
                  Menu Cepat
                </h4>
                <ul className="space-y-2 text-xs" style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem", color: "var(--sc-text-muted, #576065)" }}>
                  {quickLinks.map((link: FooterLink, idx: number) => (
                    <li key={idx}>
                      <a href={link.href} className="hover:opacity-80 transition-colors" style={{ textDecoration: "none", color: "inherit" }}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Column 4: Contact & Social */}
              <div className="space-y-3" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                <h4 className="font-extrabold text-sm" style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 800, margin: 0 }}>
                  Hubungi Kami
                </h4>
                <div className="space-y-2.5 text-xs">
                  <a
                    href={whatsappHref || "#"}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl font-bold transition"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                      padding: "0.5rem 0.875rem",
                      borderRadius: "0.75rem",
                      backgroundColor: "rgba(37, 211, 102, 0.15)",
                      color: "#128C7E",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    <MessageSquare className="w-4 h-4" style={{ color: "#25D366" }} />
                    <InlineText
                      id={componentId}
                      propName="whatsappText"
                      value={whatsappText}
                      tag="span"
                    />
                  </a>
                </div>
              </div>
            </div>

            {/* Copyright Bottom Bar */}
            <div className="pt-6 text-center text-xs font-medium" style={{ paddingTop: "1.5rem", textAlign: "center", color: "var(--sc-text-muted, #576065)" }}>
              <InlineText
                id={componentId}
                propName="copyrightText"
                value={copyrightText}
                tag="p"
              />
            </div>
          </div>
        </footer>
      );
    },
  },
};
