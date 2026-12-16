"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Feather } from "lucide-react";

export type ModeBrandStoryProps = {
  eyebrow: string;
  heading: string;
  paragraph1: string;
  paragraph2: string;
  signatureName: string;
  signatureRole: string;
  imageUrl: string;
  stat1Number: string;
  stat1Label: string;
  stat2Number: string;
  stat2Label: string;
  stat3Number: string;
  stat3Label: string;
};

export const brandStoryComponents: Config["components"] = {
  Mode_BrandStory: {
    label: "👗 Cerita Brand & Atelier (MODE.)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil (Eyebrow)" },
      heading: { type: "text", label: "Judul Filosofi Brand" },
      paragraph1: { type: "textarea", label: "Paragraf 1 (Latar Belakang)" },
      paragraph2: { type: "textarea", label: "Paragraf 2 (Komitmen Bahan)" },
      signatureName: { type: "text", label: "Nama Desainer / Pendiri" },
      signatureRole: { type: "text", label: "Jabatan Desainer" },
      imageUrl: imageField("Foto Workshop / Atelier / Tekstur Kain"),
      stat1Number: { type: "text", label: "Statistik 1 Nilai" },
      stat1Label: { type: "text", label: "Statistik 1 Keterangan" },
      stat2Number: { type: "text", label: "Statistik 2 Nilai" },
      stat2Label: { type: "text", label: "Statistik 2 Keterangan" },
      stat3Number: { type: "text", label: "Statistik 3 Nilai" },
      stat3Label: { type: "text", label: "Statistik 3 Keterangan" },
    },
    defaultProps: {
      eyebrow: "THE ATELIER PHILOSOPHY",
      heading: "Crafted with Intention",
      paragraph1:
        "MODE. menolak tren musiman yang lekas memudar. Setiap pakaian lahir dari pertemuan garis arsitektural yang tegas, bahan alami pilihan, dan kenyamanan sehari-hari.",
      paragraph2:
        "Setiap helai dijahit perajin berpengalaman dengan detail presisi. Kami produksi dalam jumlah terbatas untuk meminimalisasi limbah dan menjaga keistimewaan setiap pemiliknya.",
      signatureName: "Aura & The MODE. Collective",
      signatureRole: "Creative Director & Lead Tailor",
      imageUrl:
        "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85",
      stat1Number: "100%",
      stat1Label: "Ethical Fibers & Natural Linen",
      stat2Number: "50 Pcs",
      stat2Label: "Maximum Run Per Silhouette",
      stat3Number: "2019",
      stat3Label: "Independent Atelier Founded",
    },
    render: ({
      eyebrow = "THE ATELIER PHILOSOPHY",
      heading = "Crafted with Intention...",
      paragraph1 = "MODE. didirikan...",
      paragraph2 = "Setiap helai dijahit...",
      signatureName = "Aura & The MODE. Collective",
      signatureRole = "Creative Director",
      imageUrl = "https://images.unsplash.com/photo-1544441893-675973e31985?auto=format&fit=crop&w=1000&q=85",
      stat1Number = "100%",
      stat1Label = "Ethical Fibers",
      stat2Number = "50 Pcs",
      stat2Label = "Per Silhouette",
      stat3Number = "2019",
      stat3Label = "Atelier Founded",
      puck,
      id,
    }: Partial<ModeBrandStoryProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="about"
          className="py-20 sm:py-28 border-b"
          style={{
            backgroundColor: "var(--mode-bg, #F6F4F0)",
            borderColor: "var(--mode-border, rgba(26,25,24,0.08))",
            color: "var(--mode-text, #1A1918)",
          }}
        >
          <div className="mode-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Left Column: Workshop Image with floating badge */}
              <div className="lg:col-span-6 relative w-full">
                <div
                  className="rounded-3xl overflow-hidden aspect-4/5 shadow-2xl w-full"
                  style={{ backgroundColor: "var(--mode-surface-soft, #EFECE6)" }}
                >
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    src={imageUrl}
                    alt="MODE. Atelier craftsmanship and fabrics"
                    className="w-full h-full object-cover object-center filter contrast-[1.02]"
                    style={{ width: "100%", height: "100%" }}
                  />
                </div>

                {/* Floating Atelier Badge */}
                <div
                  className="hidden sm:block absolute -bottom-4 -right-3 sm:-bottom-5 sm:-right-5 p-4 sm:p-5 rounded-xl shadow-xl backdrop-blur-md max-w-[220px] space-y-1"
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.98)",
                    border: "1px solid var(--mode-border, rgba(26,25,24,0.12))",
                  }}
                >
                  <div className="flex items-center gap-2" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                    <Feather className="w-3.5 h-3.5" />
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em]">
                      HANDMADE PRECISION
                    </span>
                  </div>
                  <p className="text-[11px] font-medium leading-relaxed" style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.75))" }}>
                    Dipotong dan diselesaikan secara individual dengan jahitan tangan standar haute couture.
                  </p>
                </div>
              </div>

              {/* Right Column: Story & Principles */}
              <div className="lg:col-span-6 space-y-7 sm:space-y-9">
                <div className="space-y-3.5">
                  <span
                    className="text-[11px] sm:text-xs font-semibold tracking-[0.26em] uppercase"
                    style={{ color: "var(--mode-primary, #B38B6D)" }}
                  >
                    <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                  </span>
                  <h2
                    className="mode-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight leading-tight"
                    style={{ fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)" }}
                  >
                    <InlineText id={componentId} propName="heading" value={heading} tag="span" />
                  </h2>
                </div>

                <div className="space-y-4 text-xs sm:text-sm md:text-base font-normal leading-relaxed" style={{ color: "var(--mode-text-muted, rgba(26,25,24,0.75))" }}>
                  <p>
                    <InlineText id={componentId} propName="paragraph1" value={paragraph1} tag="span" multiline />
                  </p>
                  <p>
                    <InlineText id={componentId} propName="paragraph2" value={paragraph2} tag="span" multiline />
                  </p>
                </div>

                {/* 3 Pillars / Stats Row */}
                <div
                  className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t"
                  style={{ borderColor: "var(--mode-border, rgba(26,25,24,0.12))" }}
                >
                  <div className="space-y-1">
                    <span className="mode-serif text-2xl sm:text-3xl font-normal block" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                      <InlineText id={componentId} propName="stat1Number" value={stat1Number} tag="span" />
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider block leading-snug" style={{ color: "var(--mode-text-subtle, rgba(26,25,24,0.60))" }}>
                      <InlineText id={componentId} propName="stat1Label" value={stat1Label} tag="span" />
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="mode-serif text-2xl sm:text-3xl font-normal block" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                      <InlineText id={componentId} propName="stat2Number" value={stat2Number} tag="span" />
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider block leading-snug" style={{ color: "var(--mode-text-subtle, rgba(26,25,24,0.60))" }}>
                      <InlineText id={componentId} propName="stat2Label" value={stat2Label} tag="span" />
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="mode-serif text-2xl sm:text-3xl font-normal block" style={{ color: "var(--mode-primary, #B38B6D)" }}>
                      <InlineText id={componentId} propName="stat3Number" value={stat3Number} tag="span" />
                    </span>
                    <span className="text-[10px] uppercase font-bold tracking-wider block leading-snug" style={{ color: "var(--mode-text-subtle, rgba(26,25,24,0.60))" }}>
                      <InlineText id={componentId} propName="stat3Label" value={stat3Label} tag="span" />
                    </span>
                  </div>
                </div>

                {/* Designer Signature */}
                <div className="pt-2 flex items-center gap-4">
                  <div>
                    <span
                      className="mode-serif text-xl italic block"
                      style={{
                        fontFamily: "var(--mode-font-serif, 'Playfair Display', serif)",
                        color: "var(--mode-text, #1A1918)",
                      }}
                    >
                      <InlineText id={componentId} propName="signatureName" value={signatureName} tag="span" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] block" style={{ color: "var(--mode-text-subtle, rgba(26,25,24,0.50))" }}>
                      <InlineText id={componentId} propName="signatureRole" value={signatureRole} tag="span" />
                    </span>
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
