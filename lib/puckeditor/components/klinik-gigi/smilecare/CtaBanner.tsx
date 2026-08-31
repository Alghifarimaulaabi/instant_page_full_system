// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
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
    render: ({
      badge,
      heading,
      description,
      ctaLabel,
      ctaHref,
      secondaryLabel,
      secondaryHref,
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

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
            <div className="sc-cta-box rounded-2xl p-8 sm:p-12 text-center text-white shadow-lg relative overflow-hidden">
              <div className="relative z-10 max-w-2xl mx-auto space-y-5 flex flex-col items-center">
                {/* Badge Tag */}
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-white/15 text-emerald-100 border border-white/20">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                  <InlineText id={componentId} propName="badge" value={badge} tag="span" />
                </div>

                {/* Heading */}
                <h2
                  className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight"
                  style={{ color: "#ffffff", margin: 0 }}
                >
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />
                </h2>

                {/* Description */}
                <p
                  className="text-xs sm:text-sm sm:text-base leading-relaxed text-slate-100 max-w-xl mx-auto"
                  style={{ margin: 0 }}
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
                <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-emerald-100 font-semibold pt-1">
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
                <div className="flex flex-col sm:flex-row items-center gap-3 pt-3">
                  <a
                    href={ctaHref || "#appointment"}
                    className="sc-btn-primary open-booking-modal bg-white text-[#00685f] hover:bg-slate-100 font-extrabold"
                    style={{
                      backgroundColor: "#ffffff",
                      color: "#00685f",
                      boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
                    }}
                  >
                    <Calendar className="w-4 h-4" />
                    <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
                  </a>

                  {secondaryLabel && (
                    <a
                      href={secondaryHref || "https://wa.me/6281234567890"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-sm font-bold text-white border border-white/30 hover:bg-white/10 transition"
                      style={{ textDecoration: "none" }}
                    >
                      <PhoneCall className="w-4 h-4" />
                      <InlineText id={componentId} propName="secondaryLabel" value={secondaryLabel} tag="span" />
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
