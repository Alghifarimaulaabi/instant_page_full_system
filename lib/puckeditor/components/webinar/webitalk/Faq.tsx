"use client";
import React, { useState } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Sparkles, ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

export type WebitalkFaqProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  faqs: FaqItem[];
};

export const faqComponents: Config["components"] = {
  Webitalk_Faq: {
    label: "🎓 Tanya Jawab / FAQ (WebiTalk)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul" },
      faqs: {
        type: "array",
        label: "Daftar Pertanyaan & Jawaban",
        arrayFields: {
          question: { type: "text", label: "Pertanyaan" },
          answer: { type: "textarea", label: "Jawaban" },
        },
        getItemSummary: (item: FaqItem) => item.question || "FAQ",
        defaultItemProps: {
          question: "Pertanyaan umum baru?",
          answer: "Jawaban penjelasan pertanyaan...",
        },
      },
    },
    defaultProps: {
      eyebrow: "FREQUENTLY ASKED QUESTIONS",
      title: "Pertanyaan yang Sering Diajukan Peserta",
      subtitle:
        "Masih memiliki pertanyaan seputar webinar, materi, atau teknis pelaksanaan? Temukan jawabannya di bawah ini.",
      faqs: [
        {
          question: "Webinar ini cocok untuk siapa saja?",
          answer:
            "Webinar ini sangat cocok untuk fresh graduate, profesional muda yang ingin promosi karier, tech talent, content creator, freelancer, hingga siapa saja yang ingin melipatgandakan penghasilan melalui high-income skills teruji.",
        },
        {
          question: "Apakah saya mendapatkan rekaman video jika berhalangan hadir tepat waktu?",
          answer:
            "Ya! Semua peserta terdaftar mendapatkan akses rekaman video Full HD tanpa batas waktu (lifetime access) yang akan diunggah ke dashboard peserta maksimal 1x24 jam setelah sesi live selesai.",
        },
        {
          question: "Apakah peserta akan mendapatkan sertifikat resmi?",
          answer:
            "Tentu. Anda akan menerima E-Certificate resmi terverifikasi lengkap dengan kode QR autentikasi yang dapat Anda cantumkan di LinkedIn, portofolio, dan CV kerja.",
        },
        {
          question: "Bagaimana cara mengakses room webinar saat hari H pelaksanaan?",
          answer:
            "Link room Zoom Webinar beserta panduan akses akan dikirimkan otomatis ke WhatsApp dan email terdaftar 1 hari sebelum acara dan pengingat 1 jam sebelum sesi live dimulai.",
        },
        {
          question: "Apakah materi e-book dan template Notion bisa diunduh permanen?",
          answer:
            "Bisa. Seluruh bundle materi PDF, slide presentasi, dan template tracker Notion dapat diunduh dan digunakan selamanya untuk kebutuhan pengembangan karier pribadi.",
        },
        {
          question: "Apakah saya bisa mengikuti webinar ini hanya dari HP / Smartphone?",
          answer:
            "Bisa. Zoom Webinar dapat diakses melalui laptop, PC, tablet, maupun smartphone Android dan iOS dengan koneksi internet yang stabil.",
        },
      ],
    },
    render: function WebitalkFaqRender({
      eyebrow = "FREQUENTLY ASKED QUESTIONS",
      title = "Pertanyaan yang Sering Diajukan Peserta",
      subtitle = "Masih memiliki pertanyaan...",
      faqs = [],
      puck,
      id,
    }: Partial<WebitalkFaqProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const [openIdx, setOpenIdx] = useState<number | null>(0);

      const toggleFaq = (idx: number) => {
        setOpenIdx(openIdx === idx ? null : idx);
      };

      return (
        <section id="faq" className="wb-section bg-white relative">
          <div className="wb-container">
            {/* Header */}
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

            {/* Accordion List */}
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((faq: FaqItem, idx: number) => {
                const isOpen = openIdx === idx;
                return (
                  <div
                    key={idx}
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? "border-blue-500 bg-blue-50/30 shadow-md"
                        : "border-slate-200/80 bg-white hover:border-slate-300"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full p-6 text-left flex items-center justify-between gap-4 font-bold text-slate-900 cursor-pointer select-none"
                    >
                      <span className="text-base sm:text-lg leading-snug">{faq.question}</span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? "bg-blue-600 text-white rotate-180" : "bg-slate-100 text-slate-600"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-6 pb-6 pt-1 text-sm text-slate-600 leading-relaxed border-t border-blue-100/60 font-normal">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      );
    },
  },
};
