// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Award, Cpu, Smile, ShieldCheck, Sparkles } from "lucide-react";

export type SmilecareWhyUsProps = {
  badge: string;
  heading: string;
  subheading: string;
  card1Title: string;
  card1Desc: string;
  card2Title: string;
  card2Desc: string;
  card3Title: string;
  card3Desc: string;
  card4Title: string;
  card4Desc: string;
};

export const whyUsComponents: Config["components"] = {
  Smilecare_WhyUs: {
    label: "🦷 Why Us — Bento Grid (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      card1Title: { type: "text", label: "Kartu 1 (Besar) — Judul" },
      card1Desc: { type: "textarea", label: "Kartu 1 (Besar) — Deskripsi" },
      card2Title: { type: "text", label: "Kartu 2 — Judul" },
      card2Desc: { type: "textarea", label: "Kartu 2 — Deskripsi" },
      card3Title: { type: "text", label: "Kartu 3 — Judul" },
      card3Desc: { type: "textarea", label: "Kartu 3 — Deskripsi" },
      card4Title: { type: "text", label: "Kartu 4 (Besar) — Judul" },
      card4Desc: { type: "textarea", label: "Kartu 4 (Besar) — Deskripsi" },
    },
    defaultProps: {
      badge: "Why Choose SmileCare",
      heading: "Why Choose SmileCare?",
      subheading:
        "We redefine the dental experience, focusing on your comfort, safety, and long-term oral health.",
      card1Title: "Experienced Dentists",
      card1Desc:
        "Our team comprises board-certified specialists dedicated to continuous learning and providing the highest standard of care.",
      card2Title: "Modern Technology",
      card2Desc: "State-of-the-art equipment for precise diagnostics and painless treatments.",
      card3Title: "Comfortable Clinic",
      card3Desc: "A relaxing spa-like environment designed to reduce dental anxiety.",
      card4Title: "Safe Sterilization",
      card4Desc:
        "We adhere strictly to international sterilization protocols to ensure a 100% safe and hygienic environment for every procedure.",
    },
    render: ({
      badge,
      heading,
      subheading,
      card1Title,
      card1Desc,
      card2Title,
      card2Desc,
      card3Title,
      card3Desc,
      card4Title,
      card4Desc,
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="about"
          className="py-16 md:py-24"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-bg-low, #eff4ff)",
            paddingTop: "4rem",
            paddingBottom: "5rem",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Section Heading */}
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3" style={{ textAlign: "center", maxWidth: "42rem", margin: "0 auto 3.5rem auto" }}>
              <div
                className="sc-badge inline-flex items-center gap-1.5"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.375rem",
                  backgroundColor: "var(--sc-primary-light, #e5eeff)",
                  color: "var(--sc-primary, #00685f)",
                  padding: "0.375rem 1rem",
                  borderRadius: "9999px",
                  fontSize: "0.75rem",
                  fontWeight: 800,
                  marginBottom: "0.75rem",
                }}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="badge" value={badge} tag="span" />
              </div>
              <h2
                className="sc-section-title text-2xl sm:text-4xl font-black tracking-tight"
                style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 900, margin: "0 0 0.75rem 0" }}
              >
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
              <p
                className="sc-section-subtitle text-sm sm:text-base leading-relaxed"
                style={{ color: "var(--sc-text-variant, #3d4947)", margin: 0 }}
              >
                <InlineText
                  id={componentId}
                  propName="subheading"
                  value={subheading}
                  tag="span"
                  multiline
                />
              </p>
            </div>

            {/* Bento Grid Layout */}
            <div className="sc-bento-grid grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Large Feature Card 1 */}
              <div
                className="sc-bento-card sc-bento-card-large md:col-span-2 rounded-3xl p-8 shadow-sm flex flex-col justify-between relative overflow-hidden group"
                style={{
                  backgroundColor: "var(--sc-card-bg, #ffffff)",
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  border: "1px solid var(--sc-border, rgba(0,104,95,0.12))",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div className="relative z-10 space-y-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xs"
                    style={{
                      width: "3.5rem",
                      height: "3.5rem",
                      borderRadius: "1rem",
                      backgroundColor: "var(--sc-primary-light, #e5eeff)",
                      color: "var(--sc-primary, #00685f)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Award className="w-7 h-7" />
                  </div>
                  <h3
                    className="text-xl sm:text-2xl font-black"
                    style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 900 }}
                  >
                    <InlineText id={componentId} propName="card1Title" value={card1Title} tag="span" />
                  </h3>
                  <p
                    className="text-sm max-w-md leading-relaxed"
                    style={{ color: "var(--sc-text-variant, #3d4947)" }}
                  >
                    <InlineText
                      id={componentId}
                      propName="card1Desc"
                      value={card1Desc}
                      tag="span"
                      multiline
                    />
                  </p>
                </div>
                <div
                  className="absolute right-4 bottom-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none"
                  style={{ position: "absolute", right: "1rem", bottom: "1rem", opacity: 0.06 }}
                >
                  <Award className="w-48 h-48" style={{ width: "12rem", height: "12rem", color: "var(--sc-primary, #00685f)" }} />
                </div>
              </div>

              {/* Small Feature Card 2 */}
              <div
                className="sc-bento-card rounded-3xl p-8 shadow-sm flex flex-col justify-center items-start text-left space-y-4"
                style={{
                  backgroundColor: "var(--sc-card-bg, #ffffff)",
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  border: "1px solid var(--sc-border, rgba(0,104,95,0.12))",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xs"
                  style={{
                    width: "3.5rem",
                    height: "3.5rem",
                    borderRadius: "1rem",
                    backgroundColor: "var(--sc-primary-light, #e5eeff)",
                    color: "var(--sc-primary, #00685f)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Cpu className="w-7 h-7" />
                </div>
                <h3
                  className="text-lg font-black"
                  style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 900 }}
                >
                  <InlineText id={componentId} propName="card2Title" value={card2Title} tag="span" />
                </h3>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--sc-text-variant, #3d4947)" }}
                >
                  <InlineText
                    id={componentId}
                    propName="card2Desc"
                    value={card2Desc}
                    tag="span"
                    multiline
                  />
                </p>
              </div>

              {/* Small Feature Card 3 */}
              <div
                className="sc-bento-card rounded-3xl p-8 shadow-sm flex flex-col justify-center items-start text-left space-y-4"
                style={{
                  backgroundColor: "var(--sc-card-bg, #ffffff)",
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  border: "1px solid var(--sc-border, rgba(0,104,95,0.12))",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                }}
              >
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xs"
                  style={{
                    width: "3.5rem",
                    height: "3.5rem",
                    borderRadius: "1rem",
                    backgroundColor: "var(--sc-primary-light, #e5eeff)",
                    color: "var(--sc-primary, #00685f)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Smile className="w-7 h-7" />
                </div>
                <h3
                  className="text-lg font-black"
                  style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 900 }}
                >
                  <InlineText id={componentId} propName="card3Title" value={card3Title} tag="span" />
                </h3>
                <p
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--sc-text-variant, #3d4947)" }}
                >
                  <InlineText
                    id={componentId}
                    propName="card3Desc"
                    value={card3Desc}
                    tag="span"
                    multiline
                  />
                </p>
              </div>

              {/* Large Feature Card 4 */}
              <div
                className="sc-bento-card sc-bento-card-large md:col-span-2 rounded-3xl p-8 shadow-sm flex flex-col justify-between relative overflow-hidden group"
                style={{
                  backgroundColor: "var(--sc-card-bg, #ffffff)",
                  borderRadius: "1.5rem",
                  padding: "2rem",
                  border: "1px solid var(--sc-border, rgba(0,104,95,0.12))",
                  position: "relative",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div className="relative z-10 space-y-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xs"
                    style={{
                      width: "3.5rem",
                      height: "3.5rem",
                      borderRadius: "1rem",
                      backgroundColor: "var(--sc-primary-light, #e5eeff)",
                      color: "var(--sc-primary, #00685f)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h3
                    className="text-xl sm:text-2xl font-black"
                    style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 900 }}
                  >
                    <InlineText id={componentId} propName="card4Title" value={card4Title} tag="span" />
                  </h3>
                  <p
                    className="text-sm max-w-md leading-relaxed"
                    style={{ color: "var(--sc-text-variant, #3d4947)" }}
                  >
                    <InlineText
                      id={componentId}
                      propName="card4Desc"
                      value={card4Desc}
                      tag="span"
                      multiline
                    />
                  </p>
                </div>
                <div
                  className="absolute right-4 bottom-4 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none"
                  style={{ position: "absolute", right: "1rem", bottom: "1rem", opacity: 0.06 }}
                >
                  <ShieldCheck className="w-48 h-48" style={{ width: "12rem", height: "12rem", color: "var(--sc-primary, #00685f)" }} />
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
