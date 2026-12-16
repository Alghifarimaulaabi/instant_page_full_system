"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import {
  buildInstagramUrl,
  buildWhatsAppUrl,
  cleanInstagramUsername,
  formatWhatsAppDisplay,
} from "@/lib/social-links";

export type KlinikGigiFooterProps = {
  clinicName: string;
  tagline: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  copyrightText: string;
};

export const footerComponents: Config["components"] = {
  KlinikGigiFooter: {
    label: "🦷 Footer — Klinik Gigi",
    fields: {
      clinicName:    { type: "text", label: "Nama Klinik" },
      tagline:       { type: "text", label: "Tagline" },
      address:       { type: "textarea", label: "Alamat" },
      phone:         { type: "text", label: "Nomor Telepon" },
      email:         { type: "text", label: "Email" },
      hours:         { type: "text", label: "Jam Operasional" },
      copyrightText: { type: "text", label: "Teks Copyright" },
    },
    defaultProps: {
      clinicName:    "Klinik Gigi Sehat",
      tagline:       "Senyum Terbaik untuk Hari-hari Terbaik Anda.",
      address:       "Jl. Diponegoro No. 45, Jakarta Pusat 10310",
      phone:         "+62 21 1234 5678",
      email:         "info@klinikgigisehat.com",
      hours:         "Senin – Sabtu: 08.00 – 20.00",
      copyrightText: "© 2026 Klinik Gigi Sehat. All rights reserved.",
    },
    render: function KlinikGigiFooterRender({ clinicName = "", tagline = "", address = "", phone = "", email = "", hours = "", copyrightText = "", puck, id }: Partial<KlinikGigiFooterProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp, socialInstagram } = useSiteSocial();
      const waHref = buildWhatsAppUrl(socialWhatsapp);
      const igHref = buildInstagramUrl(socialInstagram);
      const igHandle = cleanInstagramUsername(socialInstagram);
      return (
      <footer style={{
        backgroundColor: "var(--theme-text, #065f46)", color: "var(--theme-surface, #d1fae5)",
        padding: "60px 60px 30px",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "40px", marginBottom: "48px",
        }}>
          <div>
            <h2 style={{ fontSize: "24px", fontWeight: 800, color: "#fff", margin: "0 0 12px" }}><InlineText id={componentId} propName="clinicName" value={clinicName} tag="span" /></h2>
            <p style={{ fontSize: "14px", lineHeight: 1.7, margin: "0 0 20px", opacity: 0.85, color: "var(--theme-surface, #d1fae5)" }}><InlineText id={componentId} propName="tagline" value={tagline} tag="span" multiline /></p>
          </div>
          <div>
            <h4 style={{ fontSize: "14px", fontWeight: 700, color: "var(--theme-primary, #6ee7b7)", textTransform: "uppercase", letterSpacing: "1px", margin: "0 0 16px" }}>Kontak</h4>
            <p style={{ fontSize: "14px", lineHeight: 1.9, margin: 0, opacity: 0.85, color: "var(--theme-surface, #d1fae5)" }}>
              📍 {address}<br />
              📞 {waHref ? (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "inherit", textDecoration: "underline" }}
                >
                  {formatWhatsAppDisplay(socialWhatsapp)}
                </a>
              ) : (
                phone
              )}<br />
              ✉️ {email}<br />
              🕐 {hours}
              {igHref && (
                <>
                  <br />
                  📸{" "}
                  <a
                    href={igHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: "inherit", textDecoration: "underline" }}
                  >
                    @{igHandle}
                  </a>
                </>
              )}
            </p>
          </div>
        </div>
        <div style={{
          borderTop: "1px solid rgba(255,255,255,0.15)",
          paddingTop: "24px", textAlign: "center",
          fontSize: "13px", opacity: 0.7, color: "var(--theme-surface, #d1fae5)"
        }}>
          <InlineText id={componentId} propName="copyrightText" value={copyrightText} tag="span" />
        </div>
      </footer>
      );
    },
  },
};

