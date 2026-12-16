"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Star } from "lucide-react";

// ==========================================================================
// Lumiere_Testimonials — guest reviews: serif quote cards with gold stars.
// ==========================================================================

type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  rating: number;
};

export type LumiereTestimonialsProps = {
  eyebrow: string;
  heading: string;
  subheading: string;
  testimonials: TestimonialItem[];
};

export const testimonialsComponents: Config["components"] = {
  Lumiere_Testimonials: {
    label: "☕ Testimoni Tamu (Lumière)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      heading: { type: "text", label: "Judul Section" },
      subheading: { type: "textarea", label: "Sub-judul" },
      testimonials: {
        type: "array",
        label: "Daftar Ulasan",
        arrayFields: {
          quote: { type: "textarea", label: "Kutipan Ulasan" },
          name: { type: "text", label: "Nama Tamu" },
          role: { type: "text", label: "Keterangan (misal: Food Blogger)" },
          rating: {
            type: "number",
            label: "Rating (1-5)",
            min: 1,
            max: 5,
            step: 1,
          },
        },
        getItemSummary: (item: TestimonialItem) => item.name || "Ulasan",
        defaultItemProps: {
          quote: "Pengalaman makan yang luar biasa.",
          name: "Tamu Baru",
          role: "Pelanggan",
          rating: 5,
        },
        max: 6,
      },
    },
    defaultProps: {
      eyebrow: "GUEST REVIEWS",
      heading: "Words from Our Guests",
      subheading:
        "Ribuan tamu telah menikmati momen hangat di Lumière — inilah cerita mereka.",
      testimonials: [
        {
          quote:
            "Latte-nya terbaik yang pernah saya coba di kota ini. Suasananya bikin betah berjam-jam — perfect untuk kerja atau sekadar me time.",
          name: "Sarah Wijaya",
          role: "Food Blogger",
          rating: 5,
        },
        {
          quote:
            "Kami reservasi untuk anniversary dan timnya menyiapkan meja dengan candle & bunga. Detailnya luar biasa, rasanya sangat personal.",
          name: "Daniel & Maya",
          role: "Tamu Setia Sejak 2019",
          rating: 5,
        },
        {
          quote:
            "Rigatoni braised beef-nya luar biasa — tender dan seasoning-nya pas. Pelayanan ramah, dan interior café-nya estetik banget untuk foto.",
          name: "Rizky Pratama",
          role: "Konsultan Kreatif",
          rating: 5,
        },
      ],
    },
    render: ({
      eyebrow = "",
      heading = "",
      subheading = "",
      testimonials = [],
      puck,
      id,
    }: Partial<LumiereTestimonialsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="reviews"
          className="lm-section lm-testimonials"
          style={{
            padding: "6.5rem 0",
            backgroundColor: "var(--lm-surface, #101B2D)",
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

            {/* Testimonials grid */}
            <div
              className="lm-testi-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, 1fr)",
                gap: "1.6rem",
              }}
            >
              {testimonials.map((t: TestimonialItem, i: number) => (
                <article
                  key={i}
                  className="lm-testi-card"
                  style={{
                    backgroundColor: "var(--lm-card, #142238)",
                    border: "1px solid var(--lm-border, rgba(242,235,221,0.1))",
                    borderRadius: "16px",
                    padding: "1.8rem 1.7rem",
                    display: "flex",
                    flexDirection: "column",
                    transition: "all 0.3s ease",
                  }}
                >
                  {/* Stars */}
                  <div
                    style={{
                      display: "flex",
                      gap: "0.25rem",
                      marginBottom: "1.1rem",
                    }}
                  >
                    {Array.from({ length: Math.max(1, Math.min(5, t.rating || 5)) }).map((_, si) => (
                      <Star
                        key={si}
                        className="w-3.5 h-3.5"
                        style={{
                          color: "var(--lm-gold, #C9A876)",
                          fill: "var(--lm-gold, #C9A876)",
                        }}
                      />
                    ))}
                  </div>

                  {/* Quote */}
                  <p
                    style={{
                      fontFamily: "var(--lm-font-serif, 'Playfair Display', serif)",
                      fontStyle: "italic",
                      fontSize: "1.02rem",
                      lineHeight: 1.7,
                      color: "var(--lm-cream, #F2EBDD)",
                      margin: "0 0 1.5rem",
                      flex: 1,
                    }}
                  >
                    “{t.quote}”
                  </p>

                  {/* Author */}
                  <div
                    style={{
                      borderTop: "1px solid var(--lm-border, rgba(242,235,221,0.1))",
                      paddingTop: "1.1rem",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "0.88rem",
                        fontWeight: 600,
                        color: "var(--lm-cream, #F2EBDD)",
                        marginBottom: "0.2rem",
                      }}
                    >
                      {t.name}
                    </div>
                    <div
                      style={{
                        fontSize: "0.62rem",
                        fontWeight: 500,
                        letterSpacing: "0.2em",
                        textTransform: "uppercase",
                        color: "var(--lm-gold, #C9A876)",
                      }}
                    >
                      {t.role}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};