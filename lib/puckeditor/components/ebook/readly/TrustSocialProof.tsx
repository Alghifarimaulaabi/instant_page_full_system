"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";


export type ReadlyTrustSocialProofProps = {
  heading: string;
  stat1Number: string;
  stat1Label: string;
  stat2Number: string;
  stat2Label: string;
  stat3Number: string;
  stat3Label: string;
};

export const trustSocialProofComponents: Config["components"] = {
  Readly_TrustSocialProof: {
    label: "📖 Trust & Logo Partner (Readly)",
    fields: {
      heading: { type: "text", label: "Teks Judul Trust" },
      stat1Number: { type: "text", label: "Statistik 1 Angka" },
      stat1Label: { type: "text", label: "Statistik 1 Label" },
      stat2Number: { type: "text", label: "Statistik 2 Angka" },
      stat2Label: { type: "text", label: "Statistik 2 Label" },
      stat3Number: { type: "text", label: "Statistik 3 Angka" },
      stat3Label: { type: "text", label: "Statistik 3 Label" },
    },
    defaultProps: {
      heading: "Dipercaya oleh ribuan pembaca dari berbagai institusi dan perusahaan",
      stat1Number: "15.000+",
      stat1Label: "Eksemplar Terbaca",
      stat2Number: "98.4%",
      stat2Label: "Tingkat Kepuasan",
      stat3Number: "4.9/5",
      stat3Label: "Rating Ulasan",
    },
    render: ({
      heading = "Dipercaya oleh ribuan pembaca dari berbagai institusi dan perusahaan",
      stat1Number = "15.000+",
      stat1Label = "Eksemplar Terbaca",
      stat2Number = "98.4%",
      stat2Label = "Tingkat Kepuasan",
      stat3Number = "4.9/5",
      stat3Label = "Rating Ulasan",
      puck,
      id,
    }: Partial<ReadlyTrustSocialProofProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section className="py-12 border-y border-slate-100 bg-slate-50/40">
          <div className="rd-container">
            {/* Heading text */}
            <p className="text-center text-xs sm:text-sm font-semibold tracking-wider text-indigo-900/60 uppercase mb-8">
              <InlineText id={componentId} propName="heading" value={heading} tag="span" />
            </p>

            {/* Brand Logo Row */}
            <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 md:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
              {/* Google */}
              <div className="flex items-center gap-1.5 font-bold text-lg text-slate-700 select-none">
                <span className="text-blue-500 font-black text-xl">G</span>
                <span className="text-red-500 font-black text-xl">o</span>
                <span className="text-amber-500 font-black text-xl">o</span>
                <span className="text-blue-500 font-black text-xl">g</span>
                <span className="text-emerald-500 font-black text-xl">l</span>
                <span className="text-red-500 font-black text-xl">e</span>
              </div>

              {/* Tokopedia */}
              <div className="flex items-center gap-1.5 font-extrabold text-lg text-emerald-700 select-none tracking-tight">
                <div className="w-5 h-5 rounded-full bg-emerald-600 flex items-center justify-center text-white text-xs font-black">
                  t
                </div>
                <span>tokopedia</span>
              </div>

              {/* Traveloka */}
              <div className="flex items-center gap-1 font-bold text-lg text-sky-600 select-none tracking-tight">
                <span>traveloka</span>
                <span className="text-xs">🕊️</span>
              </div>

              {/* Gojek */}
              <div className="flex items-center gap-1.5 font-black text-lg text-emerald-600 select-none tracking-tight">
                <div className="w-4 h-4 rounded-full border-3 border-emerald-600" />
                <span>gojek</span>
              </div>

              {/* Ruangguru */}
              <div className="flex items-center gap-1 font-bold text-lg text-slate-800 select-none tracking-tight">
                <span className="text-indigo-600 font-black">ruang</span>
                <span>guru</span>
              </div>
            </div>

            {/* Subtle Key Metrics Divider & Stats */}
            <div className="mt-12 pt-8 border-t border-slate-200/60 grid grid-cols-1 sm:grid-cols-3 gap-6 text-center max-w-3xl mx-auto">
              <div className="flex flex-col items-center justify-center">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  <InlineText id={componentId} propName="stat1Number" value={stat1Number} tag="span" />
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">
                  <InlineText id={componentId} propName="stat1Label" value={stat1Label} tag="span" />
                </div>
              </div>

              <div className="flex flex-col items-center justify-center sm:border-x sm:border-slate-200/60">
                <div className="text-2xl sm:text-3xl font-black text-indigo-600 tracking-tight">
                  <InlineText id={componentId} propName="stat2Number" value={stat2Number} tag="span" />
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">
                  <InlineText id={componentId} propName="stat2Label" value={stat2Label} tag="span" />
                </div>
              </div>

              <div className="flex flex-col items-center justify-center">
                <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  <InlineText id={componentId} propName="stat3Number" value={stat3Number} tag="span" />
                </div>
                <div className="text-xs font-medium text-slate-500 mt-1">
                  <InlineText id={componentId} propName="stat3Label" value={stat3Label} tag="span" />
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
