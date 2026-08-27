// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// HeroSplit — split hero card: headline + subtitle + CTA on the left,
// a featured pet image on the right. Matches the original "hero-card" layout.
// ==========================================================================

export type HeroSplitProps = {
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
      titleDark,
      titleLight,
      subtitle,
      ctaLabel,
      ctaHref,
      badgeText,
      imageUrl,
      imageAlt,
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;
      return (
        <section className="hero-section" id="hero">
          <div className="hero-card">
            <div className="hero-content">
              <h1 className="hero-title">
                <InlineText id={componentId} propName="titleDark" value={titleDark} tag="span" className="title-dark" />{" "}
                <InlineText id={componentId} propName="titleLight" value={titleLight} tag="span" className="title-light" />
              </h1>
              <InlineText id={componentId} propName="subtitle" value={subtitle} tag="p" className="hero-subtitle" multiline />
              <a className="btn btn-terracotta btn-hero-cta open-booking-modal" href={ctaHref || "#book"}>
                <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
              </a>
              <div className="hero-badge">
                <InlineText id={componentId} propName="badgeText" value={badgeText} tag="p" />
              </div>
            </div>
            <div className="hero-image-container">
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
