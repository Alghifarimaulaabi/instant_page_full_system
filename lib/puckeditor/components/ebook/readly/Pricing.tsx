"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveWhatsAppHref } from "@/lib/social-links";
import { Check, ShieldCheck, Zap, ShoppingBag, MessageSquare } from "lucide-react";

export type ReadlyPricingProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  badgeOffer: string;
  planName: string;
  planDescription: string;
  originalPrice: string;
  promoPrice: string;
  priceNote: string;
  feature1: string;
  feature2: string;
  feature3: string;
  feature4: string;
  feature5: string;
  feature6: string;
  ctaPrimaryLabel: string;
  ctaPrimaryHref: string;
  whatsappLabel: string;
  whatsappNumber: string;
  whatsappMessage: string;
  guaranteeHeading: string;
  guaranteeDesc: string;
};

export const pricingComponents: Config["components"] = {
  Readly_Pricing: {
    label: "📖 Penawaran & Harga Ebook (Readly)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil" },
      title: { type: "text", label: "Judul Section" },
      subtitle: { type: "textarea", label: "Subjudul Penjelasan" },
      badgeOffer: { type: "text", label: "Pill Badge Diskon Promo" },
      planName: { type: "text", label: "Nama Paket Penawaran" },
      planDescription: { type: "text", label: "Deskripsi Singkat Paket" },
      originalPrice: { type: "text", label: "Harga Asli (Coret)" },
      promoPrice: { type: "text", label: "Harga Promo Hari Ini" },
      priceNote: { type: "text", label: "Keterangan Pembayaran" },
      feature1: { type: "text", label: "Fitur / Materi 1" },
      feature2: { type: "text", label: "Fitur / Materi 2" },
      feature3: { type: "text", label: "Fitur / Materi 3" },
      feature4: { type: "text", label: "Fitur / Materi 4" },
      feature5: { type: "text", label: "Fitur / Materi 5" },
      feature6: { type: "text", label: "Fitur / Materi 6" },
      ctaPrimaryLabel: { type: "text", label: "Label Tombol Utama Beli" },
      ctaPrimaryHref: { type: "text", label: "Link Tombol Utama Beli" },
      whatsappLabel: { type: "text", label: "Label Tombol WhatsApp" },
      whatsappNumber: { type: "text", label: "Nomor WhatsApp (+62)" },
      whatsappMessage: { type: "text", label: "Pesan Awal WhatsApp" },
      guaranteeHeading: { type: "text", label: "Judul Garansi 30 Hari" },
      guaranteeDesc: { type: "textarea", label: "Deskripsi Garansi Uang Kembali" },
    },
    defaultProps: {
      eyebrow: "INVESTASI TERBAIK UNTUK DIRI ANDA",
      title: "Dapatkan Akses Lengkap Hari Ini dengan Penawaran Spesial",
      subtitle:
        "Beli sekali, miliki selamanya beserta seluruh pembaruan materi dan toolkit produktivitas di masa depan.",
      badgeOffer: "DISKON 60% — PENAWARAN TERBATAS",
      planName: "Paket Lengkap Mindset Produktif",
      planDescription: "Semua materi ebook, template digital, lembar kerja, dan bonus eksklusif.",
      originalPrice: "Rp 249.000",
      promoPrice: "Rp 99.000",
      priceNote: "Sekali bayar • Tanpa langganan bulanan",
      feature1: "File Ebook Lengkap format PDF (Desktop/Tablet) & ePub (Smartphone/Kindle)",
      feature2: "5 Template Notion Produktivitas siap import (Habit Tracker, Daily Agenda)",
      feature3: "14-Day Focus Challenge Tracker (Lembar kerja cetak & digital)",
      feature4: "Audio Summary Eksklusif 30 Menit dibacakan langsung oleh penulis",
      feature5: "Free Lifetime Updates untuk setiap edisi dan revisi bab berikutnya",
      feature6: "Akses grup diskusi pembaca terverifikasi via Telegram",
      ctaPrimaryLabel: "Beli Sekarang & Download Instan",
      ctaPrimaryHref: "#checkout",
      whatsappLabel: "Pesan via WhatsApp Langsung",
      whatsappNumber: "6281234567890",
      whatsappMessage: "Halo Readly Books, saya ingin memesan Ebook Mindset Produktif dengan promo Rp 99.000.",
      guaranteeHeading: "Garansi 100% Uang Kembali dalam 30 Hari",
      guaranteeDesc:
        "Jika dalam 30 hari Anda merasa materi ini tidak membawa perubahan positif pada fokus dan rutinitas kerja Anda, kirimkan satu email dan uang Anda akan kami kembalikan 100% tanpa pertanyaan berbelit.",
    },
    render: function ReadlyPricingRender({
      eyebrow = "INVESTASI TERBAIK UNTUK DIRI ANDA",
      title = "Dapatkan Akses Lengkap Hari Ini dengan Penawaran Spesial",
      subtitle = "Beli sekali, miliki selamanya beserta seluruh pembaruan materi.",
      badgeOffer = "DISKON 60% — PENAWARAN TERBATAS",
      planName = "Paket Lengkap Mindset Produktif",
      planDescription = "Semua materi ebook, template digital, lembar kerja, dan bonus.",
      originalPrice = "Rp 249.000",
      promoPrice = "Rp 99.000",
      priceNote = "Sekali bayar • Tanpa langganan bulanan",
      feature1 = "File Ebook Lengkap format PDF & ePub",
      feature2 = "5 Template Notion Produktivitas siap import",
      feature3 = "14-Day Focus Challenge Tracker",
      feature4 = "Audio Summary Eksklusif 30 Menit",
      feature5 = "Free Lifetime Updates revisi materi",
      feature6 = "Akses grup diskusi pembaca terverifikasi",
      ctaPrimaryLabel = "Beli Sekarang & Download Instan",
      ctaPrimaryHref = "#checkout",
      whatsappLabel = "Pesan via WhatsApp Langsung",
      whatsappNumber = "6281234567890",
      whatsappMessage = "Halo Readly Books, saya ingin memesan Ebook.",
      guaranteeHeading = "Garansi 100% Uang Kembali dalam 30 Hari",
      guaranteeDesc = "Jika dalam 30 hari Anda merasa materi ini tidak membantu, uang kami kembalikan 100%.",
      puck,
      id,
    }: Partial<ReadlyPricingProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialWhatsapp } = useSiteSocial();
      const waLink = resolveWhatsAppHref({
        siteWhatsapp: socialWhatsapp,
        propPhone: whatsappNumber,
        fallbackPhone: "6281234567890",
        prefillText: whatsappMessage || "Halo Readly Books",
      });

      const featuresList = [feature1, feature2, feature3, feature4, feature5, feature6].filter(Boolean);

      return (
        <section id="pricing" className="rd-section bg-white border-b border-slate-100">
          <div className="rd-container">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-16">
              <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase mb-3 block">
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 leading-tight tracking-tight mb-4">
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
              </p>
            </div>

            {/* Focal Point Pricing Box */}
            <div className="max-w-3xl mx-auto rounded-3xl bg-white border-2 border-indigo-600/30 p-8 sm:p-12 shadow-2xl relative overflow-hidden">
              {/* Top Accent Gradient Bar */}
              <div
                className="absolute top-0 inset-x-0 h-2"
                style={{ background: "linear-gradient(to right, var(--rd-primary, #4F46E5), var(--rd-secondary, #6366F1))" }}
              />

              {/* Offer Pill */}
              <div className="flex justify-center mb-6">
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wider bg-indigo-600 text-white uppercase shadow-sm">
                  <Zap className="w-3.5 h-3.5 fill-amber-300 stroke-amber-300" />
                  <InlineText id={componentId} propName="badgeOffer" value={badgeOffer} tag="span" />
                </span>
              </div>

              {/* Plan Title & Subtitle */}
              <div className="text-center mb-8">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                  <InlineText id={componentId} propName="planName" value={planName} tag="span" />
                </h3>
                <p className="text-sm text-slate-500 font-medium max-w-md mx-auto">
                  <InlineText id={componentId} propName="planDescription" value={planDescription} tag="span" />
                </p>
              </div>

              {/* Price Row */}
              <div className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50/80 border border-slate-100 mb-8 text-center">
                <div className="flex items-center gap-3">
                  <span className="text-base sm:text-lg font-semibold text-slate-400 line-through">
                    <InlineText id={componentId} propName="originalPrice" value={originalPrice} tag="span" />
                  </span>
                  <span className="text-4xl sm:text-5xl font-black text-indigo-600 tracking-tight">
                    <InlineText id={componentId} propName="promoPrice" value={promoPrice} tag="span" />
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-500 mt-2">
                  <InlineText id={componentId} propName="priceNote" value={priceNote} tag="span" />
                </span>
              </div>

              {/* Deliverables Checklist */}
              <div className="space-y-4 mb-10">
                <h4 className="text-xs font-extrabold tracking-wider text-slate-400 uppercase">
                  Yang Anda Dapatkan Dalam Paket Ini:
                </h4>
                <div className="space-y-3">
                  {featuresList.map((item: string, idx: number) => (
                    <div key={idx} className="flex items-start gap-3 text-sm text-slate-700 font-medium">
                      <div className="w-5 h-5 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </div>
                      <span className="leading-snug">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* CTAs */}
              <div className="space-y-3">
                <a
                  href={ctaPrimaryHref}
                  className="rd-btn-primary w-full py-4 text-base font-bold justify-center shadow-lg"
                >
                  <ShoppingBag className="w-5 h-5 stroke-[2.2]" />
                  <span>
                    <InlineText id={componentId} propName="ctaPrimaryLabel" value={ctaPrimaryLabel} tag="span" />
                  </span>
                </a>

                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rd-btn-secondary w-full py-3.5 text-sm font-semibold justify-center text-slate-700 hover:text-indigo-600"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                  <span>
                    <InlineText id={componentId} propName="whatsappLabel" value={whatsappLabel} tag="span" />
                  </span>
                </a>
              </div>

              {/* 30-Day Guarantee Box */}
              <div className="mt-8 pt-6 border-t border-slate-100 flex items-start gap-4">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 stroke-[2.2]" />
                </div>
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-slate-900 leading-snug">
                    <InlineText id={componentId} propName="guaranteeHeading" value={guaranteeHeading} tag="span" />
                  </span>
                  <p className="text-xs text-slate-500 leading-relaxed mt-1 font-normal">
                    <InlineText id={componentId} propName="guaranteeDesc" value={guaranteeDesc} tag="span" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
