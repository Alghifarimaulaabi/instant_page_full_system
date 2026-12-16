"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

type StatItem = { number: string; unit: string; description: string };

export type AboutSectionProps = {
  badge: string;
  headingMain: string;
  headingMuted: string;
  leftImageUrl: string;
  leftFeatures: { label: string }[];
  leftOverlayDesc: string;
  leftOverlayHeading: string;
  leftCtaLabel: string;
  leftCtaHref: string;
  rightImageUrl: string;
  rightOverlayDesc: string;
  stats: StatItem[];
};

export const aboutComponents: Config["components"] = {
  AboutSection: {
    label: "About Us (Dual Card + Stats)",
    fields: {
      badge: { type: "text", label: "Section Badge" },
      headingMain: { type: "text", label: "Heading (bold part)" },
      headingMuted: { type: "text", label: "Heading (muted part)" },
      leftImageUrl: imageField("Gambar Kartu Kiri"),
      leftFeatures: {
        type: "array",
        label: "Left Card Feature Tags",
        arrayFields: { label: { type: "text", label: "Feature" } },
        getItemSummary: (item: { label: string }) => item.label || "Feature",
        defaultItemProps: { label: "Preventive Care" },
        max: 4,
      },
      leftOverlayDesc: { type: "textarea", label: "Left Card Overlay Description" },
      leftOverlayHeading: { type: "text", label: "Left Card Bottom Heading" },
      leftCtaLabel: { type: "text", label: "Left Card CTA Label" },
      leftCtaHref: { type: "text", label: "Left Card CTA Link" },
      rightImageUrl: imageField("Gambar Kartu Kanan"),
      rightOverlayDesc: { type: "textarea", label: "Right Card Overlay Description" },
      stats: {
        type: "array",
        label: "Stats",
        arrayFields: {
          number: { type: "text", label: "Number" },
          unit: { type: "text", label: "Unit (%, /5, etc)" },
          description: { type: "textarea", label: "Description" },
        },
        getItemSummary: (item: StatItem) => `${item.number}${item.unit}`,
        defaultItemProps: { number: "92", unit: "%", description: "of pet owners report feeling more at ease." },
        max: 4,
      },
    },
    defaultProps: {
      badge: "[ About Us ]",
      headingMain: "Pet Care Built",
      headingMuted: "Around Your City",
      leftImageUrl: "/assets/about_card_left.png",
      leftFeatures: [{ label: "Preventive Care" }, { label: "Advanced Diagnostics" }, { label: "Holistic Wellness" }],
      leftOverlayDesc:
        "Our comprehensive assessments help identify subtle factors affecting your pet's health, vitality, and well-being.",
      leftOverlayHeading: "Caring for the Companion That Brings You Joy",
      leftCtaLabel: "Start Their Wellness Journey",
      leftCtaHref: "#contact",
      rightImageUrl: "/assets/about_card_right.png",
      rightOverlayDesc:
        "Receive expert guidance, personalized treatment, and continuous support that adapts as your pet's health needs change.",
      stats: [
        { number: "92", unit: "%", description: "of pet owners report feeling more at ease about their pets' health." },
        { number: "4.9", unit: "/5", description: "Average pet owner satisfaction with routine and preventive care." },
        { number: "87", unit: "%", description: "of pet owners remain compliant with their personalized preventive care plans." },
      ],
    },
    render: ({
      badge = "",
      headingMain = "",
      headingMuted = "",
      leftImageUrl = "",
      leftFeatures = [],
      leftOverlayDesc = "",
      leftOverlayHeading = "",
      leftCtaLabel = "",
      leftCtaHref = "",
      rightImageUrl = "",
      rightOverlayDesc = "",
      stats = [],
      puck,
      id,
    }: Partial<AboutSectionProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      return (
        <section className="about-section container" id="about">
          <InlineText id={componentId} propName="badge" value={badge} tag="div" className="section-badge" />
          <h2 className="section-heading">
            <InlineText id={componentId} propName="headingMain" value={headingMain} tag="span" /> <InlineText id={componentId} propName="headingMuted" value={headingMuted} tag="span" className="muted-text" />
          </h2>

          <div className="about-grid">
            <div className="about-card-custom left-custom-card">
              <InlineImage
                id={componentId}
                propName="leftImageUrl"
                src={leftImageUrl}
                alt={leftOverlayHeading}
                className="about-full-img"
                style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div className="about-card-overlay" style={{ pointerEvents: "none" }}>
                <div className="overlay-top">
                  <ul className="overlay-feature-list">
                    {leftFeatures.map((f, i) => (
                      <li key={i}>
                        <svg viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 5.5A2.5 2.5 0 1 0 12 10.5 2.5 2.5 0 1 0 12 5.5Z" />
                          <path d="M6 8A2 2 0 1 0 6 12 2 2 0 1 0 6 8Z" />
                          <path d="M18 8A2 2 0 1 0 18 12 2 2 0 1 0 18 8Z" />
                        </svg>
                        <span>{f.label}</span>
                      </li>
                    ))}
                  </ul>
                  <InlineText id={componentId} propName="leftOverlayDesc" value={leftOverlayDesc} tag="p" className="overlay-desc-text" multiline />
                </div>

                <div className="overlay-bottom">
                  <InlineText id={componentId} propName="leftOverlayHeading" value={leftOverlayHeading} tag="h3" className="overlay-heading" />
                  <a className="btn-primary-orange overlay-cta open-booking-modal" href={leftCtaHref} style={{ pointerEvents: "auto" }}>
                    <InlineText id={componentId} propName="leftCtaLabel" value={leftCtaLabel} tag="span" />
                  </a>
                </div>
              </div>
            </div>

            <div className="about-card-custom right-custom-card">
              <InlineImage
                id={componentId}
                propName="rightImageUrl"
                src={rightImageUrl}
                alt="About VetCare"
                className="about-full-img"
                style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }}
              />
              <div className="about-card-overlay" style={{ pointerEvents: "none" }}>
                <div className="overlay-bottom-right">
                  <InlineText id={componentId} propName="rightOverlayDesc" value={rightOverlayDesc} tag="p" className="overlay-desc-text" multiline />
                </div>
              </div>
            </div>
          </div>

          <div className="stats-grid">
            {stats.map((s, i) => (
              <React.Fragment key={i}>
                <div className="stat-item">
                  <div className="stat-number">
                    {s.number}
                    <span className="unit">{s.unit}</span>
                  </div>
                  <p className="stat-desc">{s.description}</p>
                </div>
                {i < stats.length - 1 && <div className="stat-divider" />}
              </React.Fragment>
            ))}
          </div>
        </section>
      );
    },
  },
};
