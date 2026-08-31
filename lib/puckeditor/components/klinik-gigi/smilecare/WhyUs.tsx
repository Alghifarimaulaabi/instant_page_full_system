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
          className="py-16 md:py-24 bg-[#eff4ff]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Section Heading */}
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00685f]/10 text-[#00685f] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="badge" value={badge} tag="span" />
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0b1c30] tracking-tight">
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
              <p className="text-sm sm:text-base text-[#3d4947] leading-relaxed">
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
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Large Feature Card 1 */}
              <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-all border border-[#00685f]/10 flex flex-col justify-between relative overflow-hidden group">
                <div className="relative z-10 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#e5eeff] text-[#00685f] flex items-center justify-center shadow-xs">
                    <Award className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0b1c30]">
                    <InlineText id={componentId} propName="card1Title" value={card1Title} tag="span" />
                  </h3>
                  <p className="text-sm text-[#3d4947] max-w-md leading-relaxed">
                    <InlineText
                      id={componentId}
                      propName="card1Desc"
                      value={card1Desc}
                      tag="span"
                      multiline
                    />
                  </p>
                </div>
                <div className="absolute right-4 bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Award className="w-48 h-48 text-[#00685f]" />
                </div>
              </div>

              {/* Small Feature Card 2 */}
              <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all border border-[#00685f]/10 flex flex-col justify-center items-start text-left space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#e5eeff] text-[#00685f] flex items-center justify-center shadow-xs">
                  <Cpu className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-black text-[#0b1c30]">
                  <InlineText id={componentId} propName="card2Title" value={card2Title} tag="span" />
                </h3>
                <p className="text-xs sm:text-sm text-[#3d4947] leading-relaxed">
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
              <div className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all border border-[#00685f]/10 flex flex-col justify-center items-start text-left space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-[#e5eeff] text-[#00685f] flex items-center justify-center shadow-xs">
                  <Smile className="w-7 h-7" />
                </div>
                <h3 className="text-lg font-black text-[#0b1c30]">
                  <InlineText id={componentId} propName="card3Title" value={card3Title} tag="span" />
                </h3>
                <p className="text-xs sm:text-sm text-[#3d4947] leading-relaxed">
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
              <div className="md:col-span-2 bg-white rounded-3xl p-8 shadow-sm hover:shadow-md transition-all border border-[#00685f]/10 flex flex-col justify-between relative overflow-hidden group">
                <div className="relative z-10 space-y-4">
                  <div className="w-14 h-14 rounded-2xl bg-[#e5eeff] text-[#00685f] flex items-center justify-center shadow-xs">
                    <ShieldCheck className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-[#0b1c30]">
                    <InlineText id={componentId} propName="card4Title" value={card4Title} tag="span" />
                  </h3>
                  <p className="text-sm text-[#3d4947] max-w-md leading-relaxed">
                    <InlineText
                      id={componentId}
                      propName="card4Desc"
                      value={card4Desc}
                      tag="span"
                      multiline
                    />
                  </p>
                </div>
                <div className="absolute right-4 bottom-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <ShieldCheck className="w-48 h-48 text-[#00685f]" />
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
