"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { useSiteSocial } from "@/lib/puckeditor/SiteSocialContext";
import { resolveInstagramHref } from "@/lib/social-links";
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

function PinterestIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.374-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
    </svg>
  );
}

function TikTokIcon({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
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
      imageUrl: "/assets/mode-editorial-hero.jpg",
      imageAlt: "MODE. Editorial Fashion - Elevate Your Every Moment",
      stampTextTop: "TIMELESS STYLE",
      stampTextBottom: "MODERN ESSENCE",
      instagramUrl: "https://instagram.com",
      pinterestUrl: "https://pinterest.com",
      tiktokUrl: "https://tiktok.com",
    },
    render: function ModeHeroRender({
      layoutAlignment = "right",
      imagePosition,
      eyebrow = "NEW COLLECTION",
      headingLine1 = "Elevate Your",
      headingLine2 = "Every Moment",
      description = "Timeless style crafted for confidence.",
      primaryCtaLabel = "SHOP NOW",
      primaryCtaHref = "#shop",
      secondaryCtaLabel = "EXPLORE COLLECTION",
      secondaryCtaHref = "#collection",
      scrollHintText = "SCROLL TO DISCOVER",
      scrollHintHref = "#marquee",
      imageUrl = "/assets/mode-editorial-hero.jpg",
      imageAlt = "MODE. Editorial Fashion - Elevate Your Every Moment",
      stampTextTop = "TIMELESS STYLE",
      stampTextBottom = "MODERN ESSENCE",
      instagramUrl = "#",
      pinterestUrl = "#",
      tiktokUrl = "#",
      puck,
      id,
    }: Partial<ModeHeroProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const { socialInstagram } = useSiteSocial();
      const resolvedInstagramHref = resolveInstagramHref({
        siteInstagram: socialInstagram,
        propHref: instagramUrl,
        fallbackHref: "#",
      });
      const effectiveAlignment = layoutAlignment || imagePosition || "right";
      const isCenter = effectiveAlignment === "center";
      const isLeft = effectiveAlignment === "left";

      return (
        <section
          id="home"
          className="mode-hero relative overflow-hidden py-14 sm:py-20 lg:py-28"
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            color: "var(--mode-text, #1A1918)",
          }}
        >
          <div className="mode-container relative z-10">
            <div
              className={`grid gap-10 lg:gap-16 items-center ${
                isCenter
                  ? "grid-cols-1 text-center max-w-4xl mx-auto"
                  : "grid-cols-1 lg:grid-cols-12"
              }`}
            >
              {/* ======================================================== */}
              {/* 1. TEXT COLUMN                                           */}
              {/* ======================================================== */}
              <div
                className={`space-y-7 sm:space-y-9 ${
                  isCenter
                    ? "order-1 flex flex-col items-center"
                    : isLeft
                    ? "lg:col-span-6 lg:order-2"
                    : "lg:col-span-6 lg:order-1"
                }`}
              >
                {/* Eyebrow Tagline with elegant horizontal bar */}
                <div
                  className={`flex items-center gap-3.5 ${
                    isCenter ? "justify-center" : ""
                  }`}
                >
                  <span
                    className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase"
                    style={{ color: "var(--mode-text, #1A1918)" }}
                  >
                    <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                  </span>
                  <span
                    className="w-12 sm:w-16 h-[1px]"
                    style={{ backgroundColor: "var(--mode-border-strong, rgba(26,25,24,0.3))" }}
                  />
                </div>

                {/* Main Headline (Line 1 Display Serif, Line 2 Italic Serif Accent) */}
                <h1
                  className="mode-serif tracking-[-0.01em] leading-[1.10]"
                  style={{
                    fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)",
                    fontSize: "clamp(2.6rem, 5.8vw, 5.2rem)",
                    fontWeight: 400,
                  }}
                >
                  <span
                    className="block mb-1 sm:mb-2"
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
                  className="text-sm sm:text-base leading-relaxed max-w-lg font-normal"
                  style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.75))" }}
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
                  className={`flex items-center gap-6 sm:gap-8 pt-3 ${
                    isCenter ? "justify-center flex-wrap" : "flex-wrap"
                  }`}
                >
                  <a
                    href={primaryCtaHref || "#shop"}
                    className="mode-btn-primary shadow-lg"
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
                      href={resolvedInstagramHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 transition-opacity hover:opacity-75"
                      aria-label="Instagram"
                    >
                      <InstagramIcon className="w-3.5 h-3.5 stroke-[1.75]" />
                    </a>
                    <a
                      href={pinterestUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 transition-opacity hover:opacity-75 flex items-center justify-center"
                      aria-label="Pinterest"
                    >
                      <PinterestIcon className="w-3.5 h-3.5" />
                    </a>
                    <a
                      href={tiktokUrl || "#"}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1 transition-opacity hover:opacity-75 flex items-center justify-center"
                      aria-label="TikTok"
                    >
                      <TikTokIcon className="w-3.5 h-3.5" />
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
                    className="flex items-center gap-1.5 font-bold hover:underline transition-colors no-underline text-inherit cursor-pointer"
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
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    src={imageUrl || "/assets/mode-editorial-hero.jpg"}
                    alt={imageAlt || "MODE. Editorial Fashion - Elevate Your Every Moment"}
                    className="w-full h-full object-cover object-top filter contrast-[1.03]"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: "top",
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
                <div className="absolute -top-3 -right-1 sm:-top-4 sm:-right-3 lg:-top-5 lg:-right-5 z-20 pointer-events-none select-none">
                  <div className="relative w-20 h-20 sm:w-24 sm:h-24 flex items-center justify-center">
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

                    {/* Central Style Emblem (matching reference: STYLE in center) */}
                    <div
                      className="absolute w-9 h-9 sm:w-11 sm:h-11 rounded-full flex flex-col items-center justify-center text-[7px] sm:text-[8px] font-black tracking-[0.16em] uppercase shadow-xs backdrop-blur-xs select-none"
                      style={{
                        backgroundColor: "rgba(246, 244, 240, 0.9)",
                        border: "1px solid var(--mode-border, rgba(26,25,24,0.12))",
                        color: "var(--mode-text, #1A1918)",
                      }}
                    >
                      STYLE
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
