"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { AlertCircle, CheckCircle2, ArrowRight } from "lucide-react";

export type ReadlyProblemSolutionProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  problemHeading: string;
  problem1Title: string;
  problem1Desc: string;
  problem2Title: string;
  problem2Desc: string;
  problem3Title: string;
  problem3Desc: string;
  solutionHeading: string;
  solution1Title: string;
  solution1Desc: string;
  solution2Title: string;
  solution2Desc: string;
  solution3Title: string;
  solution3Desc: string;
};

export const problemSolutionComponents: Config["components"] = {
  Readly_ProblemSolution: {
    label: "📖 Problem & Solution (Readly)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil" },
      title: { type: "text", label: "Judul Utama Section" },
      subtitle: { type: "textarea", label: "Subjudul Penjelasan" },
      problemHeading: { type: "text", label: "Header Kolom Masalah" },
      problem1Title: { type: "text", label: "Masalah 1 Judul" },
      problem1Desc: { type: "textarea", label: "Masalah 1 Penjelasan" },
      problem2Title: { type: "text", label: "Masalah 2 Judul" },
      problem2Desc: { type: "textarea", label: "Masalah 2 Penjelasan" },
      problem3Title: { type: "text", label: "Masalah 3 Judul" },
      problem3Desc: { type: "textarea", label: "Masalah 3 Penjelasan" },
      solutionHeading: { type: "text", label: "Header Kolom Solusi" },
      solution1Title: { type: "text", label: "Solusi 1 Judul" },
      solution1Desc: { type: "textarea", label: "Solusi 1 Penjelasan" },
      solution2Title: { type: "text", label: "Solusi 2 Judul" },
      solution2Desc: { type: "textarea", label: "Solusi 2 Penjelasan" },
      solution3Title: { type: "text", label: "Solusi 3 Judul" },
      solution3Desc: { type: "textarea", label: "Solusi 3 Penjelasan" },
    },
    defaultProps: {
      eyebrow: "MENGAPA BANYAK ORANG TERJEBAK",
      title: "Apakah Hari Anda Terasa Penuh Kesibukan, Namun Minim Hasil Nyata?",
      subtitle:
        "Sebagian besar profesional bukan kekurangan waktu, melainkan kehabisan energi akibat sistem kerja yang reaktif dan tanpa arah yang jelas.",
      problemHeading: "Realita yang Kerap Menghambat",
      problem1Title: "Kelelahan Mental Akibat Notifikasi & Distraksi",
      problem1Desc:
        "Fokus terpecah setiap 10 menit oleh pesan dan email, membuat otak terus berpindah konteks dan kehilangan daya pikir mendalam.",
      problem2Title: "Daftar To-Do Panjang Tanpa Prioritas Terarah",
      problem2Desc:
        "Sibuk mengerjakan hal-hal mendesak orang lain sepanjang hari, sementara proyek strategis masa depan terus tertunda.",
      problem3Title: "Prokrastinasi & Rasa Bersalah di Akhir Hari",
      problem3Desc:
        "Menutup laptop dengan perasaan cemas karena target utama belum terselesaikan secara tuntas dan konsisten.",
      solutionHeading: "Cara Baru yang Diajarkan Ebook Ini",
      solution1Title: "Kerangka Kerja Fokus 90-Menit Terstruktur",
      solution1Desc:
        "Kuasai seni deep work dengan ritme sirkadian tubuh agar tugas krusial tuntas sebelum jam makan siang tanpa rasa terbebani.",
      solution2Title: "Matriks Eliminasi & Proteksi Energi Harian",
      solution2Desc:
        "Pelajari cara berkata 'tidak' secara elegan dan mengeliminasi 80% hal sepele yang menguras kapasitas fokus Anda.",
      solution3Title: "Sistem Eksekusi Otomatis Berbasis Habit Loop",
      solution3Desc:
        "Bangun rutinitas kerja harian yang berjalan mulus tanpa mengandalkan willpower atau motivasi sesaat yang mudah habis.",
    },
    render: ({
      eyebrow = "MENGAPA BANYAK ORANG TERJEBAK",
      title = "Apakah Hari Anda Terasa Penuh Kesibukan, Namun Minim Hasil Nyata?",
      subtitle = "Sebagian besar profesional bukan kekurangan waktu, melainkan kehabisan energi akibat sistem kerja yang reaktif.",
      problemHeading = "Realita yang Kerap Menghambat",
      problem1Title = "Kelelahan Mental Akibat Notifikasi & Distraksi",
      problem1Desc = "Fokus terpecah setiap 10 menit oleh pesan dan email.",
      problem2Title = "Daftar To-Do Panjang Tanpa Prioritas Terarah",
      problem2Desc = "Sibuk mengerjakan hal-hal mendesak orang lain sepanjang hari.",
      problem3Title = "Prokrastinasi & Rasa Bersalah di Akhir Hari",
      problem3Desc = "Menutup laptop dengan perasaan cemas karena target utama tertunda.",
      solutionHeading = "Cara Baru yang Diajarkan Ebook Ini",
      solution1Title = "Kerangka Kerja Fokus 90-Menit Terstruktur",
      solution1Desc = "Kuasai seni deep work dengan ritme sirkadian tubuh.",
      solution2Title = "Matriks Eliminasi & Proteksi Energi Harian",
      solution2Desc = "Pelajari cara berkata 'tidak' dan mengeliminasi 80% hal sepele.",
      solution3Title = "Sistem Eksekusi Otomatis Berbasis Habit Loop",
      solution3Desc = "Bangun rutinitas kerja harian yang berjalan mulus.",
      puck,
      id,
    }: Partial<ReadlyProblemSolutionProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section id="problem-solution" className="rd-section bg-white">
          <div className="rd-container">
            {/* Header Section */}
            <div className="max-w-3xl mx-auto text-center mb-16 md:mb-20">
              <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase mb-3 block">
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-black text-slate-900 leading-tight tracking-tight mb-5">
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
                <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
              </p>
            </div>

            {/* Split Editorial Comparison Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
              {/* LEFT: THE PROBLEM */}
              <div className="p-8 sm:p-10 rounded-3xl bg-slate-50/80 border border-slate-200/80 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                      <AlertCircle className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <h3 className="text-xl font-extrabold text-slate-900 tracking-tight">
                      <InlineText id={componentId} propName="problemHeading" value={problemHeading} tag="span" />
                    </h3>
                  </div>

                  <div className="space-y-6">
                    {/* Item 1 */}
                    <div className="border-l-2 border-rose-300 pl-4 py-1">
                      <h4 className="text-base font-bold text-slate-900 mb-1">
                        <InlineText id={componentId} propName="problem1Title" value={problem1Title} tag="span" />
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        <InlineText id={componentId} propName="problem1Desc" value={problem1Desc} tag="span" />
                      </p>
                    </div>

                    {/* Item 2 */}
                    <div className="border-l-2 border-rose-300 pl-4 py-1">
                      <h4 className="text-base font-bold text-slate-900 mb-1">
                        <InlineText id={componentId} propName="problem2Title" value={problem2Title} tag="span" />
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        <InlineText id={componentId} propName="problem2Desc" value={problem2Desc} tag="span" />
                      </p>
                    </div>

                    {/* Item 3 */}
                    <div className="border-l-2 border-rose-300 pl-4 py-1">
                      <h4 className="text-base font-bold text-slate-900 mb-1">
                        <InlineText id={componentId} propName="problem3Title" value={problem3Title} tag="span" />
                      </h4>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        <InlineText id={componentId} propName="problem3Desc" value={problem3Desc} tag="span" />
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-slate-200/60 text-xs font-semibold text-rose-700">
                  Hasil: Siklus kelelahan tanpa perkembangan karir yang signifikan.
                </div>
              </div>

              {/* RIGHT: THE SOLUTION */}
              <div
                className="p-8 sm:p-10 rounded-3xl flex flex-col justify-between text-slate-900 relative overflow-hidden"
                style={{
                  backgroundColor: "var(--rd-lavender-badge, #EEF2FF)",
                  border: "1px solid rgba(79, 70, 229, 0.20)",
                  boxShadow: "0 10px 30px -5px rgba(79, 70, 229, 0.08)",
                }}
              >
                <div>
                  <div className="flex items-center gap-3 mb-8">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <CheckCircle2 className="w-5 h-5 stroke-[2.2]" />
                    </div>
                    <h3 className="text-xl font-extrabold text-indigo-950 tracking-tight">
                      <InlineText id={componentId} propName="solutionHeading" value={solutionHeading} tag="span" />
                    </h3>
                  </div>

                  <div className="space-y-6">
                    {/* Item 1 */}
                    <div className="border-l-2 border-indigo-500 pl-4 py-1">
                      <h4 className="text-base font-bold text-indigo-950 mb-1">
                        <InlineText id={componentId} propName="solution1Title" value={solution1Title} tag="span" />
                      </h4>
                      <p className="text-sm text-indigo-900/80 leading-relaxed">
                        <InlineText id={componentId} propName="solution1Desc" value={solution1Desc} tag="span" />
                      </p>
                    </div>

                    {/* Item 2 */}
                    <div className="border-l-2 border-indigo-500 pl-4 py-1">
                      <h4 className="text-base font-bold text-indigo-950 mb-1">
                        <InlineText id={componentId} propName="solution2Title" value={solution2Title} tag="span" />
                      </h4>
                      <p className="text-sm text-indigo-900/80 leading-relaxed">
                        <InlineText id={componentId} propName="solution2Desc" value={solution2Desc} tag="span" />
                      </p>
                    </div>

                    {/* Item 3 */}
                    <div className="border-l-2 border-indigo-500 pl-4 py-1">
                      <h4 className="text-base font-bold text-indigo-950 mb-1">
                        <InlineText id={componentId} propName="solution3Title" value={solution3Title} tag="span" />
                      </h4>
                      <p className="text-sm text-indigo-900/80 leading-relaxed">
                        <InlineText id={componentId} propName="solution3Desc" value={solution3Desc} tag="span" />
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-indigo-200/60 flex items-center justify-between text-xs font-bold text-indigo-700">
                  <span>Hasil: Jam kerja lebih singkat, progres nyata berlipat.</span>
                  <ArrowRight className="w-4 h-4 text-indigo-600" />
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
