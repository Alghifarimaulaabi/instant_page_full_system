"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveWhatsAppHref } from "@/lib/social-links";
import { ArrowUpRight, Tag } from "lucide-react";

export type ModePromoBannerProps = {
  eyebrow: string;
  heading: string;
  subtext: string;
  promoCode: string;
  promoDiscountText: string;
  ctaLabel: string;
  whatsappNumber: string;
  daysRemaining: number;
};

export const promoBannerComponents: Config["components"] = {
  Mode_PromoBanner: {
    label: "👗 Banner Promo & Seasonal Drop (MODE.)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil (Eyebrow)" },
      heading: { type: "text", label: "Judul Promo / Drop" },
      subtext: { type: "textarea", label: "Keterangan Diskon / Bonus" },
      promoCode: { type: "text", label: "Kode Voucher (contoh: MODE15)" },
      promoDiscountText: { type: "text", label: "Label Diskon (contoh: POTONGAN 15%)" },
      ctaLabel: { type: "text", label: "Label Tombol WhatsApp VIP" },
      whatsappNumber: { type: "text", label: "Nomor WhatsApp (+62)" },
      daysRemaining: { type: "number", label: "Simulasi Sisa Hari" },
    },
    defaultProps: {
      eyebrow: "EXCLUSIVE ATELIER DROP",
      heading: "Autumn / Winter VIP Private Access",
      subtext: "Dapatkan potongan 15% untuk seluruh pesanan New Collection pertama Anda dengan kode eksklusif di bawah ini.",
      promoCode: "MODE15",
      promoDiscountText: "SPECIAL 15% PRIVILEGE",
      ctaLabel: "KLAIM DISKON VIA WHATSAPP",
      whatsappNumber: "6281234567890",
      daysRemaining: 3,
    },
    render: function ModePromoBannerRender({
      eyebrow = "EXCLUSIVE ATELIER DROP",
      heading = "Autumn / Winter VIP Private Access",
      subtext = "Dapatkan potongan 15%...",
      promoCode = "MODE15",
      promoDiscountText = "SPECIAL 15% PRIVILEGE",
      ctaLabel = "KLAIM DISKON VIA WHATSAPP",
      whatsappNumber = "6281234567890",
      daysRemaining = 3,
      puck,
      id,
    }: Partial<ModePromoBannerProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp } = useSiteSocial();
      const waMsg = `Halo MODE., saya ingin klaim voucher VIP "${promoCode}" untuk pesanan koleksi terbaru.`;
      const waLink = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propPhone: whatsappNumber,
        fallbackPhone: "6281234567890",
        prefillText: waMsg,
      });

      return (
        <section
          id="promo"
          className="py-16 sm:py-20 border-b"
          style={{
            backgroundColor: "var(--mode-secondary, #1A1918)",
            borderColor: "var(--mode-secondary, #1A1918)",
            color: "#FFFFFF",
          }}
        >
          <div className="mode-container">
            <div
              className="relative rounded-3xl p-8 sm:p-12 lg:p-16 overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-10 shadow-2xl"
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
              }}
            >
              {/* Background ambient glow */}
              <div
                className="absolute top-0 right-0 w-96 h-96 rounded-full blur-3xl pointer-events-none opacity-20"
                style={{ backgroundColor: "var(--mode-primary, #B38B6D)" }}
              />

              {/* Left Column: Heading & Code */}
              <div className="space-y-4 max-w-xl text-center lg:text-left z-10">
                <div className="flex items-center justify-center lg:justify-start gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span
                    className="text-[10px] font-bold tracking-[0.24em] uppercase"
                    style={{ color: "var(--mode-primary, #B38B6D)" }}
                  >
                    <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                  </span>
                </div>

                <h2
                  className="mode-serif text-3xl sm:text-4xl lg:text-5xl font-normal tracking-tight leading-tight"
                  style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                >
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />
                </h2>

                <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-md mx-auto lg:mx-0">
                  <InlineText id={componentId} propName="subtext" value={subtext} tag="span" multiline />
                </p>

                {/* Promo Code Pill Box */}
                <div className="pt-2 flex items-center justify-center lg:justify-start gap-3">
                  <div
                    className="flex items-center gap-2 px-4 py-2 rounded-xl border border-dashed text-xs font-mono font-bold tracking-wider"
                    style={{
                      borderColor: "var(--mode-primary, #B38B6D)",
                      backgroundColor: "rgba(179, 139, 109, 0.12)",
                      color: "#FFFFFF",
                    }}
                  >
                    <Tag className="w-3.5 h-3.5" style={{ color: "var(--mode-primary, #B38B6D)" }} />
                    <span>{promoCode}</span>
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-white/60">
                    {promoDiscountText}
                  </span>
                </div>
              </div>

              {/* Right Column: Countdown Box & CTA */}
              <div className="z-10 flex flex-col items-center lg:items-end space-y-6 shrink-0 w-full sm:w-auto">
                {/* 4 Block Countdown */}
                <div className="grid grid-cols-4 gap-2.5 sm:gap-3.5 w-full sm:w-auto">
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-none bg-white/10 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center">
                    <span className="mode-serif text-xl sm:text-2xl font-bold">0{daysRemaining}</span>
                    <span className="text-[9px] uppercase font-bold tracking-wider text-white/60">Days</span>
                  </div>
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-none bg-white/10 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center">
                    <span className="mode-serif text-xl sm:text-2xl font-bold">14</span>
                    <span className="text-[9px] uppercase font-bold tracking-wider text-white/60">Hours</span>
                  </div>
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-none bg-white/10 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center">
                    <span className="mode-serif text-xl sm:text-2xl font-bold">36</span>
                    <span className="text-[9px] uppercase font-bold tracking-wider text-white/60">Mins</span>
                  </div>
                  <div className="w-16 h-16 sm:w-18 sm:h-18 rounded-none bg-white/10 backdrop-blur-md border border-white/15 flex flex-col items-center justify-center">
                    <span className="mode-serif text-xl sm:text-2xl font-bold">48</span>
                    <span className="text-[9px] uppercase font-bold tracking-wider text-white/60">Secs</span>
                  </div>
                </div>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto px-9 py-4 font-bold text-xs tracking-[0.18em] uppercase flex items-center justify-center gap-2 shadow-2xl transition-all rounded-none hover:brightness-110"
                  style={{
                    backgroundColor: "var(--mode-primary, #B38B6D)",
                    color: "#FFFFFF",
                  }}
                >
                  <span>{ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                </a>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
