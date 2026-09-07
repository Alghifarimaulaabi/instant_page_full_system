// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { imageField } from "@/lib/puckeditor/fields";
import { ArrowUpRight, ArrowDown } from "lucide-react";

function InstagramIcon({ className = "w-3.5 h-3.5 stroke-[1.75]" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export type ModeHeroProps = {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  scrollHintText: string;
  scrollHintHref: string;
  imageUrl: string;
  imageAlt: string;
  stampTextTop: string;
  stampTextBottom: string;
  instagramUrl: string;
  pinterestUrl: string;
  tiktokUrl: string;
  layoutAlignment?: "left" | "center" | "right";
  imagePosition?: "left" | "center" | "right";
};

export const heroComponents: Config["components"] = {
  Mode_Hero: {
    label: "👗 Hero Editorial (MODE.)",
    fields: {
      layoutAlignment: {
        type: "select",
        label: "🖼️ Tata Letak & Posisi Gambar",
        options: [
          { label: "Gambar di Kiri (Visual First)", value: "left" },
          { label: "Gambar di Tengah (Simetris)", value: "center" },
          { label: "Gambar di Kanan (Standar Editorial)", value: "right" },
        ],
      },
      eyebrow: { type: "text", label: "Tagline Kecil (Eyebrow)" },
      headingLine1: { type: "text", label: "Judul Baris 1 (Reguler Serif)" },
      headingLine2: { type: "text", label: "Judul Baris 2 (Italic Serif Aksen)" },
      description: { type: "textarea", label: "Deskripsi Singkat" },
      primaryCtaLabel: { type: "text", label: "Label Tombol Utama (Shop Now)" },
      primaryCtaHref: { type: "text", label: "Link Tombol Utama" },
      secondaryCtaLabel: { type: "text", label: "Label Tombol Sekunder (Underline)" },
      secondaryCtaHref: { type: "text", label: "Link Tombol Sekunder" },
      scrollHintText: { type: "text", label: "Teks Navigasi Scroll Bawah" },
      scrollHintHref: { type: "text", label: "Target Scroll (Anchor)" },
      imageUrl: imageField("Foto Model Utama (High Fashion Portrait)"),
      imageAlt: { type: "text", label: "Alt Teks Foto Model" },
      stampTextTop: { type: "text", label: "Teks Stempel Atas (Melingkar)" },
      stampTextBottom: { type: "text", label: "Teks Stempel Bawah" },
      instagramUrl: { type: "text", label: "Link Profil Instagram" },
      pinterestUrl: { type: "text", label: "Link Profil Pinterest" },
      tiktokUrl: { type: "text", label: "Link Profil TikTok" },
    },
    defaultProps: {
      layoutAlignment: "right",
      eyebrow: "NEW COLLECTION",
      headingLine1: "Elevate Your",
      headingLine2: "Every Moment",
      description: "Timeless style crafted for confidence, designed for every you.",
      primaryCtaLabel: "SHOP NOW",
      primaryCtaHref: "#shop",
      secondaryCtaLabel: "EXPLORE COLLECTION",
      secondaryCtaHref: "#collection",
      scrollHintText: "SCROLL TO DISCOVER",
      scrollHintHref: "#marquee",
      imageUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
      imageAlt: "Editorial fashion model in tailored camel blazer",
      stampTextTop: "TIMELESS STYLE",
      stampTextBottom: "MODERN ESSENCE",
      instagramUrl: "https://instagram.com",
      pinterestUrl: "https://pinterest.com",
      tiktokUrl: "https://tiktok.com",
    },
    render: ({
      layoutAlignment = "right",
      imagePosition,
      eyebrow = "NEW COLLECTION",
      headingLine1 = "Elevate Your",
      headingLine2 = "Every Moment",
      description = "Timeless style crafted for confidence, designed for every you.",
      primaryCtaLabel = "SHOP NOW",
      primaryCtaHref = "#shop",
      secondaryCtaLabel = "EXPLORE COLLECTION",
      secondaryCtaHref = "#collection",
      scrollHintText = "SCROLL TO DISCOVER",
      scrollHintHref = "#marquee",
      imageUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=85",
      imageAlt = "Editorial fashion model in tailored camel blazer",
      stampTextTop = "TIMELESS STYLE",
      stampTextBottom = "MODERN ESSENCE",
      instagramUrl = "#",
      pinterestUrl = "#",
      tiktokUrl = "#",
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;
      const effectiveAlignment = layoutAlignment || imagePosition || "right";
      const isCenter = effectiveAlignment === "center";
      const isLeft = effectiveAlignment === "left";

      return (
        <section
          id="home"
          className="mode-hero relative overflow-hidden pt-4 pb-12 sm:pt-8 sm:pb-16 lg:pt-12 lg:pb-24"
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            color: "var(--mode-text, #1A1918)",
          }}
        >
          <div className="mode-container relative z-10">
            <div
              className={`grid gap-8 lg:gap-12 items-center ${
                isCenter
                  ? "grid-cols-1 text-center max-w-4xl mx-auto"
                  : "grid-cols-1 lg:grid-cols-12"
              }`}
            >
              {/* ======================================================== */}
              {/* 1. TEXT COLUMN                                           */}
              {/* ======================================================== */}
              <div
                className={`space-y-6 sm:space-y-8 ${
                  isCenter
                    ? "order-1 flex flex-col items-center"
                    : isLeft
                    ? "lg:col-span-6 lg:order-2"
                    : "lg:col-span-6 lg:order-1"
                }`}
              >
                {/* Eyebrow Tagline with elegant horizontal bar */}
                <div
                  className={`flex items-center gap-3 ${
                    isCenter ? "justify-center" : ""
                  }`}
                >
                  <span
                    className="text-[11px] sm:text-xs font-semibold tracking-[0.24em] uppercase"
                    style={{ color: "var(--mode-text, #1A1918)" }}
                  >
                    <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                  </span>
                  <span
                    className="w-10 sm:w-14 h-[1px]"
                    style={{ backgroundColor: "var(--mode-border-strong, rgba(26,25,24,0.3))" }}
                  />
                </div>

                {/* Main Headline (Line 1 Display Serif, Line 2 Italic Serif Accent) */}
                <h1
                  className="mode-serif tracking-[-0.01em] leading-[1.06]"
                  style={{
                    fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)",
                    fontSize: "clamp(2.8rem, 6.2vw, 5.4rem)",
                    fontWeight: 400,
                  }}
                >
                  <span
                    className="block text-[#1A1918]"
                    style={{ color: "var(--mode-text, #1A1918)" }}
                  >
                    <InlineText id={componentId} propName="headingLine1" value={headingLine1} tag="span" />
                  </span>
                  <span
                    className="block italic font-normal"
                    style={{
                      color: "var(--mode-primary, #B38B6D)",
                      fontStyle: "italic",
                    }}
                  >
                    <InlineText id={componentId} propName="headingLine2" value={headingLine2} tag="span" />
                  </span>
                </h1>

                {/* Subtitle Description */}
                <p
                  className="text-xs sm:text-sm md:text-base leading-relaxed max-w-md font-normal"
                  style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.72))" }}
                >
                  <InlineText
                    id={componentId}
                    propName="description"
                    value={description}
                    tag="span"
                    multiline
                  />
                </p>

                {/* CTA Buttons Row */}
                <div
                  className={`flex items-center gap-6 pt-2 ${
                    isCenter ? "justify-center flex-wrap" : "flex-wrap"
                  }`}
                >
                  <a
                    href={primaryCtaHref || "#shop"}
                    className="mode-btn-primary"
                    style={{
                      backgroundColor: "var(--mode-secondary, #1A1918)",
                    }}
                  >
                    <span>{primaryCtaLabel || "SHOP NOW"}</span>
                    <ArrowUpRight className="w-4 h-4 stroke-[2]" />
                  </a>

                  <a
                    href={secondaryCtaHref || "#collection"}
                    className="mode-btn-underline"
                  >
                    <span>{secondaryCtaLabel || "EXPLORE COLLECTION"}</span>
                  </a>
                </div>

                {/* Social Icons & Scroll Hint Meta */}
                <div
                  className={`pt-6 sm:pt-10 flex items-center gap-5 text-[10px] tracking-[0.18em] uppercase ${
                    isCenter ? "justify-center" : ""
                  }`}
                  style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.65))" }}
                >
                  {/* Social Icons */}
                  <div className="flex items-center gap-3">
                    <a
                      href={instagramUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 hover:text-[#1A1918] transition-colors"
                      aria-label="Instagram"
                    >
                      <InstagramIcon className="w-3.5 h-3.5 stroke-[1.75]" />
                    </a>
                    <a
                      href={pinterestUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 hover:text-[#1A1918] transition-colors font-bold text-xs"
                      aria-label="Pinterest"
                    >
                      P
                    </a>
                    <a
                      href={tiktokUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 hover:text-[#1A1918] transition-colors font-bold text-xs"
                      aria-label="TikTok"
                    >
                      ♪
                    </a>
                  </div>

                  {/* Vertical Divider */}
                  <span
                    className="w-[1px] h-4"
                    style={{ backgroundColor: "var(--mode-border-strong, rgba(26,25,24,0.25))" }}
                  />

                  {/* Scroll Down Hint */}
                  <a
                    href={scrollHintHref || "#marquee"}
                    className="flex items-center gap-1.5 font-bold hover:text-[#1A1918] transition-colors no-underline text-inherit cursor-pointer"
                  >
                    <span>{scrollHintText || "SCROLL TO DISCOVER"}</span>
                    <ArrowDown className="w-3 h-3 stroke-[2.2] animate-bounce" />
                  </a>
                </div>
              </div>

              {/* ======================================================== */}
              {/* 2. VISUAL SHOWCASE COLUMN                                */}
              {/* ======================================================== */}
              <div
                className={`relative ${
                  isCenter
                    ? "order-2 w-full max-w-lg mx-auto"
                    : isLeft
                    ? "lg:col-span-6 lg:order-1"
                    : "lg:col-span-6 lg:order-2"
                }`}
              >
                {/* Visual Image Container with subtle soft shadow & rounded arch motif */}
                <div
                  className="relative mx-auto rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 aspect-3/4 max-w-md lg:max-w-none"
                  style={{
                    backgroundColor: "var(--mode-surface-soft, #EFECE6)",
                  }}
                >
                  <img
                    src={imageUrl}
                    alt={imageAlt || "MODE. Fashion Editorial Model"}
                    className="w-full h-full object-cover object-top filter contrast-[1.03]"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src =
                        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=85";
                    }}
                  />

                  {/* Architectural warm shadow vignette overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(246,244,240,0.08) 0%, rgba(26,25,24,0.12) 100%)",
                    }}
                  />
                </div>

                {/* Circular Rotating Stamp Badge (Top Right of image) */}
                <div className="absolute -top-4 -right-2 sm:-top-6 sm:-right-4 lg:-top-6 lg:-right-6 z-20 pointer-events-none select-none">
                  <div className="relative w-24 h-24 sm:w-32 sm:h-32 flex items-center justify-center">
                    {/* SVG Circular Text Path */}
                    <svg
                      viewBox="0 0 100 100"
                      className="w-full h-full mode-stamp-rotate"
                      style={{ overflow: "visible" }}
                    >
                      <path
                        id={`circlePath-${componentId}`}
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="transparent"
                      />
                      <text
                        className="text-[9px] sm:text-[10px] uppercase font-semibold tracking-[0.24em]"
                        style={{ fill: "var(--mode-text-muted, #736D65)" }}
                      >
                        <textPath
                          href={`#circlePath-${componentId}`}
                          startOffset="50%"
                          textAnchor="middle"
                        >
                          {stampTextTop} • {stampTextBottom} •
                        </textPath>
                      </text>
                    </svg>

                    {/* Central Star Emblem */}
                    <div
                      className="absolute w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold shadow-xs backdrop-blur-sm"
                      style={{
                        backgroundColor: "rgba(246, 244, 240, 0.85)",
                        border: "1px solid var(--mode-border, rgba(26,25,24,0.15))",
                        color: "var(--mode-primary, #B38B6D)",
                      }}
                    >
                      ★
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
