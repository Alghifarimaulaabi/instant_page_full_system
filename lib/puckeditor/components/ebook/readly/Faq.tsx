"use client";
import React, { useState } from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

export type ReadlyFaqProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  faqs: FaqItem[];
};

export const faqComponents: Config["components"] = {
  Readly_Faq: {
    label: "📖 FAQ Tanya Jawab (Readly)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul Penjelasan" },
      faqs: {
        type: "array",
        label: "Daftar Pertanyaan & Jawaban",
        arrayFields: {
          question: { type: "text", label: "Pertanyaan" },
          answer: { type: "textarea", label: "Jawaban Lengkap" },
        },
        getItemSummary: (item: FaqItem) => item.question || "Pertanyaan",
      },
    },
    defaultProps: {
      eyebrow: "PERTANYAAN UMUM",
      title: "Kerap Ditanyakan Seputar Ebook Ini",
      subtitle: "Jawaban ringkas untuk membantu Anda memahami format dan mekanisme pembelian materi.",
      faqs: [
        {
          question: "Bagaimana cara mengakses materi setelah pembayaran selesai?",
          answer:
            "Akses download instan beserta link duplikasi template Notion akan otomatis dikirimkan ke alamat email yang Anda masukkan dalam waktu kurang dari 2 menit setelah verifikasi pembayaran berhasil.",
        },
        {
          question: "Format file apa saja yang akan saya terima?",
          answer:
            "Anda mendapatkan 2 format utama: PDF beresolusi tinggi (ideal untuk laptop, iPad, dan tablet) serta file format ePub (ideal untuk aplikasi pembaca buku di smartphone seperti Apple Books, Google Play Books, atau Kindle).",
        },
        {
          question: "Apakah materi ini cocok untuk pemula yang belum pernah belajar manajemen waktu?",
          answer:
            "Sangat cocok. Ebook ini ditulis dengan bahasa yang lugas, terstruktur, dan menghindari jargon ilmiah yang rumit. Anda akan dipandu langkah demi langkah mulai dari membenahi kebiasaan mikro hingga membangun ritme kerja yang stabil.",
        },
        {
          question: "Apakah template Notion-nya bisa digunakan di akun Notion gratis?",
          answer:
            "Ya, 100% kompatibel dengan akun Notion gratis (Free Plan). Anda cukup mengklik tombol 'Duplicate' di pojok kanan atas template, dan template tersebut langsung tersimpan di ruang kerja Notion pribadi Anda.",
        },
        {
          question: "Bagaimana mekanisme klaim garansi 30 hari uang kembali?",
          answer:
            "Jika dalam 30 hari Anda merasa panduan ini sama sekali tidak bermanfaat, cukup balas email bukti pembelian atau hubungi customer support kami via WhatsApp. Tim kami akan mengembalikan dana Anda penuh 100% tanpa syarat rumit.",
        },
      ],
    },
    render: function ReadlyFaqRender({
      eyebrow = "PERTANYAAN UMUM",
      title = "Kerap Ditanyakan Seputar Ebook Ini",
      subtitle = "Jawaban ringkas untuk membantu Anda.",
      faqs = [],
      puck,
      id,
    }: Partial<ReadlyFaqProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) {
      const componentId = id || puck?.id;
      const [openIndex, setOpenIndex] = useState<number | null>(0);

      const toggleFaq = (idx: number) => {
        setOpenIndex(openIndex === idx ? null : idx);
      };

      return (
        <section id="faq" className="rd-section bg-slate-50/50">
          <div className="rd-container">
            {/* Header */}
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

            {/* Accordion List */}
            <div className="max-w-3xl mx-auto space-y-4">
              {faqs.map((item: FaqItem, idx: number) => {
                const isOpen = openIndex === idx;

                return (
                  <div
                    key={idx}
                    className="rounded-2xl bg-white border border-slate-200/80 overflow-hidden shadow-2xs transition-all"
                  >
                    <button
                      type="button"
                      onClick={() => toggleFaq(idx)}
                      className="w-full flex items-center justify-between gap-4 p-5 sm:p-6 text-left cursor-pointer hover:bg-slate-50/70 transition-colors"
                    >
                      <span className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        {item.question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 bg-indigo-50 text-indigo-600" : "text-slate-500"
                        }`}
                      >
                        <ChevronDown className="w-4 h-4 stroke-[2.5]" />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-6 sm:px-6 text-sm sm:text-base text-slate-600 leading-relaxed pt-1 border-t border-slate-100">
                        {item.answer}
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
