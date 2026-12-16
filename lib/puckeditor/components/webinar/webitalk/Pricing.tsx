"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Check, ArrowRight, ShieldCheck, Zap, Sparkles, Clock } from "lucide-react";

type FeatureItem = {
  text: string;
};

export type WebitalkPricingProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  tierBadge: string;
  planName: string;
  originalPrice: string;
  promoPrice: string;
  pricePeriod: string;
  urgencyText: string;
  ctaLabel: string;
  ctaHref: string;
  guaranteeTitle: string;
  guaranteeSubtitle: string;
  features: FeatureItem[];
};

export const pricingComponents: Config["components"] = {
  Webitalk_Pricing: {
    label: "🎓 Registrasi & Harga Tiket (WebiTalk)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul" },
      tierBadge: { type: "text", label: "Badge Diskon (DISKON 40%)" },
      planName: { type: "text", label: "Nama Paket (Early Bird Pass)" },
      originalPrice: { type: "text", label: "Harga Coret (Rp 249.000)" },
      promoPrice: { type: "text", label: "Harga Promo (Rp 149.000)" },
      pricePeriod: { type: "text", label: "Periode Harga (Tiket All-In)" },
      urgencyText: { type: "text", label: "Teks Urgensi (Sisa 15 Seat)" },
      ctaLabel: { type: "text", label: "Label Tombol CTA" },
      ctaHref: { type: "text", label: "Link Tombol CTA" },
      guaranteeTitle: { type: "text", label: "Judul Garansi Kepuasan" },
      guaranteeSubtitle: { type: "text", label: "Detail Garansi" },
      features: {
        type: "array",
        label: "Fasilitas yang Didapat",
        arrayFields: {
          text: { type: "text", label: "Item Fasilitas" },
        },
        getItemSummary: (item: FeatureItem) => item.text || "Fasilitas",
        defaultItemProps: { text: "Fasilitas baru..." },
      },
    },
    defaultProps: {
      eyebrow: "INVESTASI TERBAIK KARIER ANDA",
      title: "Amankan Tiket Early Bird Sebelum Kuota Penuh",
      subtitle:
        "Dapatkan akses penuh ke sesi live webinar, rekaman selamanya, e-book, bundle template, dan sertifikat resmi dengan harga promo spesial.",
      tierBadge: "🔥 PROMO EARLY BIRD — HEMAT 40%",
      planName: "All-Access Masterclass Pass",
      originalPrice: "Rp 249.000",
      promoPrice: "Rp 149.000",
      pricePeriod: "Investasi Sekali Bayar • Akses Seumur Hidup",
      urgencyText: "⚡ Kuota promo tersisa 18 seat untuk batch ini",
      ctaLabel: "Daftar Webinar Sekarang",
      ctaHref: "#checkout",
      guaranteeTitle: "Garansi 100% Kepuasan Belajar",
      guaranteeSubtitle:
        "Jika setelah mengikuti sesi Anda merasa materi tidak bermanfaat, hubungi tim kami dalam 24 jam untuk pengembalian dana 100%.",
      features: [
        { text: "Akses Live Webinar Interaktif Zoom (2 Jam Penuh)" },
        { text: "Rekaman Video Full HD (Akses Selamanya & Downloadable)" },
        { text: "E-Book Panduan Eksklusif & Slide Materi PDF" },
        { text: "Sertifikat Digital Resmi dengan Kode Verifikasi" },
        { text: "10+ Template Action Tracker Notion & Spreadsheet" },
        { text: "Akses Eksklusif Komunitas Alumni Profesional" },
        { text: "Prioritas Sesi Live Q&A & Konsultasi Hot-Seat" },
      ],
    },
    render: ({
      eyebrow = "INVESTASI TERBAIK KARIER ANDA",
      title = "Amankan Tiket Early Bird Sebelum Kuota Penuh",
      subtitle = "Dapatkan akses penuh ke sesi live webinar...",
      tierBadge = "🔥 PROMO EARLY BIRD — HEMAT 40%",
      planName = "All-Access Masterclass Pass",
      originalPrice = "Rp 249.000",
      promoPrice = "Rp 149.000",
      pricePeriod = "Investasi Sekali Bayar • Akses Seumur Hidup",
      urgencyText = "⚡ Kuota promo tersisa 18 seat untuk batch ini",
      ctaLabel = "Daftar Webinar Sekarang",
      ctaHref = "#checkout",
      guaranteeTitle = "Garansi 100% Kepuasan Belajar",
      guaranteeSubtitle = "Jika setelah mengikuti sesi...",
      features = [],
      puck,
      id,
    }: Partial<WebitalkPricingProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section id="pricing" className="wb-section bg-slate-50/70 relative">
          <div className="wb-container">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-12 md:mb-14">
              <div className="wb-badge-light mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
              </p>
            </div>

            {/* Main Pricing Box (Focal Point Card) */}
            <div className="max-w-2xl mx-auto">
              <div
                className="rounded-3xl bg-white border-2 border-blue-600 shadow-2xl overflow-hidden relative"
                style={{ borderColor: "var(--wb-primary, #0B4FD8)" }}
              >
                {/* Top Promo Ribbon */}
                <div
                  className="py-2.5 px-6 text-center text-xs font-black text-white tracking-wider uppercase flex items-center justify-center gap-2"
                  style={{ background: "linear-gradient(to right, var(--wb-primary, #0B4FD8), var(--wb-electric, #1060FD))" }}
                >
                  <Zap className="w-4 h-4 fill-amber-300 text-amber-300" />
                  <InlineText id={componentId} propName="tierBadge" value={tierBadge} tag="span" />
                </div>

                <div className="p-8 sm:p-10 space-y-8">
                  {/* Price Header */}
                  <div className="text-center space-y-3">
                    <h3 className="text-2xl font-black text-slate-900">
                      <InlineText id={componentId} propName="planName" value={planName} tag="span" />
                    </h3>

                    <div className="flex items-baseline justify-center gap-3">
                      <span className="text-lg font-bold text-slate-400 line-through">
                        <InlineText id={componentId} propName="originalPrice" value={originalPrice} tag="span" />
                      </span>
                      <span
                        className="text-4xl sm:text-5xl font-black text-blue-600 tracking-tight"
                        style={{ color: "var(--wb-primary, #0B4FD8)" }}
                      >
                        <InlineText id={componentId} propName="promoPrice" value={promoPrice} tag="span" />
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-slate-500">
                      <InlineText id={componentId} propName="pricePeriod" value={pricePeriod} tag="span" />
                    </p>

                    {/* Urgency Pill */}
                    <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold mt-2">
                      <Clock className="w-3.5 h-3.5" />
                      <InlineText id={componentId} propName="urgencyText" value={urgencyText} tag="span" />
                    </div>
                  </div>

                  {/* Checklist Features */}
                  <div className="space-y-3.5 pt-4 border-t border-slate-100">
                    <div className="text-xs font-extrabold uppercase tracking-wider text-slate-400 mb-4">
                      FASILITAS LENGKAP YANG ANDA DAPATKAN:
                    </div>
                    {features.map((f: FeatureItem, idx: number) => (
                      <div key={idx} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                        <div className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{f.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <div className="pt-4">
                    <a
                      href={ctaHref}
                      className="wb-btn-blue w-full py-4 text-base font-extrabold shadow-xl flex items-center justify-center gap-2 group"
                    >
                      <span>
                        <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
                      </span>
                      <ArrowRight className="w-5 h-5 stroke-[2.5] transition-transform group-hover:translate-x-1" />
                    </a>
                  </div>

                  {/* Guarantee Box */}
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/70 flex items-start gap-3.5 text-left">
                    <ShieldCheck className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-bold text-slate-900">
                        <InlineText id={componentId} propName="guaranteeTitle" value={guaranteeTitle} tag="span" />
                      </div>
                      <div className="text-[11px] text-slate-500 font-normal leading-relaxed mt-0.5">
                        <InlineText id={componentId} propName="guaranteeSubtitle" value={guaranteeSubtitle} tag="span" />
                      </div>
                    </div>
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
