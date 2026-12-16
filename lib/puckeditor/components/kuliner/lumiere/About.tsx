"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// Lumiere_About — "Our Story" split section: framed photo + serif narrative,
// signature line, and a row of small stats (since / menu / rating).
// ==========================================================================

export type LumiereAboutProps = {
  eyebrow: string;
  heading: string;
  paragraph1: string;
  paragraph2: string;
  signatureName: string;
  stat1Value: string;
  stat1Label: string;
  stat2Value: string;
  stat2Label: string;
  stat3Value: string;
  stat3Label: string;
  imageUrl: string;
  imageAlt: string;
};

export const aboutComponents: Config["components"] = {
  Lumiere_About: {
    label: "☕ Tentang / Our Story (Lumière)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      heading: { type: "text", label: "Judul Section" },
      paragraph1: { type: "textarea", label: "Paragraf 1" },
      paragraph2: { type: "textarea", label: "Paragraf 2" },
      signatureName: { type: "text", label: "Nama Tanda Tangan (Chef/Owner)" },
      stat1Value: { type: "text", label: "Statistik 1 — Angka" },
      stat1Label: { type: "text", label: "Statistik 1 — Keterangan" },
      stat2Value: { type: "text", label: "Statistik 2 — Angka" },
      stat2Label: { type: "text", label: "Statistik 2 — Keterangan" },
      stat3Value: { type: "text", label: "Statistik 3 — Angka" },
      stat3Label: { type: "text", label: "Statistik 3 — Keterangan" },
      imageUrl: imageField("Foto Suasana / Barista"),
      imageAlt: { type: "text", label: "Alt Foto" },
    },
    defaultProps: {
      eyebrow: "OUR STORY",
      heading: "Crafted Slowly, Served Warmly",
      paragraph1:
        "Lumière lahir dari kecintaan pada kopi single-origin dan masakan musiman. Setiap biji disangrai sendiri setiap pagi, dan setiap hidangan diracik dari bahan segar petani lokal.",
      paragraph2:
        "Kami percaya sebuah meja yang hangat adalah tempat cerita terbaik dimulai — jadi kami merancang setiap sudut café untuk terasa intim, tenang, dan mengundang obrolan panjang.",
      signatureName: "— Amara & Bistro Team",
      stat1Value: "2016",
      stat1Label: "Berdiri Sejak",
      stat2Value: "40+",
      stat2Label: "Menu Signature",
      stat3Value: "4.9",
      stat3Label: "Rating Tamu",
      imageUrl:
        "https://images.unsplash.com/photo-1442512595331-e89e73853f31?auto=format&fit=crop&w=1200&q=80",
      imageAlt: "Barista menyeduh kopi di Lumière Café",
    },
    render: ({
      eyebrow = "",
      heading = "",
      paragraph1 = "",
      paragraph2 = "",
      signatureName = "",
      stat1Value = "",
      stat1Label = "",
      stat2Value = "",
      stat2Label = "",
      stat3Value = "",
      stat3Label = "",
      imageUrl = "",
      imageAlt = "",
      puck,
      id,
    }: Partial<LumiereAboutProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="about"
          className="lm-section lm-about"
          style={{
            padding: "6.5rem 0",
            backgroundColor: "var(--lm-bg, #0B1424)",
          }}
        >
          <div
            className="lm-container"
            style={{
              maxWidth: "1180px",
              margin: "0 auto",
              padding: "0 2rem",
            }}
          >
            <div
              className="lm-about-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "0.95fr 1.05fr",
                gap: "4.5rem",
                alignItems: "center",
              }}
            >
              {/* Framed photo */}
              <div
                className="lm-about-photo"
                style={{
                  position: "relative",
                  borderRadius: "18px",
                  overflow: "hidden",
                  border: "1px solid var(--lm-border, rgba(242,235,221,0.14))",
                  boxShadow: "0 24px 60px rgba(0,0,0,0.35)",
                }}
              >
                <InlineImage
                  id={componentId}
                  propName="imageUrl"
                  src={imageUrl}
                  alt={imageAlt || "Suasana Lumière"}
                  style={{
                    width: "100%",
                    height: "100%",
                    minHeight: "420px",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                {/* Gold corner accent */}
                <div
                  style={{
                    position: "absolute",
                    top: "14px",
                    left: "14px",
                    width: "56px",
                    height: "56px",
                    borderTop: "2px solid var(--lm-gold, #C9A876)",
                    borderLeft: "2px solid var(--lm-gold, #C9A876)",
                    borderRadius: "6px 0 0 0",
                    pointerEvents: "none",
                  }}
                />
              </div>

              {/* Narrative */}
              <div>
                <p
                  className="lm-eyebrow"
                  style={{
                    fontSize: "0.7rem",
                    fontWeight: 600,
                    letterSpacing: "0.38em",
                    textTransform: "uppercase",
                    color: "var(--lm-gold, #C9A876)",
                    margin: "0 0 1.2rem",
                  }}
                >
                  <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                </p>

                <h2
                  className="lm-section-title"
                  style={{
                    fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                    fontSize: "clamp(1.9rem, 3.2vw, 2.7rem)",
                    fontWeight: 500,
                    lineHeight: 1.2,
                    color: "var(--lm-cream, #F2EBDD)",
                    margin: "0 0 1.6rem",
                  }}
                >
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />
                </h2>

                <p
                  style={{
                    fontSize: "0.94rem",
                    lineHeight: 1.85,
                    color: "var(--lm-cream-muted, rgba(242,235,221,0.72))",
                    margin: "0 0 1.1rem",
                  }}
                >
                  <InlineText id={componentId} propName="paragraph1" value={paragraph1} tag="span" multiline />
                </p>
                <p
                  style={{
                    fontSize: "0.94rem",
                    lineHeight: 1.85,
                    color: "var(--lm-cream-muted, rgba(242,235,221,0.72))",
                    margin: "0 0 1.8rem",
                  }}
                >
                  <InlineText id={componentId} propName="paragraph2" value={paragraph2} tag="span" multiline />
                </p>

                <p
                  style={{
                    fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                    fontStyle: "italic",
                    fontSize: "1.05rem",
                    color: "var(--lm-gold, #C9A876)",
                    margin: "0 0 2.2rem",
                  }}
                >
                  <InlineText id={componentId} propName="signatureName" value={signatureName} tag="span" />
                </p>

                {/* Stats row */}
                <div
                  className="lm-about-stats"
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(3, 1fr)",
                    gap: "1.5rem",
                    borderTop: "1px solid var(--lm-border, rgba(242,235,221,0.14))",
                    paddingTop: "1.8rem",
                  }}
                >
                  {[
                    { value: stat1Value, label: stat1Label, propV: "stat1Value", propL: "stat1Label" },
                    { value: stat2Value, label: stat2Label, propV: "stat2Value", propL: "stat2Label" },
                    { value: stat3Value, label: stat3Label, propV: "stat3Value", propL: "stat3Label" },
                  ].map((s, i) => (
                    <div key={i}>
                      <div
                        style={{
                          fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                          fontSize: "1.7rem",
                          fontWeight: 600,
                          color: "var(--lm-gold, #C9A876)",
                          lineHeight: 1.1,
                          marginBottom: "0.35rem",
                        }}
                      >
                        <InlineText id={componentId} propName={s.propV} value={s.value} tag="span" />
                      </div>
                      <div
                        style={{
                          fontSize: "0.62rem",
                          fontWeight: 500,
                          letterSpacing: "0.2em",
                          textTransform: "uppercase",
                          color: "var(--lm-cream-muted, rgba(242,235,221,0.6))",
                        }}
                      >
                        <InlineText id={componentId} propName={s.propL} value={s.label} tag="span" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};