"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { ArrowRight } from "lucide-react";

// ==========================================================================
// Lumiere_Hero — full-viewport immersive hero for café & resto.
// Background photo + cinematic dark overlay, serif display headline,
// gold "Explore Menu" CTA + "Our Story" arrow link, scroll-down hint.
// ==========================================================================

export type LumiereHeroProps = {
  eyebrow: string;
  headingLine1: string;
  headingLine2: string;
  description: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  scrollHintLabel: string;
  imageUrl: string;
  imageAlt: string;
  overlayOpacity: number;
  layoutAlignment?: "left" | "center" | "right";
  imagePosition?: "left" | "center" | "right";
};

export const heroComponents: Config["components"] = {
  Lumiere_Hero: {
    label: "☕ Hero Imersif (Lumière)",
    fields: {
      layoutAlignment: {
        type: "select",
        label: "🖼️ Tata Letak & Posisi Konten",
        options: [
          { label: "Konten di Kiri (Standar)", value: "left" },
          { label: "Konten di Tengah (Simetris)", value: "center" },
          { label: "Konten di Kanan", value: "right" },
        ],
      },
      eyebrow: { type: "text", label: "Eyebrow / Tagline Kecil" },
      headingLine1: { type: "text", label: "Judul Baris 1" },
      headingLine2: { type: "text", label: "Judul Baris 2" },
      description: { type: "textarea", label: "Deskripsi Singkat" },
      primaryCtaLabel: { type: "text", label: "Label Tombol Utama" },
      primaryCtaHref: { type: "text", label: "Link Tombol Utama" },
      secondaryCtaLabel: { type: "text", label: "Label Link Sekunder" },
      secondaryCtaHref: { type: "text", label: "Link Sekunder" },
      scrollHintLabel: { type: "text", label: "Teks Scroll Hint" },
      imageUrl: imageField("Foto Latar Hero (Interior Cafe)"),
      imageAlt: { type: "text", label: "Alt Foto Hero" },
      overlayOpacity: {
        type: "number",
        label: "Intensitas Overlay Gelap (0.2 - 0.9)",
        min: 0.2,
        max: 0.9,
        step: 0.05,
      },
    },
    defaultProps: {
      layoutAlignment: "left",
      eyebrow: "GOOD FOOD, GOOD MOOD",
      headingLine1: "Coffee, Cuisine",
      headingLine2: "& Cozy Vibes",
      description:
        "Nikmati perpaduan rasa, tekstur, dan pilihan hidangan inovatif, dalam suasana yang hangat dan bersahabat.",
      primaryCtaLabel: "EXPLORE MENU",
      primaryCtaHref: "#menu",
      secondaryCtaLabel: "OUR STORY",
      secondaryCtaHref: "#about",
      scrollHintLabel: "SCROLL DOWN",
      imageUrl:
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1920&q=80",
      imageAlt: "Suasana interior Lumière Café & Resto",
      overlayOpacity: 0.55,
    },
    render: ({
      layoutAlignment = "left",
      imagePosition,
      eyebrow = "",
      headingLine1 = "",
      headingLine2 = "",
      description = "",
      primaryCtaLabel = "",
      primaryCtaHref = "",
      secondaryCtaLabel = "",
      secondaryCtaHref = "",
      scrollHintLabel = "",
      imageUrl = "",
      imageAlt = "",
      overlayOpacity = 0.55,
      puck,
      id,
    }: Partial<LumiereHeroProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      const effectiveAlignment = layoutAlignment || imagePosition || "left";
      const isCenter = effectiveAlignment === "center";
      const isRight = effectiveAlignment === "right";

      return (
        <section
          id="home"
          className="lm-hero"
          style={{
            position: "relative",
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            overflow: "hidden",
            backgroundColor: "var(--lm-bg, #0B1424)",
          }}
        >
          {/* Background photo + cinematic overlay */}
          <div
            className="lm-hero-bg"
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 0,
            }}
          >
            <InlineImage
              id={componentId}
              propName="imageUrl"
              src={imageUrl}
              alt={imageAlt || "Suasana cafe"}
              className="lm-hero-bg-img"
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
            <div
              className="lm-hero-overlay"
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "linear-gradient(180deg, color-mix(in srgb, var(--lm-bg, #0B1424) 62%, transparent) 0%, color-mix(in srgb, var(--lm-bg, #0B1424) 38%, transparent) 42%, color-mix(in srgb, var(--lm-bg, #0B1424) 90%, transparent) 100%)",
                opacity: overlayOpacity,
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Content */}
          <div
            className="lm-container lm-hero-content"
            style={{
              position: "relative",
              zIndex: 2,
              width: "100%",
              maxWidth: "1280px",
              margin: "0 auto",
              padding: "9rem 2rem 7rem",
              display: "flex",
              flexDirection: "column",
              alignItems: isCenter ? "center" : isRight ? "flex-end" : "flex-start",
              textAlign: isCenter ? "center" : isRight ? "right" : "left",
            }}
          >
            <p
              className="lm-eyebrow"
              style={{
                fontSize: "0.72rem",
                fontWeight: 600,
                letterSpacing: "0.38em",
                textTransform: "uppercase",
                color: "var(--lm-gold)",
                margin: "0 0 1.6rem",
              }}
            >
              <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
            </p>

            <h1
              className="lm-hero-title"
              style={{
                fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                fontSize: "clamp(2.6rem, 5.6vw, 4.6rem)",
                fontWeight: 500,
                lineHeight: 1.12,
                letterSpacing: "0.01em",
                color: "var(--lm-cream, #F2EBDD)",
                margin: isCenter ? "0 auto 1.8rem" : isRight ? "0 0 1.8rem auto" : "0 0 1.8rem",
                maxWidth: isCenter ? "800px" : "640px",
                textAlign: isCenter ? "center" : isRight ? "right" : "left",
              }}
            >
              <InlineText id={componentId} propName="headingLine1" value={headingLine1} tag="span" />
              <br />
              <InlineText id={componentId} propName="headingLine2" value={headingLine2} tag="span" />
            </h1>

            <p
              className="lm-hero-desc"
              style={{
                fontSize: "0.95rem",
                lineHeight: 1.85,
                color: "var(--lm-cream-muted)",
                maxWidth: isCenter ? "540px" : "430px",
                margin: isCenter ? "0 auto 2.4rem" : isRight ? "0 0 2.4rem auto" : "0 0 2.4rem",
                textAlign: isCenter ? "center" : isRight ? "right" : "left",
              }}
            >
              <InlineText
                id={componentId}
                propName="description"
                value={description}
                tag="span"
                multiline
              />
            </p>

            <div
              className="lm-hero-cta"
              style={{
                display: "flex",
                alignItems: "center",
                gap: "2rem",
                flexWrap: "wrap",
                justifyContent: isCenter ? "center" : isRight ? "flex-end" : "flex-start",
              }}
            >
              <a
                href={primaryCtaHref || "#menu"}
                className="lm-btn-gold"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: "0.95rem 2.1rem",
                  borderRadius: "999px",
                  backgroundColor: "var(--lm-gold)",
                  color: "var(--lm-bg, #0B1424)",
                  fontSize: "0.68rem",
                  fontWeight: 700,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  textDecoration: "none",
                  transition: "all 0.3s ease",
                  boxShadow: "0 8px 24px var(--lm-gold-22",
                }}
              >
                <InlineText id={componentId} propName="primaryCtaLabel" value={primaryCtaLabel} tag="span" />
              </a>

              <a
                href={secondaryCtaHref || "#about"}
                className="lm-link-arrow"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.6rem",
                  fontSize: "0.68rem",
                  fontWeight: 600,
                  letterSpacing: "0.24em",
                  textTransform: "uppercase",
                  color: "var(--lm-cream, #F2EBDD)",
                  textDecoration: "none",
                  borderBottom: "1px solid var(--lm-border-strong, var(--lm-cream-30)",
                  paddingBottom: "0.45rem",
                  transition: "all 0.3s ease",
                }}
              >
                <InlineText id={componentId} propName="secondaryCtaLabel" value={secondaryCtaLabel} tag="span" />
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Scroll-down hint */}
          <div
            className="lm-scroll-hint"
            style={{
              position: "absolute",
              bottom: "2.2rem",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 2,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.7rem",
              pointerEvents: "none",
            }}
          >
            <div
              className="lm-scroll-mouse"
              style={{
                width: "22px",
                height: "34px",
                borderRadius: "12px",
                border: "1.5px solid var(--lm-border-strong, var(--lm-cream-50)",
                display: "flex",
                justifyContent: "center",
                paddingTop: "6px",
              }}
            >
              <span
                className="lm-scroll-wheel"
                style={{
                  width: "3px",
                  height: "7px",
                  borderRadius: "3px",
                  backgroundColor: "var(--lm-cream, #F2EBDD)",
                  animation: "lmScrollWheel 1.8s ease-in-out infinite",
                }}
              />
            </div>
            <span
              style={{
                fontSize: "0.58rem",
                fontWeight: 500,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                color: "var(--lm-cream-muted, var(--lm-cream-60)",
              }}
            >
              <InlineText id={componentId} propName="scrollHintLabel" value={scrollHintLabel} tag="span" />
            </span>
          </div>
        </section>
      );
    },
  },
};