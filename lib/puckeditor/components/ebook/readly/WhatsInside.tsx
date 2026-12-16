"use client";
import React, { useState } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Clock, CheckCircle2, BookOpen } from "lucide-react";

type ChapterItem = {
  number: string;
  title: string;
  duration: string;
  summary: string;
  takeaway: string;
};

export type ReadlyWhatsInsideProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  chapters: ChapterItem[];
};

export const whatsInsideComponents: Config["components"] = {
  Readly_WhatsInside: {
    label: "📖 Daftar Isi & Bab Ebook (Readly)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul Penjelasan" },
      chapters: {
        type: "array",
        label: "Daftar Bab & Silabus",
        arrayFields: {
          number: { type: "text", label: "Nomor Bab (01, 02, ...)" },
          title: { type: "text", label: "Judul Bab" },
          duration: { type: "text", label: "Estimasi Baca (contoh: 25 Menit)" },
          summary: { type: "textarea", label: "Ringkasan Bab" },
          takeaway: { type: "text", label: "Keluaran / Output Praktis" },
        },
        getItemSummary: (item: ChapterItem) => `${item.number} — ${item.title}` || "Bab",
      },
    },
    defaultProps: {
      eyebrow: "STRUKTUR SILABUS SISTEMATIS",
      title: "Apa Saja yang Akan Anda Pelajari di Dalamnya?",
      subtitle:
        "Panduan 5 modul terstruktur dari fondasi psikologis hingga lembar kerja eksekusi harian yang siap pakai.",
      chapters: [
        {
          number: "01",
          title: "Fondasi Mental & Dekonstruksi Kesibukan Palsu",
          duration: "20 Menit Baca",
          summary:
            "Memahami jebakan dopamine trap, ilusi multitasking, dan cara mereset cara pandang terhadap produktivitas esensial.",
          takeaway: "Output: Mindset audit & identifikasi 3 penguras energi terbesar Anda.",
        },
        {
          number: "02",
          title: "Arsitektur Waktu: Seni Time-Blocking & Deep Work",
          duration: "30 Menit Baca",
          summary:
            "Metodologi membagi hari ke dalam blok waktu tak tergoyahkan, menciptakan benteng fokus tanpa terdistraksi notifikasi.",
          takeaway: "Output: Cetak biru jadwal ideal mingguan bebas rasa cemas.",
        },
        {
          number: "03",
          title: "Energi Manajemen: Ritme Kerja dan Istirahat Produktif",
          duration: "25 Menit Baca",
          summary:
            "Bukan waktu yang kita kelola, melainkan energi biologis. Panduan menjaga stamina pikiran agar tetap prima hingga sore.",
          takeaway: "Output: Protokol pemulihan energi mikro 5-menit di sela pekerjaan.",
        },
        {
          number: "04",
          title: "Sistem Otomasi Habit Tanpa Bergantung pada Motivasi",
          duration: "25 Menit Baca",
          summary:
            "Membangun rutinitas yang berjalan dengan 'autopilot' menggunakan sistem identity-based habit and cue triggering.",
          takeaway: "Output: Habit tracker 14-hari siap diaplikasikan.",
        },
        {
          number: "05",
          title: "Evaluasi Mingguan & Toolkit Lembar Kerja Notion",
          duration: "20 Menit Baca",
          summary:
            "Cara melakukan review mingguan dalam 15 menit agar tidak ada target yang terlewat, lengkap dengan panduan template digital.",
          takeaway: "Output: Akses langsung ke dashboard template Notion siap duplikasi.",
        },
      ],
    },
    render: function ReadlyWhatsInsideRender({
      eyebrow = "STRUKTUR SILABUS SISTEMATIS",
      title = "Apa Saja yang Akan Anda Pelajari di Dalamnya?",
      subtitle = "Panduan 5 modul terstruktur dari fondasi psikologis hingga lembar kerja eksekusi.",
      chapters = [],
      puck,
      id,
    }: Partial<ReadlyWhatsInsideProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const [activeIndex, setActiveIndex] = useState(0);

      return (
        <section id="whats-inside" className="rd-section bg-slate-50/50">
          <div className="rd-container">
            {/* Section Header */}
            <div className="max-w-3xl mx-auto text-center mb-16">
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

            {/* Editorial Timeline / Chapter List (NOT cramped cards!) */}
            <div className="max-w-4xl mx-auto space-y-4">
              {chapters.map((chap: ChapterItem, idx: number) => {
                const isActive = activeIndex === idx;

                return (
                  <div
                    key={idx}
                    onClick={() => setActiveIndex(idx)}
                    className={`rounded-2xl border transition-all duration-300 p-6 sm:p-7 cursor-pointer ${
                      isActive
                        ? "bg-white border-indigo-300/80 shadow-md ring-2 ring-indigo-500/10"
                        : "bg-white/70 border-slate-200/70 hover:bg-white hover:border-slate-300 shadow-xs"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      {/* Left: Number + Title */}
                      <div className="flex items-start gap-4 sm:gap-6">
                        <span
                          className={`text-2xl sm:text-3xl font-black tracking-tight shrink-0 transition-colors ${
                            isActive ? "text-indigo-600" : "text-slate-300"
                          }`}
                        >
                          {chap.number}
                        </span>

                        <div className="space-y-1.5">
                          <h3
                            className={`text-lg sm:text-xl font-bold tracking-tight transition-colors ${
                              isActive ? "text-slate-900" : "text-slate-700"
                            }`}
                          >
                            {chap.title}
                          </h3>

                          {/* Expanded Detail when active or clean preview */}
                          <p className="text-sm text-slate-600 leading-relaxed max-w-2xl pt-1">
                            {chap.summary}
                          </p>

                          <div className="pt-2 flex flex-wrap items-center gap-3">
                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              {chap.takeaway}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Right: Reading duration badge */}
                      <div className="shrink-0 flex items-center gap-1.5 text-xs font-semibold text-slate-400 bg-slate-100/80 px-3 py-1.5 rounded-lg">
                        <Clock className="w-3.5 h-3.5 text-slate-500" />
                        <span className="hidden sm:inline">{chap.duration}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Note */}
            <div className="mt-10 text-center">
              <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-2xs">
                <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                Total 120+ halaman, disertai 15 diagram visual dan 5 template praktis.
              </span>
            </div>
          </div>
        </section>
      );
    },
  },
};
