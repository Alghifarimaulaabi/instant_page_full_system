"use client";
import React, { useState } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Download } from "lucide-react";

export type ReadlyProductPreviewProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  sampleDownloadLabel: string;
  sampleDownloadHref: string;
};

export const productPreviewComponents: Config["components"] = {
  Readly_ProductPreview: {
    label: "📖 Preview Halaman Ebook (Readly)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil" },
      title: { type: "text", label: "Judul Section" },
      subtitle: { type: "textarea", label: "Subjudul Penjelasan" },
      sampleDownloadLabel: { type: "text", label: "Label Unduh Sampel" },
      sampleDownloadHref: { type: "text", label: "Link Unduh Sampel" },
    },
    defaultProps: {
      eyebrow: "DESAIN EDITORIAL PREMIUM",
      title: "Intip Halaman Pilihan Sebelum Membeli",
      subtitle:
        "Diformat secara presisi agar nyaman dibaca di layar iPad, laptop, Kindle, maupun smartphone dengan kontras tipografi standar internasional.",
      sampleDownloadLabel: "Unduh Sampel Bab 1 (Gratis PDF)",
      sampleDownloadHref: "#pricing",
    },
    render: function ReadlyProductPreviewRender({
      eyebrow = "DESAIN EDITORIAL PREMIUM",
      title = "Intip Halaman Pilihan Sebelum Membeli",
      subtitle = "Diformat secara presisi agar nyaman dibaca di layar iPad, laptop, maupun smartphone.",
      sampleDownloadLabel = "Unduh Sampel Bab 1 (Gratis PDF)",
      sampleDownloadHref = "#pricing",
      puck,
      id,
    }: Partial<ReadlyProductPreviewProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const [selectedTab, setSelectedTab] = useState(0);

      const previewTabs = [
        {
          label: "Hal. 18 — Framework Prioritas",
          chapter: "BAB 02: ARSITEKTUR WAKTU",
          heading: "Matriks Keputusan 4 Kuadran Energi",
          bodyText:
            "Tugas-tugas tidak hanya dievaluasi berdasarkan urgensi dan kepentingan, melainkan berdasarkan dampak kognitif jangka panjang. Di halaman ini Anda akan mempelajari cara menyaring 10 daftar pekerjaan harian menjadi 2 prioritas tanpa kompromi.",
          highlight: "✓ Framework visual eliminasi distraksi",
        },
        {
          label: "Hal. 42 — Protokol Deep Work",
          chapter: "BAB 03: DEEP WORK TANPA BURNOUT",
          heading: "Siklus Fokus 90 Menit Ultradian",
          bodyText:
            "Pikiran manusia beroperasi secara optimal dalam gelombang ritme 90-120 menit. Mengabaikan ritme biologis ini akan berujung pada brain fog dan penurunan ketajaman memori di sore hari.",
          highlight: "✓ Jadwal blok waktu bebas stres harian",
        },
        {
          label: "Hal. 86 — Notion Habit Audit",
          chapter: "BAB 05: TOOLKIT EVALUASI",
          heading: "Dashboard Pelacak Kebiasaan & Evaluasi",
          bodyText:
            "Format evaluasi mingguan 15 menit untuk mengidentifikasi kebocoran waktu dan merayakan progres pencapaian mikro sebelum memasuki pekan berikutnya.",
          highlight: "✓ Template Notion siap import 1 klik",
        },
      ];

      const current = previewTabs[selectedTab];

      return (
        <section id="preview" className="rd-section bg-white border-b border-slate-100">
          <div className="rd-container">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-12 md:mb-16">
              <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase mb-3 block">
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 leading-tight tracking-tight mb-4">
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
              </p>

              {/* Tab navigation pills */}
              <div className="flex flex-wrap items-center justify-center gap-2 mt-8">
                {previewTabs.map((t, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setSelectedTab(idx)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      selectedTab === idx
                        ? "bg-indigo-600 text-white shadow-sm scale-[1.02]"
                        : "bg-slate-100 text-slate-600 hover:bg-slate-200/70"
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Asymmetric Visual Preview Composition */}
            <div className="max-w-5xl mx-auto rounded-3xl bg-slate-900 text-white p-8 sm:p-12 lg:p-14 shadow-2xl relative overflow-hidden">
              {/* Subtle background mesh */}
              <div
                className="absolute inset-0 opacity-20 pointer-events-none"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at top right, rgba(99, 102, 241, 0.6) 0%, transparent 60%)",
                }}
              />

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
                {/* Left: Content explanation */}
                <div className="lg:col-span-6 space-y-5">
                  <span className="text-xs font-extrabold tracking-widest text-indigo-400 uppercase">
                    {current.chapter}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white leading-snug">
                    {current.heading}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                    {current.bodyText}
                  </p>

                  <div className="pt-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-950/60 border border-emerald-500/30 px-3.5 py-1.5 rounded-lg">
                      {current.highlight}
                    </span>
                  </div>

                  <div className="pt-4">
                    <a
                      href={sampleDownloadHref}
                      className="inline-flex items-center gap-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-xl transition-colors"
                    >
                      <Download className="w-4 h-4" />
                      <span>
                        <InlineText id={componentId} propName="sampleDownloadLabel" value={sampleDownloadLabel} tag="span" />
                      </span>
                    </a>
                  </div>
                </div>

                {/* Right: Mockup Page Frame Composition */}
                <div className="lg:col-span-6 flex justify-center">
                  <div className="w-full max-w-[340px] sm:max-w-[380px] aspect-[1/1.35] bg-white rounded-2xl p-6 sm:p-8 text-slate-900 shadow-2xl flex flex-col justify-between select-none relative rotate-1 hover:rotate-0 transition-transform duration-300">
                    <div>
                      <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-5">
                        <span className="text-[10px] font-black uppercase text-indigo-600 tracking-wider">
                          MINDSET PRODUKTIF • HAL. 0{selectedTab * 24 + 18}
                        </span>
                        <span className="text-[10px] text-slate-400">PDF VERSION 2.0</span>
                      </div>

                      <h4 className="text-base font-extrabold text-slate-900 leading-snug mb-3">
                        {current.heading}
                      </h4>

                      {/* Editorial content mockup skeleton */}
                      <div className="space-y-2 text-xs text-slate-600 leading-relaxed mb-4">
                        <p className="text-[11px] text-slate-500">
                          {current.bodyText.slice(0, 140)}...
                        </p>
                      </div>

                      {/* Diagram representation */}
                      <div className="p-3.5 rounded-xl bg-indigo-50/60 border border-indigo-100/80 space-y-2">
                        <div className="flex items-center justify-between text-[11px] font-bold text-indigo-950">
                          <span>Quadrant A: High Leverage</span>
                          <span className="text-indigo-600 font-extrabold">80% Impact</span>
                        </div>
                        <div className="w-full h-2 bg-indigo-200 rounded-full overflow-hidden">
                          <div className="w-4/5 h-full bg-indigo-600 rounded-full" />
                        </div>
                        <div className="flex items-center justify-between text-[10px] text-slate-500 pt-0.5">
                          <span>Waktu Eksekusi: Pagi Hari</span>
                          <span>Fokus: Tidak Terbagi</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-100 pt-3 flex items-center justify-between text-[10px] text-slate-400">
                      <span>Readly Digital Publishing</span>
                      <span>© Hak Cipta Dilindungi</span>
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
