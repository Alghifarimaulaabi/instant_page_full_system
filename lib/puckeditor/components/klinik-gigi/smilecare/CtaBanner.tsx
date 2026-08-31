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
          className="py-12 sm:py-16 bg-[#f8f9ff]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            <div className="bg-[#00685f] rounded-3xl p-8 sm:p-14 text-center text-white shadow-xl relative overflow-hidden">
              {/* Decorative radial gradient */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.15),transparent_70%)] pointer-events-none" />

              <div className="relative z-10 max-w-2xl mx-auto space-y-6">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/15 text-white text-xs font-bold backdrop-blur-xs">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Special Booking Offer</span>
                </div>

                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-tight">
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />
                </h2>

                <p className="text-sm sm:text-base text-white/90 leading-relaxed max-w-xl mx-auto">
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
                    className="inline-flex items-center gap-2.5 bg-white text-[#00685f] hover:bg-[#e5eeff] active:scale-95 px-8 py-4 rounded-full font-black text-sm sm:text-base shadow-lg transition-all"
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
