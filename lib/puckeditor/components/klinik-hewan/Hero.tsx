"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// HeroSplit — split hero card: headline + subtitle + CTA,
// a featured pet image. Supports layout alignment (Image Kanan, Tengah, Kiri).
// ==========================================================================

export type HeroSplitProps = {
  imagePosition?: "right" | "center" | "left";
  titleDark: string;
  titleLight: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  badgeText: string;
  imageUrl: string;
  imageAlt: string;
};

export const heroComponents: Config["components"] = {
  HeroSplit: {
    label: "Hero (Split Image Card)",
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
      titleDark: { type: "text", label: "Headline (bold part)" },
      titleLight: { type: "text", label: "Headline (light part)" },
      subtitle: { type: "textarea", label: "Subtitle / Quote" },
      ctaLabel: { type: "text", label: "CTA Button Label" },
      ctaHref: { type: "text", label: "CTA Button Link" },
      badgeText: { type: "text", label: "Trust Badge Text" },
      imageUrl: imageField("Hero Image"),
      imageAlt: { type: "text", label: "Hero Image Alt Text" },
    },
    defaultProps: {
      imagePosition: "right",
      titleDark: "PetCare",
      titleLight: "your animal devoted",
      subtitle:
        '"Neque porro quisquam est qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit..."',
      ctaLabel: "Book Now",
      ctaHref: "#book",
      badgeText: "Succesfully treating your friends since 2001",
      imageUrl: "/assets/home_cat.png",
      imageAlt: "PetCare hero pet",
    },
    render: ({
      imagePosition = "right",
      titleDark = "",
      titleLight = "",
      subtitle = "",
      ctaLabel = "",
      ctaHref = "",
      badgeText = "",
      imageUrl = "",
      imageAlt = "",
      puck,
      id,
    }: Partial<HeroSplitProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      const isLeft = imagePosition === "left";
      const isCenter = imagePosition === "center";

      const cardStyle: React.CSSProperties = isCenter
        ? {
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            padding: "60px 40px 0 40px",
          }
        : isLeft
        ? {
            gridTemplateColumns: "0.9fr 1.1fr",
          }
        : {
            gridTemplateColumns: "1.1fr 0.9fr",
          };

      const contentStyle: React.CSSProperties = isCenter
        ? {
            alignItems: "center",
            textAlign: "center",
            marginBottom: "30px",
          }
        : isLeft
        ? { order: 2 }
        : { order: 1 };

      const imageContainerStyle: React.CSSProperties = isCenter
        ? {
            justifyContent: "center",
            width: "100%",
            maxWidth: "560px",
            margin: "0 auto -70px auto",
          }
        : isLeft
        ? { order: 1, justifyContent: "flex-start" }
        : { order: 2, justifyContent: "flex-end" };

      return (
        <section className="hero-section" id="hero">
          <div className="hero-card" style={cardStyle}>
            <div className="hero-content" style={contentStyle}>
              <h1 className="hero-title" style={isCenter ? { textAlign: "center" } : undefined}>
                <InlineText id={componentId} propName="titleDark" value={titleDark} tag="span" className="title-dark" />{" "}
                <InlineText id={componentId} propName="titleLight" value={titleLight} tag="span" className="title-light" />
              </h1>
              <InlineText id={componentId} propName="subtitle" value={subtitle} tag="p" className="hero-subtitle" style={isCenter ? { margin: "0 auto 30px auto", textAlign: "center" } : undefined} multiline />
              <a className="btn btn-terracotta btn-hero-cta open-booking-modal" style={isCenter ? { alignSelf: "center" } : undefined} href={ctaHref || "#book"}>
                <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
              </a>
              <div className="hero-badge" style={isCenter ? { textAlign: "center", marginTop: "30px" } : undefined}>
                <InlineText id={componentId} propName="badgeText" value={badgeText} tag="p" />
              </div>
            </div>
            <div className="hero-image-container" style={imageContainerStyle}>
              <InlineImage
                id={componentId}
                propName="imageUrl"
                src={imageUrl}
                alt={imageAlt}
                className="hero-cat-image"
              />
            </div>
          </div>
        </section>
      );
    },
  },
};
