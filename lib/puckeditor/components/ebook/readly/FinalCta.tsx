"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { ShoppingBag, ShieldCheck, CheckCircle2 } from "lucide-react";

export type ReadlyFinalCtaProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  reassurance1: string;
  reassurance2: string;
};

export const finalCtaComponents: Config["components"] = {
  Readly_FinalCta: {
    label: "📖 Penutup CTA Banner (Readly)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil" },
      title: { type: "text", label: "Judul Utama Banner" },
      subtitle: { type: "textarea", label: "Subjudul Penjelasan" },
      ctaLabel: { type: "text", label: "Label Tombol CTA" },
      ctaHref: { type: "text", label: "Link Tombol CTA" },
      reassurance1: { type: "text", label: "Poin Reassurance 1" },
      reassurance2: { type: "text", label: "Poin Reassurance 2" },
    },
    defaultProps: {
      eyebrow: "MULAI TRANSFORMASI ANDA HARI INI",
      title: "Investasi Terbaik untuk Pikiran dan Produktivitas Masa Depan Anda",
      subtitle:
        "Bergabunglah bersama 2.500+ profesional yang telah keluar dari jebakan kesibukan semu dan membangun fokus kerja yang bermakna.",
      ctaLabel: "Dapatkan Ebook Sekarang — Hanya Rp 99.000",
      ctaHref: "#pricing",
      reassurance1: "Akses download instan dikirim otomatis ke email Anda",
      reassurance2: "100% Garansi kepuasan 30 hari tanpa risiko",
    },
    render: ({
      eyebrow = "MULAI TRANSFORMASI ANDA HARI INI",
      title = "Investasi Terbaik untuk Pikiran dan Produktivitas Masa Depan Anda",
      subtitle = "Bergabunglah bersama 2.500+ profesional yang telah keluar dari jebakan kesibukan semu.",
      ctaLabel = "Dapatkan Ebook Sekarang — Hanya Rp 99.000",
      ctaHref = "#pricing",
      reassurance1 = "Akses download instan dikirim otomatis ke email Anda",
      reassurance2 = "100% Garansi kepuasan 30 hari tanpa risiko",
      puck,
      id,
    }: Partial<ReadlyFinalCtaProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section className="py-16 md:py-24 bg-white">
          <div className="rd-container">
            <div
              className="rounded-3xl p-8 sm:p-14 lg:p-16 text-center text-white relative overflow-hidden shadow-2xl"
              style={{
                background:
                  "linear-gradient(135deg, color-mix(in srgb, var(--rd-primary, #4f46e5) 70%, #000) 0%, color-mix(in srgb, var(--rd-primary, #4f46e5) 85%, #000) 40%, var(--rd-primary-hover, #4338ca) 75%, var(--rd-primary, #4f46e5) 100%)",
              }}
            >
              {/* Subtle background circles */}
              <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-white/5 blur-2xl pointer-events-none -translate-y-1/2 translate-x-1/3" />
              <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-indigo-400/10 blur-xl pointer-events-none translate-y-1/3 -translate-x-1/4" />

              <div className="relative z-10 max-w-3xl mx-auto space-y-6">
                <span className="text-xs font-extrabold tracking-widest text-indigo-200 uppercase block">
                  <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                </span>

                <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-black leading-tight tracking-tight text-white">
                  <InlineText id={componentId} propName="title" value={title} tag="span" />
                </h2>

                <p className="text-base sm:text-lg text-indigo-100/90 leading-relaxed max-w-2xl mx-auto font-normal">
                  <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
                </p>

                {/* Prominent White CTA Button */}
                <div className="pt-4 flex flex-col items-center">
                  <a
                    href={ctaHref}
                    className="rd-btn-white inline-flex items-center gap-3 bg-white text-indigo-950 hover:bg-indigo-50 font-extrabold text-base sm:text-lg px-8 py-4 rounded-xl shadow-xl transition-all hover:scale-[1.02] cursor-pointer"
                    style={{
                      backgroundColor: "#FFFFFF",
                      color: "#1E1B4B",
                    }}
                  >
                    <ShoppingBag
                      className="w-5 h-5 text-indigo-600 stroke-[2.2]"
                      style={{ color: "var(--rd-primary, #4F46E5)" }}
                    />
                    <span style={{ color: "#1E1B4B" }}>
                      <InlineText
                        id={componentId}
                        propName="ctaLabel"
                        value={ctaLabel}
                        tag="span"
                        style={{ color: "#1E1B4B" }}
                      />
                    </span>
                  </a>
                </div>

                {/* Reassurance points */}
                <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-indigo-200 font-medium">
                  <div className="flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    <span>
                      <InlineText id={componentId} propName="reassurance1" value={reassurance1} tag="span" />
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>
                      <InlineText id={componentId} propName="reassurance2" value={reassurance2} tag="span" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
