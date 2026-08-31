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
          className="relative py-12 md:py-20 overflow-hidden bg-gradient-to-b from-[#f8f9ff] to-[#eff4ff]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          {/* Ambient Background Blur Elements */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#89f5e7]/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#00685f]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-14 items-center">
              {/* Left Column: Text Content */}
              <div className="space-y-6 text-left">
                {/* Badge Tag */}
                <div className="inline-flex items-center gap-2 bg-[#e5eeff] text-[#00685f] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold shadow-xs">
                  <ShieldCheck className="w-4 h-4 text-[#00685f]" />
                  <InlineText id={componentId} propName="badge" value={badge} tag="span" />
                </div>

                {/* Main Heading */}
                <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-[#0b1c30] tracking-tight leading-[1.15]">
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />{" "}
                  <br className="hidden sm:inline" />
                  <span className="text-[#00685f]">
                    <InlineText
                      id={componentId}
                      propName="headingHighlight"
                      value={headingHighlight}
                      tag="span"
                    />
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-sm sm:text-base text-[#3d4947] leading-relaxed max-w-lg">
                  <InlineText
                    id={componentId}
                    propName="subtitle"
                    value={subtitle}
                    tag="span"
                    multiline
                  />
                </p>

                {/* CTA Action Buttons */}
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
                  <a
                    href={primaryCtaHref || "#appointment"}
                    className="inline-flex items-center justify-center gap-2 bg-[#00685f] hover:bg-[#008378] active:scale-95 text-white px-7 py-3.5 rounded-full font-bold text-sm shadow-lg hover:shadow-xl transition-all"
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
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#e5eeff] text-[#00685f] border border-[#00685f]/20 px-7 py-3.5 rounded-full font-bold text-sm shadow-xs transition-all"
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
                <div className="pt-6 border-t border-[#bcc9c6]/30 grid grid-cols-2 gap-6 max-w-md">
                  <div>
                    <div className="text-2xl sm:text-3xl font-black text-[#00685f]">
                      <InlineText
                        id={componentId}
                        propName="stat1Number"
                        value={stat1Number}
                        tag="span"
                      />
                    </div>
                    <div className="text-xs font-semibold text-[#576065]">
                      <InlineText
                        id={componentId}
                        propName="stat1Label"
                        value={stat1Label}
                        tag="span"
                      />
                    </div>
                  </div>

                  <div className="border-l border-[#bcc9c6]/30 pl-6">
                    <div className="text-2xl sm:text-3xl font-black text-[#00685f]">
                      <InlineText
                        id={componentId}
                        propName="stat2Number"
                        value={stat2Number}
                        tag="span"
                      />
                    </div>
                    <div className="text-xs font-semibold text-[#576065]">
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
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white aspect-4/3 sm:aspect-1/1 max-h-[480px]">
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    src={imageUrl}
                    alt={imageAlt || "SmileCare Dentist"}
                    className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Rating Badge */}
                <div className="absolute -bottom-4 -left-2 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl shadow-xl border border-white/40 flex items-center gap-3 max-w-[260px] animate-in fade-in zoom-in-95">
                  <div className="w-10 h-10 rounded-xl bg-[#e5eeff] text-[#00685f] flex items-center justify-center shrink-0">
                    <Star className="w-5 h-5 fill-amber-400 text-amber-400" />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="text-xs sm:text-sm font-extrabold text-[#0b1c30] truncate">
                      <InlineText
                        id={componentId}
                        propName="ratingTitle"
                        value={ratingTitle}
                        tag="span"
                      />
                    </div>
                    <div className="text-[11px] text-[#576065] truncate font-medium">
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
