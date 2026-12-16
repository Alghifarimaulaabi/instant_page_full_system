"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { ArrowUpRight } from "lucide-react";

export type ModeLookbookProps = {
  eyebrow: string;
  heading: string;
  quote: string;
  quoteAuthor: string;
  look1Title: string;
  look1Image: string;
  look2Title: string;
  look2Image: string;
  look3Title: string;
  look3Image: string;
  ctaLabel: string;
  ctaHref: string;
};

export const lookbookComponents: Config["components"] = {
  Mode_Lookbook: {
    label: "👗 Editorial Lookbook Spread (MODE.)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil (Eyebrow)" },
      heading: { type: "text", label: "Judul Lookbook" },
      quote: { type: "textarea", label: "Kutipan Editorial Fashion" },
      quoteAuthor: { type: "text", label: "Penulis Kutipan" },
      look1Title: { type: "text", label: "Judul Look 1 (Hero)" },
      look1Image: imageField("Foto Look 1 (Besar)"),
      look2Title: { type: "text", label: "Judul Look 2" },
      look2Image: imageField("Foto Look 2"),
      look3Title: { type: "text", label: "Judul Look 3" },
      look3Image: imageField("Foto Look 3"),
      ctaLabel: { type: "text", label: "Label Link CTA" },
      ctaHref: { type: "text", label: "Tujuan Link CTA" },
    },
    defaultProps: {
      eyebrow: "VOLUME 04 / LOOKBOOK",
      heading: "Art of Understated Luxury",
      quote: "Fashion is the armor to survive the reality of everyday life. Simplicity is the keynote of all true elegance.",
      quoteAuthor: "— Coco Chanel & MODE. Atelier",
      look1Title: "Look 01 — Architectural Silhouette",
      look1Image:
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85",
      look2Title: "Look 02 — Minimalist Fluidity",
      look2Image:
        "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=85",
      look3Title: "Look 03 — Modern Tailored Essentials",
      look3Image:
        "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85",
      ctaLabel: "EXPLORE COMPLETE LOOKBOOK",
      ctaHref: "#shop",
    },
    render: ({
      eyebrow = "VOLUME 04 / LOOKBOOK",
      heading = "Art of Understated Luxury",
      quote = "Fashion is the armor to survive...",
      quoteAuthor = "— MODE. Atelier",
      look1Title = "Look 01",
      look1Image = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85",
      look2Title = "Look 02",
      look2Image = "https://images.unsplash.com/photo-1485230895905-ec40ba36b9bc?auto=format&fit=crop&w=800&q=85",
      look3Title = "Look 03",
      look3Image = "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=800&q=85",
      ctaLabel = "EXPLORE COMPLETE LOOKBOOK",
      ctaHref = "#shop",
      puck,
      id,
    }: Partial<ModeLookbookProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="lookbook"
          className="py-20 sm:py-28 border-b"
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            borderColor: "var(--mode-border, rgba(26,25,24,0.08))",
            color: "var(--mode-text, #1A1918)",
          }}
        >
          <div className="mode-container space-y-14 sm:space-y-20">
            {/* Header & Editorial Quote */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <div className="lg:col-span-6 space-y-3.5">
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

              <div className="lg:col-span-6 space-y-2.5 border-l-2 pl-6 sm:pl-8" style={{ borderColor: "var(--mode-primary, #B38B6D)" }}>
                <p
                  className="mode-serif text-base sm:text-lg italic font-normal leading-relaxed"
                  style={{
                    fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)",
                    color: "var(--mode-text-muted, rgba(26,25,24,0.85))",
                  }}
                >
                  “
                  <InlineText id={componentId} propName="quote" value={quote} tag="span" multiline />
                  ”
                </p>
                <p className="text-[10px] font-bold tracking-[0.22em] uppercase" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                  <InlineText id={componentId} propName="quoteAuthor" value={quoteAuthor} tag="span" />
                </p>
              </div>
            </div>

            {/* Asymmetrical Editorial Grid (Spread) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
              {/* Left Large Look */}
              <div className="lg:col-span-7 flex">
                <div
                  className="mode-img-zoom relative rounded-2xl overflow-hidden aspect-4/5 lg:aspect-auto shadow-md group w-full h-full min-h-[440px] lg:min-h-[520px]"
                  style={{ backgroundColor: "var(--mode-surface-soft, #EFECE6)" }}
                >
                  <InlineImage
                    id={componentId}
                    propName="look1Image"
                    src={look1Image}
                    alt={look1Title}
                    className="w-full h-full object-cover object-center filter contrast-[1.02]"
                    style={{ width: "100%", height: "100%" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />
                  <div className="absolute bottom-6 sm:bottom-8 left-6 sm:left-8 right-6 sm:right-8 z-10 flex items-center justify-between gap-4 text-white pointer-events-none">
                    <div className="space-y-1">
                      <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.22em] uppercase text-white/70 block">
                        EDITORIAL SPREAD
                      </span>
                      <h3
                        className="mode-serif text-xl sm:text-2xl font-normal leading-tight"
                        style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                      >
                        {look1Title}
                      </h3>
                    </div>
                    <a
                      href={ctaHref || "#shop"}
                      className="w-11 h-11 rounded-none bg-white/20 backdrop-blur-md flex items-center justify-center text-white hover:bg-white hover:text-black transition-colors shrink-0 pointer-events-auto"
                    >
                      <ArrowUpRight className="w-5 h-5" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Right Stacked 2 Looks */}
              <div className="lg:col-span-5 flex flex-col justify-between gap-6">
                {/* Look 2 */}
                <div
                  className="mode-img-zoom relative rounded-2xl overflow-hidden aspect-16/10 shadow-md group h-full"
                  style={{ backgroundColor: "var(--mode-surface-soft, #EFECE6)" }}
                >
                  <InlineImage
                    id={componentId}
                    propName="look2Image"
                    src={look2Image}
                    alt={look2Title}
                    className="w-full h-full object-cover object-center filter contrast-[1.02]"
                    style={{ width: "100%", height: "100%" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-6 right-6 z-10 text-white space-y-1 pointer-events-none">
                    <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-white/70 block">
                      LOOK 02
                    </span>
                    <h4
                      className="mode-serif text-lg font-normal leading-tight"
                      style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                    >
                      {look2Title}
                    </h4>
                  </div>
                </div>

                {/* Look 3 */}
                <div
                  className="mode-img-zoom relative rounded-2xl overflow-hidden aspect-16/10 shadow-md group h-full"
                  style={{ backgroundColor: "var(--mode-surface-soft, #EFECE6)" }}
                >
                  <InlineImage
                    id={componentId}
                    propName="look3Image"
                    src={look3Image}
                    alt={look3Title}
                    className="w-full h-full object-cover object-center filter contrast-[1.02]"
                    style={{ width: "100%", height: "100%" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent pointer-events-none" />
                  <div className="absolute bottom-5 left-6 right-6 z-10 text-white space-y-1 pointer-events-none">
                    <span className="text-[9px] font-bold tracking-[0.22em] uppercase text-white/70 block">
                      LOOK 03
                    </span>
                    <h4
                      className="mode-serif text-lg font-normal leading-tight"
                      style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                    >
                      {look3Title}
                    </h4>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Explore Link */}
            <div className="text-center pt-6">
              <a href={ctaHref || "#shop"} className="mode-btn-underline">
                <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
              </a>
            </div>
          </div>
        </section>
      );
    },
  },
};
