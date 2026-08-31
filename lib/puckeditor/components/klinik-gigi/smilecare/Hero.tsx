// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Sparkles, Star, Calendar, ArrowRight, ShieldCheck } from "lucide-react";

export type SmilecareHeroProps = {
  badge: string;
  heading: string;
  headingHighlight: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  stat1Number: string;
  stat1Label: string;
  stat2Number: string;
  stat2Label: string;
  imageUrl: string;
  imageAlt: string;
  ratingTitle: string;
  ratingSubtitle: string;
};

export const heroComponents: Config["components"] = {
  Smilecare_Hero: {
    label: "🦷 Hero Section (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama (Baris 1)" },
      headingHighlight: { type: "text", label: "Judul Sorotan (Baris 2 Berwarna)" },
      subtitle: { type: "textarea", label: "Deskripsi Subtitle" },
      primaryCtaLabel: { type: "text", label: "Label Tombol Utama" },
      primaryCtaHref: { type: "text", label: "Link Tombol Utama" },
      secondaryCtaLabel: { type: "text", label: "Label Tombol Sekunder" },
      secondaryCtaHref: { type: "text", label: "Link Tombol Sekunder" },
      stat1Number: { type: "text", label: "Statistik 1 Angka" },
      stat1Label: { type: "text", label: "Statistik 1 Keterangan" },
      stat2Number: { type: "text", label: "Statistik 2 Angka" },
      stat2Label: { type: "text", label: "Statistik 2 Keterangan" },
      imageUrl: imageField("Foto Utama Hero"),
      imageAlt: { type: "text", label: "Alt Foto" },
      ratingTitle: { type: "text", label: "Judul Badge Rating" },
      ratingSubtitle: { type: "text", label: "Keterangan Rating" },
    },
    defaultProps: {
      badge: "Premium Dental Care",
      heading: "Your Smile,",
      headingHighlight: "Our Priority",
      subtitle:
        "Experience stress-free, world-class dental care in a warm and welcoming environment. We combine advanced technology with compassionate service.",
      primaryCtaLabel: "Book Appointment",
      primaryCtaHref: "#appointment",
      secondaryCtaLabel: "Our Services",
      secondaryCtaHref: "#services",
      stat1Number: "5000+",
      stat1Label: "Happy Patients",
      stat2Number: "15+ Years",
      stat2Label: "Experience",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAOuOD0JANJfiw44yHqG-j4NH1NmLYSJ5ha35lOGl99_JodgNwbusxKzEED5dDM9lRrBUQsG9W3LHAB-XyxDdD8DJoEGyrZbfesLI8JqCNBAvFIRtGToJIfe8vupb0XA5bYYDOFqd0cXJS42m-Gbyp3trRKLMWr-A6-suShRekGkE7XsHa3pLsLGDXMcMQedVzj_QDAww9ugD2oOVrZYhQkVQcw_kSLG5E-XbyrlrXseA-5jSKuSXbn",
      imageAlt: "SmileCare Friendly Dental Room",
      ratingTitle: "Top Rated Clinic",
      ratingSubtitle: "4.9/5 from 1000+ reviews",
    },
    render: ({
      badge,
      heading,
      headingHighlight,
      subtitle,
      primaryCtaLabel,
      primaryCtaHref,
      secondaryCtaLabel,
      secondaryCtaHref,
      stat1Number,
      stat1Label,
      stat2Number,
      stat2Label,
      imageUrl,
      imageAlt,
      ratingTitle,
      ratingSubtitle,
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="home"
          className="sc-hero-bg relative py-12 md:py-20 overflow-hidden"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            background: "linear-gradient(180deg, var(--sc-bg, #f8f9ff) 0%, var(--sc-bg-alt, #eff4ff) 100%)",
            paddingTop: "3.5rem",
            paddingBottom: "4.5rem",
          }}
        >
          {/* Ambient Background Blur Elements */}
          <div
            className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl pointer-events-none"
            style={{ backgroundColor: "var(--sc-secondary-light, rgba(137, 245, 231, 0.25))" }}
          />
          <div
            className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full blur-3xl pointer-events-none"
            style={{ backgroundColor: "var(--sc-primary-tint, rgba(0, 104, 95, 0.08))" }}
          />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
              {/* Left Column: Text Content */}
              <div className="space-y-6 text-left" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
                {/* Badge Tag */}
                <div
                  className="sc-badge inline-flex items-center gap-2"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    backgroundColor: "var(--sc-primary-light, #e5eeff)",
                    color: "var(--sc-primary, #00685f)",
                    padding: "0.375rem 1rem",
                    borderRadius: "9999px",
                    width: "fit-content",
                  }}
                >
                  <ShieldCheck className="w-4 h-4" style={{ color: "var(--sc-primary, #00685f)" }} />
                  <InlineText id={componentId} propName="badge" value={badge} tag="span" />
                </div>

                {/* Main Heading */}
                <h1
                  className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.15]"
                  style={{
                    color: "var(--sc-text, #0b1c30)",
                    fontWeight: 900,
                    lineHeight: 1.15,
                    margin: 0,
                  }}
                >
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />{" "}
                  <br className="hidden sm:inline" />
                  <span style={{ color: "var(--sc-primary, #00685f)" }}>
                    <InlineText
                      id={componentId}
                      propName="headingHighlight"
                      value={headingHighlight}
                      tag="span"
                    />
                  </span>
                </h1>

                {/* Subtitle */}
                <p
                  className="text-sm sm:text-base leading-relaxed max-w-lg"
                  style={{
                    color: "var(--sc-text-variant, #3d4947)",
                    margin: 0,
                    lineHeight: 1.65,
                  }}
                >
                  <InlineText
                    id={componentId}
                    propName="subtitle"
                    value={subtitle}
                    tag="span"
                    multiline
                  />
                </p>

                {/* CTA Action Buttons */}
                <div
                  className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
                  style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}
                >
                  <a
                    href={primaryCtaHref || "#appointment"}
                    className="sc-btn-primary open-booking-modal"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      backgroundColor: "var(--sc-primary, #00685f)",
                      color: "#ffffff",
                      padding: "0.875rem 1.75rem",
                      borderRadius: "9999px",
                      fontWeight: 700,
                      boxShadow: "0 4px 14px rgba(0, 104, 95, 0.25)",
                      textDecoration: "none",
                    }}
                  >
                    <Calendar className="w-4 h-4" />
                    <InlineText
                      id={componentId}
                      propName="primaryCtaLabel"
                      value={primaryCtaLabel}
                      tag="span"
                    />
                  </a>

                  <a
                    href={secondaryCtaHref || "#services"}
                    className="sc-btn-secondary"
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "0.5rem",
                      backgroundColor: "#ffffff",
                      color: "var(--sc-primary, #00685f)",
                      border: "1.5px solid var(--sc-border, rgba(0,104,95,0.15))",
                      padding: "0.875rem 1.75rem",
                      borderRadius: "9999px",
                      fontWeight: 700,
                      textDecoration: "none",
                    }}
                  >
                    <InlineText
                      id={componentId}
                      propName="secondaryCtaLabel"
                      value={secondaryCtaLabel}
                      tag="span"
                    />
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Stats Counters */}
                <div
                  className="pt-6 border-t grid grid-cols-2 gap-6 max-w-md"
                  style={{
                    borderColor: "var(--sc-border, rgba(0,104,95,0.15))",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1.5rem",
                  }}
                >
                  <div>
                    <div
                      className="text-2xl sm:text-3xl font-black"
                      style={{ color: "var(--sc-primary, #00685f)", fontWeight: 900 }}
                    >
                      <InlineText
                        id={componentId}
                        propName="stat1Number"
                        value={stat1Number}
                        tag="span"
                      />
                    </div>
                    <div className="text-xs font-semibold" style={{ color: "var(--sc-text-muted, #576065)" }}>
                      <InlineText
                        id={componentId}
                        propName="stat1Label"
                        value={stat1Label}
                        tag="span"
                      />
                    </div>
                  </div>

                  <div className="sc-stat-card" style={{ borderLeft: "2px solid var(--sc-border, rgba(0,104,95,0.15))", paddingLeft: "1.25rem" }}>
                    <div
                      className="text-2xl sm:text-3xl font-black"
                      style={{ color: "var(--sc-primary, #00685f)", fontWeight: 900 }}
                    >
                      <InlineText
                        id={componentId}
                        propName="stat2Number"
                        value={stat2Number}
                        tag="span"
                      />
                    </div>
                    <div className="text-xs font-semibold" style={{ color: "var(--sc-text-muted, #576065)" }}>
                      <InlineText
                        id={componentId}
                        propName="stat2Label"
                        value={stat2Label}
                        tag="span"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Hero Visual & Floating Rating Card */}
              <div className="relative">
                <div
                  className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3 sm:aspect-1/1 max-h-[480px]"
                  style={{ borderRadius: "1.5rem" }}
                >
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    src={imageUrl}
                    alt={imageAlt || "SmileCare Dentist"}
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Rating Badge */}
                <div
                  className="absolute -bottom-4 -left-2 sm:-left-6 p-3.5 sm:p-4 rounded-2xl shadow-xl flex items-center gap-3 max-w-[260px]"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.95)",
                    backdropFilter: "blur(12px)",
                    border: "1px solid var(--sc-border, rgba(0,104,95,0.15))",
                    borderRadius: "1rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      width: "2.5rem",
                      height: "2.5rem",
                      borderRadius: "0.75rem",
                      backgroundColor: "var(--sc-primary-light, #e5eeff)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  </div>
                  <div className="text-left min-w-0">
                    <div
                      className="text-xs sm:text-sm font-extrabold truncate"
                      style={{ color: "var(--sc-text, #0b1c30)", fontWeight: 800 }}
                    >
                      <InlineText
                        id={componentId}
                        propName="ratingTitle"
                        value={ratingTitle}
                        tag="span"
                      />
                    </div>
                    <div className="text-[11px] truncate font-medium" style={{ color: "var(--sc-text-muted, #576065)" }}>
                      <InlineText
                        id={componentId}
                        propName="ratingSubtitle"
                        value={ratingSubtitle}
                        tag="span"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
