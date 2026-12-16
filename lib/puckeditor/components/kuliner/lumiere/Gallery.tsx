"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

// ==========================================================================
// Lumiere_Gallery — ambiance photo grid with hover zoom + caption overlay.
// ==========================================================================

type GalleryImage = {
  title: string;
  imageUrl: string;
};

export type LumiereGalleryProps = {
  eyebrow: string;
  heading: string;
  subheading: string;
  images: GalleryImage[];
};

export const galleryComponents: Config["components"] = {
  Lumiere_Gallery: {
    label: "☕ Galeri Suasana (Lumière)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      heading: { type: "text", label: "Judul Section" },
      subheading: { type: "textarea", label: "Sub-judul" },
      images: {
        type: "array",
        label: "Foto Galeri",
        arrayFields: {
          title: { type: "text", label: "Judul / Keterangan Foto" },
          imageUrl: imageField("Foto Suasana"),
        },
        getItemSummary: (item: GalleryImage) => item.title || "Foto",
        defaultItemProps: { title: "Suasana Baru", imageUrl: "" },
        max: 6,
      },
    },
    defaultProps: {
      eyebrow: "GALLERY",
      heading: "Moments at Lumière",
      subheading:
        "Setiap sudut dirancang untuk kenyamanan — dari cahaya hangat sore hari hingga aroma kopi yang segar disangrai.",
      images: [
        {
          title: "Lounge Utama & Cahaya Senja",
          imageUrl:
            "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?auto=format&fit=crop&w=1000&q=80",
        },
        {
          title: "Coffee Bar & Pours",
          imageUrl:
            "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1000&q=80",
        },
        {
          title: "Meja Intim di Sudut Jendela",
          imageUrl:
            "https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=1000&q=80",
        },
        {
          title: "Sajian Brunch Pagi Hari",
          imageUrl:
            "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=1000&q=80",
        },
        {
          title: "Ruang Private Dining",
          imageUrl:
            "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1000&q=80",
        },
        {
          title: "Detail Plating Chef",
          imageUrl:
            "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1000&q=80",
        },
      ],
    },
    render: ({
      eyebrow = "",
      heading = "",
      subheading = "",
      images = [],
      puck,
      id,
    }: Partial<LumiereGalleryProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="gallery"
          className="lm-section lm-gallery"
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
            {/* Section head */}
            <div
              className="lm-section-head"
              style={{
                textAlign: "center",
                maxWidth: "640px",
                margin: "0 auto 3.5rem",
              }}
            >
              <p
                className="lm-eyebrow"
                style={{
                  fontSize: "0.7rem",
                  fontWeight: 600,
                  letterSpacing: "0.38em",
                  textTransform: "uppercase",
                  color: "var(--lm-gold, #C9A876)",
                  margin: "0 0 1.1rem",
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
                  margin: "0 0 1rem",
                }}
              >
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
              <p
                style={{
                  fontSize: "0.92rem",
                  lineHeight: 1.8,
                  color: "var(--lm-cream-muted)",
                  margin: 0,
                }}
              >
                <InlineText id={componentId} propName="subheading" value={subheading} tag="span" multiline />
              </p>
            </div>

            {/* Gallery grid */}
            <div
              className="lm-gallery-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1.2rem",
              }}
            >
              {images.map((img: GalleryImage, i: number) => (
                <figure
                  key={i}
                  className="lm-gallery-item"
                  style={{
                    position: "relative",
                    margin: 0,
                    borderRadius: "14px",
                    overflow: "hidden",
                    aspectRatio: "1 / 1",
                    border: "1px solid var(--lm-border, rgba(242,235,221,0.1))",
                  }}
                >
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    src={img.imageUrl}
                    alt={img.title}
                    arrayPropName="images"
                    arrayIndex={i}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      display: "block",
                      transition: "transform 0.6s ease",
                    }}
                  />
                  {/* Caption overlay */}
                  <figcaption
                    style={{
                      position: "absolute",
                      inset: 0,
                      display: "flex",
                      alignItems: "flex-end",
                      padding: "1.1rem",
                      background:
                        "linear-gradient(180deg, color-mix(in srgb, var(--lm-bg, #0B1424) 0%, transparent) 45%, color-mix(in srgb, var(--lm-bg, #0B1424) 82%, transparent) 100%)",
                      opacity: 0,
                      transition: "opacity 0.35s ease",
                      pointerEvents: "none",
                    }}
                    className="lm-gallery-caption"
                  >
                    <span
                      style={{
                        fontSize: "0.66rem",
                        fontWeight: 600,
                        letterSpacing: "0.22em",
                        textTransform: "uppercase",
                        color: "var(--lm-cream, #F2EBDD)",
                      }}
                    >
                      {img.title}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};