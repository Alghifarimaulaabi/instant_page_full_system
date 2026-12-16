"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Sparkles, Target, Compass, Zap } from "lucide-react";

export type WebitalkAboutProps = {
  eyebrow: string;
  title: string;
  paragraph1: string;
  paragraph2: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar3Title: string;
  pillar3Desc: string;
  quoteText: string;
  quoteAuthor: string;
};

export const aboutComponents: Config["components"] = {
  Webitalk_About: {
    label: "🎓 Tentang Webinar (WebiTalk)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      title: { type: "text", label: "Judul Utama" },
      paragraph1: { type: "textarea", label: "Paragraf 1" },
      paragraph2: { type: "textarea", label: "Paragraf 2" },
      pillar1Title: { type: "text", label: "Pilar 1 Judul" },
      pillar1Desc: { type: "textarea", label: "Pilar 1 Deskripsi" },
      pillar2Title: { type: "text", label: "Pilar 2 Judul" },
      pillar2Desc: { type: "textarea", label: "Pilar 2 Deskripsi" },
      pillar3Title: { type: "text", label: "Pilar 3 Judul" },
      pillar3Desc: { type: "textarea", label: "Pilar 3 Deskripsi" },
      quoteText: { type: "textarea", label: "Kutipan / Quote" },
      quoteAuthor: { type: "text", label: "Penulis Quote" },
    },
    defaultProps: {
      eyebrow: "TENTANG WEBINAR INI",
      title: "Jembatan Antara Potensi Diri dan Kesuksesan Karier Nyata di Era Digital",
      paragraph1:
        "Industri saat ini bergerak sangat cepat. Banyak talenta berbakat merasa terjebak pada rutinitas tanpa perkembangan karier yang signifikan karena belum memiliki peta jalan strategi yang tepat.",
      paragraph2:
        "Webinar intensif ini dirancang khusus oleh praktisi berpengalaman untuk memberikan wawasan aplikatif, membongkar rahasia akselerasi karier, dan membekali Anda dengan framework kerja yang langsung dapat dipraktikkan.",
      pillar1Title: "Siapa yang Wajib Mengikuti?",
      pillar1Desc:
        "Fresh graduate, profesional muda, tech talent, content creator, maupun siapa saja yang ingin melipatgandakan nilai jual dan kredibilitas profesional.",
      pillar2Title: "Metode Belajar Aplikatif",
      pillar2Desc:
        "100% berbasis studi kasus riil industri modern, bukan sekadar teori tekstual yang sulit diaplikasikan ke dunia kerja sehari-hari.",
      pillar3Title: "Hasil Nyata & Terukur",
      pillar3Desc:
        "Pulang dengan portofolio terarah, strategi negosiasi gaji teruji, serta koneksi jaringan profesional berharga.",
      quoteText:
        "Investasi terbaik bukanlah pada tren sesaat, melainkan pada kapasitas pikiran dan keahlian bernilai tinggi yang tidak bisa tergantikan.",
      quoteAuthor: "WebiTalk Instructor Council",
    },
    render: ({
      eyebrow = "TENTANG WEBINAR INI",
      title = "Jembatan Antara Potensi Diri dan Kesuksesan Karier Nyata di Era Digital",
      paragraph1 = "Industri saat ini bergerak sangat cepat...",
      paragraph2 = "Webinar intensif ini dirancang khusus...",
      pillar1Title = "Siapa yang Wajib Mengikuti?",
      pillar1Desc = "Fresh graduate, profesional muda...",
      pillar2Title = "Metode Belajar Aplikatif",
      pillar2Desc = "100% berbasis studi kasus riil...",
      pillar3Title = "Hasil Nyata & Terukur",
      pillar3Desc = "Pulang dengan portofolio terarah...",
      quoteText = "Investasi terbaik bukanlah pada tren sesaat...",
      quoteAuthor = "WebiTalk Instructor Council",
      puck,
      id,
    }: Partial<WebitalkAboutProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section id="about" className="wb-section bg-slate-50/50 relative">
          <div className="wb-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              {/* Left Column: Big Narrative */}
              <div className="lg:col-span-6 space-y-6">
                <div className="wb-badge-light">
                  <Sparkles className="w-3.5 h-3.5" />
                  <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                </div>

                <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
                  <InlineText id={componentId} propName="title" value={title} tag="span" />
                </h2>

                <p className="text-base text-slate-600 leading-relaxed font-normal">
                  <InlineText id={componentId} propName="paragraph1" value={paragraph1} tag="span" />
                </p>

                <p className="text-base text-slate-600 leading-relaxed font-normal">
                  <InlineText id={componentId} propName="paragraph2" value={paragraph2} tag="span" />
                </p>

                {/* Highlight Quote Box */}
                <div
                  className="p-6 rounded-2xl text-white shadow-xl relative overflow-hidden mt-6"
                  style={{ background: "linear-gradient(to right, var(--wb-primary, #0B4FD8), var(--wb-electric, #1060FD))" }}
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                  <p className="text-sm sm:text-base font-semibold italic leading-relaxed text-blue-50">
                    “<InlineText id={componentId} propName="quoteText" value={quoteText} tag="span" />”
                  </p>
                  <p className="text-xs font-bold uppercase tracking-wider text-cyan-200 mt-3">
                    — <InlineText id={componentId} propName="quoteAuthor" value={quoteAuthor} tag="span" />
                  </p>
                </div>
              </div>

              {/* Right Column: Key Pillars */}
              <div className="lg:col-span-6 space-y-5">
                {/* Pillar 1 */}
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/80 shadow-sm transition-all hover:shadow-md hover:border-blue-300">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <Target className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    <InlineText id={componentId} propName="pillar1Title" value={pillar1Title} tag="span" />
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    <InlineText id={componentId} propName="pillar1Desc" value={pillar1Desc} tag="span" />
                  </p>
                </div>

                {/* Pillar 2 */}
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/80 shadow-sm transition-all hover:shadow-md hover:border-blue-300">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <Compass className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    <InlineText id={componentId} propName="pillar2Title" value={pillar2Title} tag="span" />
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    <InlineText id={componentId} propName="pillar2Desc" value={pillar2Desc} tag="span" />
                  </p>
                </div>

                {/* Pillar 3 */}
                <div className="p-6 sm:p-7 rounded-3xl bg-white border border-slate-200/80 shadow-sm transition-all hover:shadow-md hover:border-blue-300">
                  <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4">
                    <Zap className="w-5 h-5 stroke-[2.2]" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">
                    <InlineText id={componentId} propName="pillar3Title" value={pillar3Title} tag="span" />
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed font-normal">
                    <InlineText id={componentId} propName="pillar3Desc" value={pillar3Desc} tag="span" />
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
