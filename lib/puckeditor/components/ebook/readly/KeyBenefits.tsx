"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Zap, Clock, FileCheck, RefreshCw } from "lucide-react";

export type ReadlyKeyBenefitsProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  benefit1Title: string;
  benefit1Desc: string;
  benefit2Title: string;
  benefit2Desc: string;
  benefit3Title: string;
  benefit3Desc: string;
  benefit4Title: string;
  benefit4Desc: string;
};

export const keyBenefitsComponents: Config["components"] = {
  Readly_KeyBenefits: {
    label: "📖 Keunggulan Utama (Readly)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil" },
      title: { type: "text", label: "Judul Utama Section" },
      subtitle: { type: "textarea", label: "Subjudul Penjelasan" },
      benefit1Title: { type: "text", label: "Benefit 1 Judul" },
      benefit1Desc: { type: "textarea", label: "Benefit 1 Deskripsi" },
      benefit2Title: { type: "text", label: "Benefit 2 Judul" },
      benefit2Desc: { type: "textarea", label: "Benefit 2 Deskripsi" },
      benefit3Title: { type: "text", label: "Benefit 3 Judul" },
      benefit3Desc: { type: "textarea", label: "Benefit 3 Deskripsi" },
      benefit4Title: { type: "text", label: "Benefit 4 Judul" },
      benefit4Desc: { type: "textarea", label: "Benefit 4 Deskripsi" },
    },
    defaultProps: {
      eyebrow: "NILAI LEBIH UNTUK ANDA",
      title: "Mengapa Ebook Ini Berbeda dari Buku Produktivitas Lainnya?",
      subtitle:
        "Bukan sekadar kutipan motivasi yang terlupakan dalam seminggu, melainkan sistem operasional harian yang teruji dan dapat diukur kemajuannya.",
      benefit1Title: "Kerangka Kerja Aplikatif 24 Jam",
      benefit1Desc:
        "Setiap bab ditutup dengan panduan tindakan spesifik yang langsung dapat Anda eksekusi dalam waktu kurang dari 24 jam.",
      benefit2Title: "Hemat 100+ Jam Riset Literatur",
      benefit2Desc:
        "Intisari dari puluhan buku psikologi kognitif dan produktivitas dunia disaring ke dalam konsep padat yang mudah dicerna.",
      benefit3Title: "Disertai 5 Template Notion Siap Pakai",
      benefit3Desc:
        "Tinggal duplikasi dashboard habit tracker, agenda harian, dan matriks prioritas ke ruang kerja digital Anda tanpa repot.",
      benefit4Title: "Akses Seumur Hidup & Update Gratis",
      benefit4Desc:
        "Dapatkan akses tanpa batas waktu. Setiap ada pembaruan studi kasus atau materi tambahan, Anda akan menerimanya secara cuma-cuma.",
    },
    render: ({
      eyebrow = "NILAI LEBIH UNTUK ANDA",
      title = "Mengapa Ebook Ini Berbeda dari Buku Produktivitas Lainnya?",
      subtitle = "Bukan sekadar kutipan motivasi, melainkan sistem operasional harian yang teruji.",
      benefit1Title = "Kerangka Kerja Aplikatif 24 Jam",
      benefit1Desc = "Setiap bab ditutup dengan panduan tindakan spesifik.",
      benefit2Title = "Hemat 100+ Jam Riset Literatur",
      benefit2Desc = "Intisari dari puluhan buku psikologi kognitif disaring padat.",
      benefit3Title = "Disertai 5 Template Notion Siap Pakai",
      benefit3Desc = "Tinggal duplikasi dashboard habit tracker ke ruang kerja Anda.",
      benefit4Title = "Akses Seumur Hidup & Update Gratis",
      benefit4Desc = "Dapatkan akses tanpa batas waktu beserta revisi materi berkala.",
      puck,
      id,
    }: Partial<ReadlyKeyBenefitsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section className="rd-section bg-slate-50/40">
          <div className="rd-container">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
              <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase mb-3 block">
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 leading-tight tracking-tight mb-4">
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
              </p>
            </div>

            {/* 4 Value Pillars Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
              {/* Benefit 1 */}
              <div className="flex items-start gap-5 p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
                  <Zap className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                    <InlineText id={componentId} propName="benefit1Title" value={benefit1Title} tag="span" />
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    <InlineText id={componentId} propName="benefit1Desc" value={benefit1Desc} tag="span" />
                  </p>
                </div>
              </div>

              {/* Benefit 2 */}
              <div className="flex items-start gap-5 p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
                  <Clock className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                    <InlineText id={componentId} propName="benefit2Title" value={benefit2Title} tag="span" />
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    <InlineText id={componentId} propName="benefit2Desc" value={benefit2Desc} tag="span" />
                  </p>
                </div>
              </div>

              {/* Benefit 3 */}
              <div className="flex items-start gap-5 p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
                  <FileCheck className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                    <InlineText id={componentId} propName="benefit3Title" value={benefit3Title} tag="span" />
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    <InlineText id={componentId} propName="benefit3Desc" value={benefit3Desc} tag="span" />
                  </p>
                </div>
              </div>

              {/* Benefit 4 */}
              <div className="flex items-start gap-5 p-8 rounded-3xl bg-white border border-slate-200/80 shadow-xs hover:shadow-md transition-all">
                <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0 border border-indigo-100">
                  <RefreshCw className="w-6 h-6 stroke-[2.2]" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-extrabold text-slate-900 tracking-tight">
                    <InlineText id={componentId} propName="benefit4Title" value={benefit4Title} tag="span" />
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    <InlineText id={componentId} propName="benefit4Desc" value={benefit4Desc} tag="span" />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
