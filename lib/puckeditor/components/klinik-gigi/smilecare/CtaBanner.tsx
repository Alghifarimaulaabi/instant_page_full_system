"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveWhatsAppHref } from "@/lib/social-links";
import { Calendar, PhoneCall, CheckCircle2, Sparkles } from "lucide-react";

export type SmilecareCtaBannerProps = {
  badge: string;
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryLabel: string;
  secondaryHref: string;
};

export const ctaBannerComponents: Config["components"] = {
  Smilecare_CtaBanner: {
    label: "🦷 CTA Banner Reservasi (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Penawaran" },
      heading: { type: "text", label: "Judul Banner CTA" },
      description: { type: "textarea", label: "Deskripsi Singkat" },
      ctaLabel: { type: "text", label: "Label Tombol Booking Utama" },
      ctaHref: { type: "text", label: "Link Tombol Booking Utama" },
      secondaryLabel: { type: "text", label: "Label Tombol Sekunder / WA" },
      secondaryHref: { type: "text", label: "Link Tombol Sekunder / WA" },
    },
    defaultProps: {
      badge: "Konsultasi & Pemeriksaan Awal",
      heading: "Dapatkan Rencana Perawatan Gigi Terbaik Anda Hari Ini",
      description:
        "Jadwalkan kunjungan Anda tanpa antre. Dapatkan konsultasi dokter spesialis, pemeriksaan digital komprehensif, dan estimasi biaya transparan.",
      ctaLabel: "Reservasi Jadwal Sekarang",
      ctaHref: "#appointment",
      secondaryLabel: "Tanya Customer Care via WhatsApp",
      secondaryHref: "https://wa.me/6281234567890",
    },
    render: function SmilecareCtaBannerRender({
      badge = "",
      heading = "",
      description = "",
      ctaLabel = "",
      ctaHref = "",
      secondaryLabel = "",
      secondaryHref = "",
      puck,
      id,
    }: Partial<SmilecareCtaBannerProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp } = useSiteSocial();
      const resolvedSecondaryHref = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propHref: secondaryHref,
        fallbackPhone: "6281234567890",
      });

      return (
        <section
          id="cta"
          className="py-12 sm:py-16"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-bg-alt, #f1f5f9)",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div
              className="sc-cta-box rounded-2xl p-8 sm:p-12 text-center shadow-lg relative overflow-hidden"
              style={{
                textAlign: "center",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                color: "#ffffff",
              }}
            >
              <div
                className="relative z-10 max-w-2xl mx-auto space-y-5 flex flex-col items-center"
                style={{
                  textAlign: "center",
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {/* Badge Tag */}
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/15 text-emerald-100 border border-white/20"
                  style={{ margin: "0 auto" }}
                >
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                  <InlineText id={componentId} propName="badge" value={badge} tag="span" />
                </div>

                {/* Heading */}
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight"
                  style={{
                    color: "#ffffff",
                    margin: 0,
                    textAlign: "center",
                    width: "100%",
                  }}
                >
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />
                </h2>

                {/* Description */}
                <p
                  className="text-xs sm:text-sm sm:text-base leading-relaxed text-slate-100 max-w-xl mx-auto"
                  style={{
                    margin: "0 auto",
                    textAlign: "center",
                    width: "100%",
                  }}
                >
                  <InlineText
                    id={componentId}
                    propName="description"
                    value={description}
                    tag="span"
                    multiline
                  />
                </p>

                {/* Trust Points Mini Row */}
                <div
                  className="flex flex-wrap items-center justify-center gap-4 text-xs text-emerald-100 font-semibold pt-1"
                  style={{ textAlign: "center", justifyContent: "center" }}
                >
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Bebas Antre Online</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Rontgen Digital 3D</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                    <span>Garansi Higienis & Steril</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div
                  className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-3"
                  style={{ justifyContent: "center" }}
                >
                  <a
                    href={ctaHref || "#appointment"}
                    className="sc-cta-btn-white open-booking-modal"
                    style={{
                      backgroundColor: "#ffffff",
                      color: "var(--sc-primary, #00685f)",
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.5rem",
                    }}
                  >
                    <Calendar className="w-4 h-4" style={{ color: "var(--sc-primary, #00685f)" }} />
                    <InlineText
                      id={componentId}
                      propName="ctaLabel"
                      value={ctaLabel}
                      tag="span"
                      style={{ color: "var(--sc-primary, #00685f)", fontWeight: 800 }}
                    />
                  </a>

                  {secondaryLabel && (
                    <a
                      href={resolvedSecondaryHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold text-white border border-white/30 hover:bg-white/10 transition"
                      style={{ textDecoration: "none", color: "#ffffff" }}
                    >
                      <PhoneCall className="w-4 h-4" style={{ color: "#ffffff" }} />
                      <InlineText id={componentId} propName="secondaryLabel" value={secondaryLabel} tag="span" style={{ color: "#ffffff" }} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
