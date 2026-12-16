"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { isExternalHttpUrl, resolveWhatsAppHref } from "@/lib/social-links";
import { ArrowRight, CheckCircle2, ShieldCheck, Zap } from "lucide-react";

export type WebitalkFinalCtaProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  point1: string;
  point2: string;
  point3: string;
};

export const finalCtaComponents: Config["components"] = {
  Webitalk_FinalCta: {
    label: "🎓 Penutup / Final Call To Action (WebiTalk)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul" },
      ctaLabel: { type: "text", label: "Label Tombol Utama" },
      ctaHref: { type: "text", label: "Link Tombol Utama" },
      secondaryCtaLabel: { type: "text", label: "Label Tombol Sekunder" },
      secondaryCtaHref: { type: "text", label: "Link Tombol Sekunder" },
      point1: { type: "text", label: "Poin Keunggulan 1" },
      point2: { type: "text", label: "Poin Keunggulan 2" },
      point3: { type: "text", label: "Poin Keunggulan 3" },
    },
    defaultProps: {
      eyebrow: "MULAI TRANSFORMASI KARIER ANDA HARI INI",
      title: "Siap Naik Level dan Raih Peluang Karier Impian?",
      subtitle:
        "Jangan tunda kesempatan belajar dari praktisi terbaik. Kuota Early Bird terbatas untuk menjaga kualitas interaksi sesi live Q&A.",
      ctaLabel: "Daftar Webinar Sekarang",
      ctaHref: "#pricing",
      secondaryCtaLabel: "Konsultasi via WhatsApp",
      secondaryCtaHref: "https://wa.me/6281234567890?text=Halo%20WebiTalk,%20saya%20ingin%20tanya%20seputar%20webinar",
      point1: "Akses Rekaman Selamanya",
      point2: "Sertifikat Resmi Terverifikasi",
      point3: "Garansi 100% Kepuasan Belajar",
    },
    render: function WebitalkFinalCtaRender({
      eyebrow = "MULAI TRANSFORMASI KARIER ANDA HARI INI",
      title = "Siap Naik Level dan Raih Peluang Karier Impian?",
      subtitle = "Jangan tunda kesempatan belajar...",
      ctaLabel = "Daftar Webinar Sekarang",
      ctaHref = "#pricing",
      secondaryCtaLabel = "Konsultasi via WhatsApp",
      secondaryCtaHref = "https://wa.me/...",
      point1 = "Akses Rekaman Selamanya",
      point2 = "Sertifikat Resmi Terverifikasi",
      point3 = "Garansi 100% Kepuasan Belajar",
      puck,
      id,
    }: Partial<WebitalkFinalCtaProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp } = useSiteSocial();
      const resolvedSecondaryHref = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propHref: secondaryCtaHref,
        fallbackPhone: "6281234567890",
      });
      const isSecondaryExternal = isExternalHttpUrl(resolvedSecondaryHref);

      return (
        <section className="py-20 md:py-28 relative overflow-hidden text-white select-none"
          style={{
            background: "var(--wb-hero-gradient, linear-gradient(145deg, #072B82 0%, #0B4FD8 45%, #1060FD 80%, #0284C7 100%))",
          }}
        >
          {/* Ambient Glows */}
          <div
            className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none opacity-30 blur-3xl"
            style={{
              background: "radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, transparent 70%)",
            }}
          />

          <div className="wb-container relative z-10 text-center max-w-4xl mx-auto">
            {/* Live Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-extrabold uppercase tracking-widest mb-6">
              <Zap className="w-3.5 h-3.5 text-cyan-300" />
              <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
            </div>

            {/* Title */}
            <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight mb-6">
              <InlineText id={componentId} propName="title" value={title} tag="span" />
            </h2>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-white/85 leading-relaxed max-w-2xl mx-auto mb-10 font-normal">
              <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
              <a
                href={ctaHref}
                className="wb-btn-primary py-4 px-8 text-base font-extrabold shadow-2xl flex items-center gap-2 group"
                style={{
                  backgroundColor: "#FFFFFF",
                  color: "var(--wb-primary, #0B4FD8)",
                }}
              >
                <span style={{ color: "var(--wb-primary, #0B4FD8)" }}>
                  <InlineText
                    id={componentId}
                    propName="ctaLabel"
                    value={ctaLabel}
                    tag="span"
                    style={{ color: "var(--wb-primary, #0B4FD8)" }}
                  />
                </span>
                <ArrowRight
                  className="w-5 h-5 stroke-[2.5] transition-transform group-hover:translate-x-1"
                  style={{ color: "var(--wb-primary, #0B4FD8)" }}
                />
              </a>

              <a
                href={resolvedSecondaryHref}
                target={isSecondaryExternal ? "_blank" : undefined}
                rel={isSecondaryExternal ? "noopener noreferrer" : undefined}
                className="wb-btn-secondary py-4 px-7 text-base font-bold"
                style={{ color: "#FFFFFF" }}
              >
                <span style={{ color: "#FFFFFF" }}>
                  <InlineText
                    id={componentId}
                    propName="secondaryCtaLabel"
                    value={secondaryCtaLabel}
                    tag="span"
                    style={{ color: "#FFFFFF" }}
                  />
                </span>
              </a>
            </div>

            {/* Reassurance 3 Points */}
            <div className="flex flex-wrap items-center justify-center gap-6 text-xs sm:text-sm font-semibold text-white/90">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-300" />
                <InlineText id={componentId} propName="point1" value={point1} tag="span" />
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-300" />
                <InlineText id={componentId} propName="point2" value={point2} tag="span" />
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cyan-300" />
                <InlineText id={componentId} propName="point3" value={point3} tag="span" />
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
