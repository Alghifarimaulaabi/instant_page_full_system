// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Star, Sparkles, Quote } from "lucide-react";

type TestimonialItem = {
  quote: string;
  name: string;
  role: string;
  rating: number;
  avatarUrl: string;
};

export type SmilecareTestimonialsProps = {
  badge: string;
  heading: string;
  subheading: string;
  testimonials: TestimonialItem[];
};

export const testimonialsComponents: Config["components"] = {
  Smilecare_Testimonials: {
    label: "🦷 Testimoni Pasien (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      testimonials: {
        type: "array",
        label: "Daftar Cerita / Review Pasien",
        arrayFields: {
          name: { type: "text", label: "Nama Pasien" },
          role: { type: "text", label: "Jenis Perawatan Pasien" },
          quote: { type: "textarea", label: "Ulasan / Cerita Pasien" },
          avatarUrl: { type: "text", label: "URL Foto Profil" },
          rating: { type: "number", label: "Bintang Rating (1-5)", min: 1, max: 5 },
        },
        getItemSummary: (item: TestimonialItem) => `${item.name} (${item.role})`,
        defaultItemProps: {
          name: "Nama Pasien",
          role: "Pasien Behel",
          quote: "Pelayanan sangat ramah dan tempatnya sangat bersih serta nyaman.",
          avatarUrl: "https://placehold.co/100x100/00685f/ffffff?text=Avatar",
          rating: 5,
        },
      },
    },
    defaultProps: {
      badge: "Real Reviews",
      heading: "Patient Stories",
      subheading: "Don't just take our word for it. Hear what our happy patients have to say.",
      testimonials: [
        {
          name: "Jessica M.",
          role: "Invisalign Patient",
          quote:
            "The best dental experience I've ever had. Dr. Sarah was incredibly gentle and explained everything perfectly. Highly recommend SmileCare!",
          avatarUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAdXNP2Af_161xEGplThSNoIsOHmTf6-pw8EDnt3kun210darSkQn7iHE151RpyLc8xaFh9pTzvr-apukIeNl4KDzOPH_9yfBsCmTmGFjrTTKoquQKWMM9kXgIHEzv_qGze6xxVt5ENUUWg-P_8C3mmFIHDYWgudL4G0HldQtpUx90n5H4FdcjPeznIVRUA4LRGYlsawSJqvJo6QCx5c30o3W-_isYIdMovDqJnomGXqH0YgcaPWaM3",
          rating: 5,
        },
        {
          name: "David R.",
          role: "Pediatric Patient Parent",
          quote:
            "I brought my 5-year-old for her first checkup and Dr. Emily was amazing. She made it so fun that my daughter can't wait to go back.",
          avatarUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBfZOioQdtt-tkoBApzLgPqET1ydWxch1v8hUEytqeAujJ5kcInxFhR_wlKromEZm6JVWbgqgTTo42HBfUeLc6KLd_hpDZEbmkmwStPKtquLsYq3BaqTEr6hiZzwJbLwY66uLm7vHLPQ1iiQibkZKlENkLbc6lNwh34nH-2pvCnctYoffBfuspGu4wBQaF0mGHjNqVsricS9M9Erou23ABfmF-LgtEQELFesSXVYd7hdUYscUUNLVvk",
          rating: 5,
        },
        {
          name: "Amanda K.",
          role: "Cosmetic Patient",
          quote:
            "Got my veneers done here and the results are stunning. The clinic is spotless and the modern technology they use is top-notch.",
          avatarUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBDlltY6SLP5Arm3DfdelK8FV3YSGMOIXN9NK9D1boGEH9S8ImRMKQxUgD_-PhcG2B97gj6U5VCYH0ywftgI8K4-l-F0omzwqoRWS6IS8fxL2nksaF1Hn5yi9DB9ilPkkPC4PkR3Je7ZCckva2REYL7-GFWY8-wJRjgZJq2PuBRQ5Q6nS-ZJvBRwPFEsRf4F2aHnz1YagkznVhCxPPtRZCMbPGlZAr8TylS8_Eooh0Cxr1OE4eIeTHN",
          rating: 5,
        },
      ],
    },
    render: ({
      badge,
      heading,
      subheading,
      testimonials = [],
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="testimonials"
          className="py-16 md:py-24 bg-[#f8f9ff]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Heading */}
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

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((item: TestimonialItem, idx: number) => (
                <div
                  key={idx}
                  className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-lg transition-all duration-300 border border-[#00685f]/10 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-4">
                    {/* 5-Star Rating */}
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(item.rating || 5)].map((_, sIdx) => (
                        <Star key={sIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>

                    <p className="text-sm text-[#3d4947] italic leading-relaxed">
                      "{item.quote}"
                    </p>
                  </div>

                  <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                    <img
                      src={item.avatarUrl}
                      alt={item.name}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-[#00685f]/20"
                    />
                    <div>
                      <h4 className="text-sm font-black text-[#0b1c30]">{item.name}</h4>
                      <p className="text-xs text-[#576065] font-medium">{item.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};
