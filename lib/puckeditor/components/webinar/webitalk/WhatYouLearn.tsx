"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Sparkles, CheckCircle, Clock } from "lucide-react";

type TopicItem = {
  number: string;
  title: string;
  duration: string;
  description: string;
  takeaway: string;
};

export type WebitalkWhatYouLearnProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  topics: TopicItem[];
};

export const whatYouLearnComponents: Config["components"] = {
  Webitalk_WhatYouLearn: {
    label: "🎓 Silabus & Materi Pembelajaran (WebiTalk)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul" },
      topics: {
        type: "array",
        label: "Daftar Modul & Materi",
        arrayFields: {
          number: { type: "text", label: "Nomor Modul (01, 02)" },
          title: { type: "text", label: "Judul Modul" },
          duration: { type: "text", label: "Durasi (30 Menit)" },
          description: { type: "textarea", label: "Deskripsi Materi" },
          takeaway: { type: "text", label: "Output / Key Takeaway" },
        },
        getItemSummary: (item: TopicItem) => item.title || "Modul",
        defaultItemProps: {
          number: "01",
          title: "Judul Modul Baru",
          duration: "25 Menit",
          description: "Deskripsi ringkas modul pembelajaran...",
          takeaway: "Output: Action item terukur",
        },
      },
    },
    defaultProps: {
      eyebrow: "SILABUS MATERI TERSTRUKTUR",
      title: "Apa Saja yang Akan Anda Pelajari Secara Mendalam?",
      subtitle:
        "Kurikulum komprehensif dirancang agar Anda dapat langsung mengimplementasikan strategi dalam waktu kurang dari 24 jam setelah sesi selesai.",
      topics: [
        {
          number: "01",
          title: "Strategi Personal Growth & Mindset Eksekusi",
          duration: "20 Menit",
          description:
            "Mendekonstruksi ilusi kesibukan tanpa arah, mengatasi imposter syndrome, dan membangun fondasi mental profesional berkinerja tinggi.",
          takeaway: "Output: Peta audit kebiasaan & template evaluasi energi harian.",
        },
        {
          number: "02",
          title: "High-Income Skills yang Dibutuhkan Industri Modern",
          duration: "30 Menit",
          description:
            "Memetakan keahlian spesifik yang dicari para tech company dan korporasi global, mulai dari data literacy, AI leveraging, hingga creative problem solving.",
          takeaway: "Output: Matriks pengembangan skill 6-bulan ke depan.",
        },
        {
          number: "03",
          title: "Membangun Personal Brand & Portofolio Magnetis",
          duration: "25 Menit",
          description:
            "Cara mengoptimalkan LinkedIn, GitHub, atau portfolio web pribadi agar dilirik oleh para hiring manager tanpa harus melamar secara agresif.",
          takeaway: "Output: Formula hook bio LinkedIn & struktur case study portofolio.",
        },
        {
          number: "04",
          title: "Career Breakthrough Strategy & Negosiasi Gaji",
          duration: "25 Menit",
          description:
            "Strategi mendapatkan promosi jabatan, berpindah karier (career pivoting), dan teknik negosiasi kompensasi berbasis nilai kontribusi nyata.",
          takeaway: "Output: Script percakapan negosiasi penawaran gaji teruji.",
        },
        {
          number: "05",
          title: "High-Value Networking & Membangun Koneksi Profesional",
          duration: "20 Menit",
          description:
            "Seni membangun relasi autentik dengan mentor, peers, dan stakeholder kunci tanpa merasa canggung atau transaksional semata.",
          takeaway: "Output: Template outreach pesan perkenalan cold-DM dengan respons 80%.",
        },
        {
          number: "06",
          title: "Action Plan 30 Hari Siap Eksekusi",
          duration: "15 Menit",
          description:
            "Menyusun rencana tindakan harian dan mingguan yang jelas, lengkap dengan milestone terukur agar pembelajaran tidak berhenti di catatan semata.",
          takeaway: "Output: Dashboard Notion Action Tracker terintegrasi.",
        },
      ],
    },
    render: ({
      eyebrow = "SILABUS MATERI TERSTRUKTUR",
      title = "Apa Saja yang Akan Anda Pelajari Secara Mendalam?",
      subtitle = "Kurikulum komprehensif dirancang...",
      topics = [],
      puck,
      id,
    }: Partial<WebitalkWhatYouLearnProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section id="syllabus" className="wb-section bg-white relative">
          <div className="wb-container">
            {/* Header Section */}
            <div className="max-w-3xl mx-auto text-center mb-14 md:mb-16">
              <div className="wb-badge-light mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal">
                <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
              </p>
            </div>

            {/* Grid of Topics (2 Columns on Desktop) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {topics.map((topic: TopicItem, idx: number) => (
                <div
                  key={idx}
                  className="p-6 sm:p-8 rounded-3xl bg-slate-50/70 border border-slate-200/80 hover:border-blue-300 hover:bg-white transition-all hover:shadow-lg flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Number + Duration */}
                    <div className="flex items-center justify-between gap-4 mb-4">
                      <span className="text-2xl font-black text-blue-600 tracking-tight font-mono">
                        {topic.number}
                      </span>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-100/70 text-blue-700">
                        <Clock className="w-3 h-3" />
                        <span>{topic.duration}</span>
                      </div>
                    </div>

                    {/* Topic Title */}
                    <h3 className="text-xl font-bold text-slate-900 leading-snug mb-3">
                      {topic.title}
                    </h3>

                    {/* Topic Description */}
                    <p className="text-sm text-slate-600 leading-relaxed font-normal mb-5">
                      {topic.description}
                    </p>
                  </div>

                  {/* Takeaway Pill */}
                  <div className="pt-4 border-t border-slate-200/80 flex items-center gap-2 text-xs font-semibold text-blue-700">
                    <CheckCircle className="w-4 h-4 shrink-0 text-blue-600" />
                    <span>{topic.takeaway}</span>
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
