"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Users, Award, Star, CheckCircle } from "lucide-react";

export type WebitalkStatsProps = {
  stat1Number: string;
  stat1Label: string;
  stat2Number: string;
  stat2Label: string;
  stat3Number: string;
  stat3Label: string;
  stat4Number: string;
  stat4Label: string;
  partnerHeading: string;
};

export const statsComponents: Config["components"] = {
  Webitalk_Stats: {
    label: "🎓 Statistik & Trust Alumni (WebiTalk)",
    fields: {
      stat1Number: { type: "text", label: "Stat 1 Angka" },
      stat1Label: { type: "text", label: "Stat 1 Label" },
      stat2Number: { type: "text", label: "Stat 2 Angka" },
      stat2Label: { type: "text", label: "Stat 2 Label" },
      stat3Number: { type: "text", label: "Stat 3 Angka" },
      stat3Label: { type: "text", label: "Stat 3 Label" },
      stat4Number: { type: "text", label: "Stat 4 Angka" },
      stat4Label: { type: "text", label: "Stat 4 Label" },
      partnerHeading: { type: "text", label: "Judul Mitra Alumni" },
    },
    defaultProps: {
      stat1Number: "2.500+",
      stat1Label: "Peserta Telah Bergabung",
      stat2Number: "50+",
      stat2Label: "Batch Kelas & Workshop",
      stat3Number: "4.9/5",
      stat3Label: "Rating Ulasan Peserta",
      stat4Number: "98.4%",
      stat4Label: "Tingkat Rekomendasi",
      partnerHeading: "Dipercaya oleh profesional dan talenta dari perusahaan teknologi terkemuka",
    },
    render: ({
      stat1Number = "2.500+",
      stat1Label = "Peserta Telah Bergabung",
      stat2Number = "50+",
      stat2Label = "Batch Kelas & Workshop",
      stat3Number = "4.9/5",
      stat3Label = "Rating Ulasan Peserta",
      stat4Number = "98.4%",
      stat4Label = "Tingkat Rekomendasi",
      partnerHeading = "Dipercaya oleh profesional dan talenta dari perusahaan teknologi terkemuka",
      puck,
      id,
    }: Partial<WebitalkStatsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section className="py-12 md:py-16 bg-white border-b border-slate-100 relative">
          <div className="wb-container">
            {/* 1. Metric Counter Boxes */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-12">
              {/* Stat 1 */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/60 border border-blue-100/80 transition-transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Users className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
                    <InlineText id={componentId} propName="stat1Number" value={stat1Number} tag="span" />
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-1 leading-snug">
                    <InlineText id={componentId} propName="stat1Label" value={stat1Label} tag="span" />
                  </div>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/60 border border-blue-100/80 transition-transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Award className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
                    <InlineText id={componentId} propName="stat2Number" value={stat2Number} tag="span" />
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-1 leading-snug">
                    <InlineText id={componentId} propName="stat2Label" value={stat2Label} tag="span" />
                  </div>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/60 border border-blue-100/80 transition-transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <Star className="w-6 h-6 stroke-[2.2] fill-amber-300 text-amber-300" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
                    <InlineText id={componentId} propName="stat3Number" value={stat3Number} tag="span" />
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-1 leading-snug">
                    <InlineText id={componentId} propName="stat3Label" value={stat3Label} tag="span" />
                  </div>
                </div>
              </div>

              {/* Stat 4 */}
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/60 border border-blue-100/80 transition-transform hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0 shadow-md">
                  <CheckCircle className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none">
                    <InlineText id={componentId} propName="stat4Number" value={stat4Number} tag="span" />
                  </div>
                  <div className="text-xs font-semibold text-slate-600 mt-1 leading-snug">
                    <InlineText id={componentId} propName="stat4Label" value={stat4Label} tag="span" />
                  </div>
                </div>
              </div>
            </div>

            {/* 2. Partner / Alumni Logos */}
            <div className="pt-2 text-center">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-6">
                <InlineText id={componentId} propName="partnerHeading" value={partnerHeading} tag="span" />
              </p>
              <div className="flex flex-wrap items-center justify-center gap-8 sm:gap-12 lg:gap-16 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
                <span className="text-xl sm:text-2xl font-black tracking-tighter text-slate-800">Google</span>
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-600">tokopedia</span>
                <span className="text-xl sm:text-2xl font-black tracking-tight text-blue-600">traveloka</span>
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-emerald-700">gojek</span>
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-orange-600">Shopee</span>
                <span className="text-xl sm:text-2xl font-black tracking-tight text-slate-700">Microsoft</span>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
