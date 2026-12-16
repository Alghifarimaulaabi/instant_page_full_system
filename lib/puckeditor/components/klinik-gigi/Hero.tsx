"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

export type KlinikGigiHeroProps = {
  imagePosition?: "right" | "center" | "left";
  badge: string;
  heading: string;
  headingHighlight: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  imageUrl: string;
  imageAlt: string;
};

export const heroComponents: Config["components"] = {
  KlinikGigiHero: {
    label: "🦷 Hero — Klinik Gigi",
    fields: {
      imagePosition: {
        type: "select",
        label: "🖼️ Tata Letak & Posisi Gambar",
        options: [
          { label: "Gambar di Kanan (Teks Kiri)", value: "right" },
          { label: "Gambar di Tengah (Teks Tengah)", value: "center" },
          { label: "Gambar di Kiri (Teks Kanan)", value: "left" },
        ],
      },
      badge:            { type: "text", label: "Badge Text" },
      heading:          { type: "text", label: "Heading" },
      headingHighlight: { type: "text", label: "Heading (Highlighted)" },
      subtitle:         { type: "textarea", label: "Subtitle" },
      ctaLabel:         { type: "text", label: "CTA Button Label" },
      ctaHref:          { type: "text", label: "CTA Button URL" },
      imageUrl:         imageField("Hero Image"),
      imageAlt:         { type: "text", label: "Hero Image Alt" },
    },
    defaultProps: {
      imagePosition:    "right",
      badge:            "Klinik Gigi Terpercaya",
      heading:          "Senyum Sehat,",
      headingHighlight: "Hidup Bahagia",
      subtitle:         "Kami memberikan perawatan gigi terbaik dengan teknologi modern dan dokter gigi berpengalaman.",
      ctaLabel:         "Buat Janji Sekarang",
      ctaHref:          "#kontak",
      imageUrl:         "https://placehold.co/800x600/10b981/ffffff?text=Klinik+Gigi",
      imageAlt:         "Klinik Gigi Hero",
    },
    render: ({
      imagePosition = "right",
      badge = "", heading = "", headingHighlight = "", subtitle = "",
      ctaLabel = "", ctaHref = "", imageUrl = "", imageAlt = "",
      puck, id }: Partial<KlinikGigiHeroProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      const isLeft = imagePosition === "left";
      const isCenter = imagePosition === "center";

      const sectionStyle: React.CSSProperties = isCenter
        ? {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "80px 40px",
            gap: "40px",
            backgroundColor: "var(--theme-background, #f0fdf4)",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }
        : isLeft
        ? {
            display: "flex",
            flexDirection: "row-reverse",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "80px 60px",
            gap: "48px",
            backgroundColor: "var(--theme-background, #f0fdf4)",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          }
        : {
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "80px 60px",
            gap: "48px",
            backgroundColor: "var(--theme-background, #f0fdf4)",
            fontFamily: "'Plus Jakarta Sans', sans-serif",
          };

      const contentStyle: React.CSSProperties = isCenter
        ? { maxWidth: "680px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }
        : { flex: 1, maxWidth: "560px" };

      return (
        <section style={sectionStyle}>
          <div style={contentStyle}>
            <span style={{
              display: "inline-block", backgroundColor: "var(--theme-primary-light, #d1fae5)", color: "var(--theme-primary, #065f46)",
              borderRadius: "999px", padding: "4px 16px", fontSize: "13px",
              fontWeight: 600, marginBottom: "20px",
            }}><InlineText id={componentId} propName="badge" value={badge} tag="span" /></span>
            <h1 style={{ fontSize: "clamp(36px,5vw,56px)", fontWeight: 800, lineHeight: 1.15, color: "var(--theme-heading, var(--theme-text, #1f2937))", margin: "0 0 16px" }}>
              <InlineText id={componentId} propName="heading" value={heading} tag="span" />{" "}
              <InlineText id={componentId} propName="headingHighlight" value={headingHighlight} tag="span" style={{ color: "var(--theme-primary, #10b981)" }} />
            </h1>
            <p style={{ fontSize: "17px", color: "var(--theme-text-muted, #6b7280)", lineHeight: 1.7, marginBottom: "32px" }}><InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" multiline /></p>
            <a href={ctaHref || "#kontak"} className="open-booking-modal" style={{
              display: "inline-block", backgroundColor: "var(--theme-primary, #10b981)", color: "var(--theme-button-text, #fff)",
              padding: "14px 32px", borderRadius: "12px", fontWeight: 700,
              fontSize: "15px", textDecoration: "none",
            }}><InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" /></a>
          </div>
          <div style={{ flex: isCenter ? "none" : 1, display: "flex", justifyContent: "center", width: isCenter ? "100%" : undefined }}>
            <InlineImage
              id={componentId}
              propName="imageUrl"
              src={imageUrl}
              alt={imageAlt}
              style={{
                width: "100%", maxWidth: "480px", borderRadius: "24px",
                objectFit: "cover", boxShadow: "0 20px 60px var(--theme-primary-glow, rgba(16,185,129,0.15))",
              }}
            />
          </div>
        </section>
      );
    },
  },
};
