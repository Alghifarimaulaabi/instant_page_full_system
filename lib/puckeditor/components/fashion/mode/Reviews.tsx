// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Star, CheckCircle } from "lucide-react";

type ReviewItem = {
  author: string;
  itemPurchased: string;
  rating: number;
  content: string;
  location: string;
};

export type ModeReviewsProps = {
  eyebrow: string;
  heading: string;
  pressQuote1: string;
  pressName1: string;
  pressQuote2: string;
  pressName2: string;
  pressQuote3: string;
  pressName3: string;
  reviews: ReviewItem[];
};

export const reviewsComponents: Config["components"] = {
  Mode_Reviews: {
    label: "👗 Ulasan & Liputan Pers (MODE.)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil (Eyebrow)" },
      heading: { type: "text", label: "Judul Bagian" },
      pressQuote1: { type: "text", label: "Kutipan Pers 1" },
      pressName1: { type: "text", label: "Nama Media Pers 1 (contoh: VOGUE)" },
      pressQuote2: { type: "text", label: "Kutipan Pers 2" },
      pressName2: { type: "text", label: "Nama Media Pers 2 (contoh: ELLE)" },
      pressQuote3: { type: "text", label: "Kutipan Pers 3" },
      pressName3: { type: "text", label: "Nama Media Pers 3 (contoh: HARPER'S BAZAAR)" },
      reviews: {
        type: "array",
        label: "Daftar Testimoni Pelanggan",
        arrayFields: {
          author: { type: "text", label: "Nama Pelanggan" },
          itemPurchased: { type: "text", label: "Busana yang Dibeli" },
          rating: { type: "number", label: "Jumlah Bintang (1-5)", min: 1, max: 5 },
          content: { type: "textarea", label: "Ulasan Pelanggan" },
          location: { type: "text", label: "Kota / Asal" },
        },
        getItemSummary: (item: ReviewItem) => item.author || "Review",
        defaultItemProps: {
          author: "Clara V.",
          itemPurchased: "Camel Wool Blazer",
          rating: 5,
          content: "Potongan jasnya luar biasa rapi. Jahitannya setara brand internasional.",
          location: "Jakarta Selatan",
        },
      },
    },
    defaultProps: {
      eyebrow: "ACCLAIM & TESTIMONIALS",
      heading: "Celebrated by Connoisseurs",
      pressQuote1: "“The ultimate archetype of understated Indonesian luxury tailoring.”",
      pressName1: "VOGUE EDITORIAL",
      pressQuote2: "“Breathable natural fibers executed with architectural sharpness.”",
      pressName2: "ELLE STYLE",
      pressQuote3: "“A wardrobe investment that refuses to submit to temporary micro-trends.”",
      pressName3: "HARPER'S BAZAAR",
      reviews: [
        {
          author: "Nadira S.",
          itemPurchased: "Oversized Camel Wool Blazer",
          rating: 5,
          content:
            "Jatuh kainnya sangat mewah dan tidak kaku sama sekali. Saat dipakai meeting formal maupun kasual, siluetnya membuat postur tubuh terlihat jauh lebih tegap dan percaya diri.",
          location: "Jakarta Selatan",
        },
        {
          author: "Valerie P.",
          itemPurchased: "Ivory Pleated Trousers",
          rating: 5,
          content:
            "Celana pleat paling pas yang pernah saya beli. Pinggangnya fleksibel tapi tetap terstruktur rapi. Pengiriman sangat cepat dengan kemasan kotak linen yang harum.",
          location: "Surabaya",
        },
        {
          author: "Cynthia M.",
          itemPurchased: "Structured Calfskin Tote",
          rating: 5,
          content:
            "Kulit aslinya tebal dan wanginya khas. Jahitan sudut tas sangat rapi. Customer care WhatsApp juga sangat membantu saat konsultasi detail ukuran.",
          location: "Bandung",
        },
      ],
    },
    render: ({
      eyebrow = "ACCLAIM & TESTIMONIALS",
      heading = "Celebrated by Connoisseurs",
      pressQuote1 = "“The ultimate archetype...”",
      pressName1 = "VOGUE EDITORIAL",
      pressQuote2 = "“Breathable natural fibers...”",
      pressName2 = "ELLE STYLE",
      pressQuote3 = "“A wardrobe investment...”",
      pressName3 = "HARPER'S BAZAAR",
      reviews = [],
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="reviews"
          className="py-20 sm:py-28 border-b"
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            borderColor: "var(--mode-border, rgba(26,25,24,0.08))",
            color: "var(--mode-text, #1A1918)",
          }}
        >
          <div className="mode-container space-y-16 sm:space-y-20">
            {/* Header */}
            <div className="text-center space-y-3.5 max-w-2xl mx-auto">
              <span
                className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase"
                style={{ color: "var(--mode-primary, #B38B6D)" }}
              >
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </span>
              <h2
                className="mode-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-tight"
                style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
              >
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
            </div>

            {/* Press Quotes 3 Column */}
            <div
              className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 border-y"
              style={{ borderColor: "var(--mode-border, rgba(26,25,24,0.12))" }}
            >
              <div className="space-y-3 text-center md:text-left">
                <span className="text-[10px] font-bold tracking-[0.28em] uppercase block" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                  <InlineText id={componentId} propName="pressName1" value={pressName1} tag="span" />
                </span>
                <p className="mode-serif text-sm sm:text-base italic leading-relaxed text-[#1A1918]/80">
                  <InlineText id={componentId} propName="pressQuote1" value={pressQuote1} tag="span" />
                </p>
              </div>

              <div className="space-y-3 text-center md:text-left border-t md:border-t-0 md:border-l pt-6 md:pt-0 md:pl-8" style={{ borderColor: "var(--mode-border, rgba(26,25,24,0.1))" }}>
                <span className="text-[10px] font-bold tracking-[0.28em] uppercase block" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                  <InlineText id={componentId} propName="pressName2" value={pressName2} tag="span" />
                </span>
                <p className="mode-serif text-sm sm:text-base italic leading-relaxed text-[#1A1918]/80">
                  <InlineText id={componentId} propName="pressQuote2" value={pressQuote2} tag="span" />
                </p>
              </div>

              <div className="space-y-3 text-center md:text-left border-t md:border-t-0 md:border-l pt-6 md:pt-0 md:pl-8" style={{ borderColor: "var(--mode-border, rgba(26,25,24,0.1))" }}>
                <span className="text-[10px] font-bold tracking-[0.28em] uppercase block" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                  <InlineText id={componentId} propName="pressName3" value={pressName3} tag="span" />
                </span>
                <p className="mode-serif text-sm sm:text-base italic leading-relaxed text-[#1A1918]/80">
                  <InlineText id={componentId} propName="pressQuote3" value={pressQuote3} tag="span" />
                </p>
              </div>
            </div>

            {/* Customer Testimonial Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {reviews.map((rev: ReviewItem, idx: number) => (
                <div
                  key={idx}
                  className="rounded-2xl p-6 sm:p-8 space-y-4 flex flex-col justify-between shadow-xs"
                  style={{
                    backgroundColor: "var(--mode-surface, #FFFFFF)",
                    border: "1px solid var(--mode-border, rgba(26,25,24,0.08))",
                  }}
                >
                  <div className="space-y-3">
                    {/* Stars */}
                    <div className="flex items-center gap-1" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                      {Array.from({ length: rev.rating || 5 }).map((_, sIdx) => (
                        <Star key={sIdx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>

                    <p className="text-xs sm:text-sm text-[#1A1918]/80 leading-relaxed font-normal">
                      “{rev.content}”
                    </p>
                  </div>

                  <div className="pt-4 border-t space-y-1" style={{ borderColor: "var(--mode-border, rgba(26,25,24,0.08))" }}>
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-[#1A1918]">{rev.author}</h4>
                      <span className="text-[10px] text-[#1A1918]/50">{rev.location}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px] text-emerald-700 font-semibold">
                      <CheckCircle className="w-3 h-3 text-emerald-600" />
                      <span>Verified Buyer · {rev.itemPurchased}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};
