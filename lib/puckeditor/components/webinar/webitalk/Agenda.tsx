"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Sparkles, Clock, Calendar, CheckCircle2 } from "lucide-react";

type AgendaItem = {
  time: string;
  sessionType: string;
  title: string;
  description: string;
  speakerName: string;
};

export type WebitalkAgendaProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  dateBadge: string;
  agendaList: AgendaItem[];
};

export const agendaComponents: Config["components"] = {
  Webitalk_Agenda: {
    label: "🎓 Agenda & Rundown Acara (WebiTalk)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul" },
      dateBadge: { type: "text", label: "Badge Tanggal Rundown" },
      agendaList: {
        type: "array",
        label: "Daftar Sesi Rundown",
        arrayFields: {
          time: { type: "text", label: "Waktu (contoh: 19:00 - 19:15 WIB)" },
          sessionType: { type: "text", label: "Tipe Sesi (Opening / Keynote)" },
          title: { type: "text", label: "Judul Sesi" },
          description: { type: "textarea", label: "Detail Sesi" },
          speakerName: { type: "text", label: "Pembawa Sesi / Speaker" },
        },
        getItemSummary: (item: AgendaItem) => `${item.time}: ${item.title}` || "Sesi",
        defaultItemProps: {
          time: "19:00 - 19:30 WIB",
          sessionType: "Keynote Session",
          title: "Judul Sesi Baru",
          description: "Detail pembahasan sesi...",
          speakerName: "Tim WebiTalk",
        },
      },
    },
    defaultProps: {
      eyebrow: "RUNDOWN & JADWAL SESI",
      title: "Alur Kegiatan Terstruktur & Efisien",
      subtitle:
        "Dirancang padat wawasan tanpa membuang waktu Anda. Setiap menit difokuskan pada pembelajaran bernilai tinggi.",
      dateBadge: "Sabtu, 24 Mei 2026 • Live via Zoom",
      agendaList: [
        {
          time: "19:00 - 19:15 WIB",
          sessionType: "Opening & Welcome",
          title: "Pembukaan & Setting Ekspektasi Belajar",
          description:
            "Perkenalan instruktur, pengenalan platform tools, dan panduan mengikuti sesi interaktif dengan maksimal.",
          speakerName: "Host & Moderator",
        },
        {
          time: "19:15 - 20:00 WIB",
          sessionType: "Main Keynote",
          title: "Deep Dive: High-Income Skills & Growth Framework",
          description:
            "Pemaparan inti seputar riset pasar kerja modern, strategi monetisasi skill, dan formula personal branding.",
          speakerName: "Rangga Pratama & Nadia Sarah",
        },
        {
          time: "20:00 - 20:30 WIB",
          sessionType: "Interactive Workshop",
          title: "Live Case Study & Simulasi Negosiasi",
          description:
            "Bedah studi kasus nyata dari peserta terpilih, evaluasi CV/LinkedIn langsung, dan latihan negosiasi gaji.",
          speakerName: "All Instructors",
        },
        {
          time: "20:30 - 20:55 WIB",
          sessionType: "Live Q&A",
          title: "Sesi Tanya Jawab Langsung & Hot-Seat",
          description:
            "Kesempatan emas berkonsultasi langsung dengan para pembicara mengenai kendala spesifik karier Anda.",
          speakerName: "Open Mic & Chat Q&A",
        },
        {
          time: "20:55 - 21:00 WIB",
          sessionType: "Closing & Distribution",
          title: "Distribusi E-Book, Template & Sertifikat",
          description:
            "Penjelasan akses rekaman video selamanya, link download bundle template, dan pembagian sertifikat digital resmi.",
          speakerName: "WebiTalk Team",
        },
      ],
    },
    render: ({
      eyebrow = "RUNDOWN & JADWAL SESI",
      title = "Alur Kegiatan Terstruktur & Efisien",
      subtitle = "Dirancang padat wawasan...",
      dateBadge = "Sabtu, 24 Mei 2026 • Live via Zoom",
      agendaList = [],
      puck,
      id,
    }: Partial<WebitalkAgendaProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section id="agenda" className="wb-section bg-white relative">
          <div className="wb-container">
            {/* Header */}
            <div className="max-w-3xl mx-auto text-center mb-12">
              <div className="wb-badge-light mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-4">
                <InlineText id={componentId} propName="title" value={title} tag="span" />
              </h2>
              <p className="text-base sm:text-lg text-slate-600 leading-relaxed font-normal mb-6">
                <InlineText id={componentId} propName="subtitle" value={subtitle} tag="span" />
              </p>

              {/* Date Chip */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-200/80 text-blue-800 text-xs sm:text-sm font-bold shadow-xs">
                <Calendar className="w-4 h-4 text-blue-600" />
                <InlineText id={componentId} propName="dateBadge" value={dateBadge} tag="span" />
              </div>
            </div>

             {/* Vertical Timeline */}
             <div className="max-w-3xl mx-auto relative">
               {/* Timeline Vertical Line */}
               <div className="absolute left-5 sm:left-6 top-3 bottom-3 w-px bg-slate-200/80" />

               {agendaList.map((item: AgendaItem, idx: number) => (
                 <div
                   key={idx}
                   className="relative flex gap-5 sm:gap-6 pb-8 last:pb-0 group"
                 >
                   {/* Timeline Dot + Time Badge */}
                   <div className="relative z-10 flex flex-col items-center shrink-0 pt-1">
                     <div className="w-3 h-3 rounded-full bg-blue-600 ring-4 ring-white shadow-sm group-hover:scale-125 transition-transform" />
                     <span className="mt-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-black bg-blue-600 text-white shadow-xs whitespace-nowrap">
                       <Clock className="w-3 h-3" />
                       {item.time}
                     </span>
                   </div>

                   {/* Session Content Card */}
                   <div className="flex-1 p-5 sm:p-6 rounded-2xl bg-slate-50/70 border border-slate-200/80 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all">
                     <div className="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5">
                       {item.sessionType}
                     </div>
                     <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug mb-2">
                       {item.title}
                     </h3>
                     <p className="text-sm text-slate-600 leading-relaxed font-normal mb-3">
                       {item.description}
                     </p>
                     <div className="text-xs font-semibold text-blue-700 flex items-center gap-1.5">
                       <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                       <span>Dipandu oleh: {item.speakerName}</span>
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
