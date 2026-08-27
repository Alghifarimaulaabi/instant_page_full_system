// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

export type KlinikGigiHeroProps = {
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
      badge, heading, headingHighlight, subtitle,
      ctaLabel, ctaHref, imageUrl, imageAlt,
    puck, id }: any) => {
      const componentId = id || puck?.id;
      return (
      <section style={{
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "80px 60px", gap: "48px", backgroundColor: "#f0fdf4",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}>
        <div style={{ flex: 1, maxWidth: "560px" }}>
          <span style={{
            display: "inline-block", backgroundColor: "#d1fae5", color: "#065f46",
            borderRadius: "999px", padding: "4px 16px", fontSize: "13px",
            fontWeight: 600, marginBottom: "20px",
          }}><InlineText id={componentId} propName="badge" value={badge} tag="span" /></span>
          <h1 style={{ fontSize: "clamp(36px,5vw,56px)", fontWeight: 800, lineHeight: 1.15, color: "#1f2937", margin: "0 0 16px" }}>
            <InlineText id={componentId} propName="heading" value={heading} tag="span" />{" "}
            <InlineText id={componentId} propName="headingHighlight" value={headingHighlight} tag="span" style={{ color: "#10b981" }} />
          </h1>
          <p style={{ fontSize: "17px", color: "#6b7280", lineHeight: 1.7, marginBottom: "32px" }}><InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" multiline /></p>
          <a href={ctaHref || "#kontak"} className="open-booking-modal" style={{
            display: "inline-block", backgroundColor: "#10b981", color: "#fff",
            padding: "14px 32px", borderRadius: "12px", fontWeight: 700,
            fontSize: "15px", textDecoration: "none",
          }}><InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" /></a>
        </div>
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <InlineImage
            id={componentId}
            propName="imageUrl"
            src={imageUrl}
            alt={imageAlt}
            style={{
              width: "100%", maxWidth: "480px", borderRadius: "24px",
              objectFit: "cover", boxShadow: "0 20px 60px rgba(16,185,129,0.15)",
            }}
          />
        </div>
      </section>
      );
    },
  },
};
