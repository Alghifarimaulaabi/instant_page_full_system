// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Calendar, Sparkles } from "lucide-react";

export type SmilecareCtaBannerProps = {
  heading: string;
  description: string;
  ctaLabel: string;
  ctaHref: string;
};

export const ctaBannerComponents: Config["components"] = {
  Smilecare_CtaBanner: {
    label: "🦷 CTA Banner (SmileCare)",
    fields: {
      heading: { type: "text", label: "Judul Banner CTA" },
      description: { type: "textarea", label: "Deskripsi Singkat" },
      ctaLabel: { type: "text", label: "Label Tombol Booking" },
      ctaHref: { type: "text", label: "Link Tombol Booking" },
    },
    defaultProps: {
      heading: "Ready for a Healthier, Brighter Smile?",
      description:
        "Book your consultation today and take the first step towards confident, painless, and perfect oral health.",
      ctaLabel: "Book Your Appointment Now",
      ctaHref: "#appointment",
    },
    render: ({
      heading,
      description,
      ctaLabel,
      ctaHref,
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="cta"
          className="py-12 sm:py-16"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-bg, #f8f9ff)",
            paddingTop: "3rem",
            paddingBottom: "4rem",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div
              className="sc-cta-box rounded-3xl p-8 sm:p-14 text-center text-white shadow-xl relative overflow-hidden"
              style={{
                backgroundColor: "var(--sc-primary, #00685f)",
                color: "#ffffff",
                borderRadius: "1.5rem",
                padding: "3.5rem 1.5rem",
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(0, 104, 95, 0.2)",
              }}
            >
              {/* Decorative radial gradient */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background: "radial-gradient(circle at center, rgba(255,255,255,0.2) 0%, transparent 70%)",
                }}
              />

              <div
                className="relative z-10 max-w-2xl mx-auto space-y-6"
                style={{
                  maxWidth: "42rem",
                  margin: "0 auto",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: "1.25rem",
                }}
              >
                <div
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    color: "#ffffff",
                    padding: "0.25rem 0.875rem",
                    borderRadius: "9999px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.375rem",
                  }}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Special Booking Offer</span>
                </div>

                <h2
                  className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight"
                  style={{ color: "#ffffff", fontWeight: 900, lineHeight: 1.2, margin: 0 }}
                >
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />
                </h2>

                <p
                  className="text-sm sm:text-base leading-relaxed max-w-xl mx-auto"
                  style={{ color: "rgba(255, 255, 255, 0.95)", margin: 0, lineHeight: 1.6 }}
                >
                  <InlineText
                    id={componentId}
                    propName="description"
                    value={description}
                    tag="span"
                    multiline
                  />
                </p>

                <div className="pt-2">
                  <a
                    href={ctaHref || "#appointment"}
                    className="sc-btn-primary open-booking-modal"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.625rem",
                      backgroundColor: "#ffffff",
                      color: "var(--sc-primary, #00685f)",
                      padding: "1rem 2.25rem",
                      borderRadius: "9999px",
                      fontWeight: 900,
                      fontSize: "1rem",
                      boxShadow: "0 10px 25px rgba(0, 0, 0, 0.15)",
                      textDecoration: "none",
                    }}
                  >
                    <Calendar className="w-5 h-5" />
                    <InlineText id={componentId} propName="ctaLabel" value={ctaLabel} tag="span" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
