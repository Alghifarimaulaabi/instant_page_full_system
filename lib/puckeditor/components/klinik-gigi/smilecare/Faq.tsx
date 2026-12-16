"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { ChevronDown, HelpCircle } from "lucide-react";

type FaqItem = {
  question: string;
  answer: string;
};

export type SmilecareFaqProps = {
  badge: string;
  heading: string;
  subheading: string;
  faqs: FaqItem[];
};

export const faqComponents: Config["components"] = {
  Smilecare_Faq: {
    label: "🦷 FAQ Tanya Jawab Pasien (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      faqs: {
        type: "array",
        label: "Daftar Pertanyaan & Jawaban",
        arrayFields: {
          question: { type: "text", label: "Pertanyaan Pasien" },
          answer: { type: "textarea", label: "Jawaban Dokter Lengkap" },
        },
        getItemSummary: (item: FaqItem) => item.question || "FAQ Item",
        defaultItemProps: {
          question: "Pertanyaan seputar perawatan gigi di SmileCare?",
          answer: "Jawaban penjelasan dokter spesialis yang menenangkan dan informatif.",
        },
      },
    },
    defaultProps: {
      badge: "Pertanyaan Umum",
      heading: "Frequently Asked Questions",
      subheading: "Jawaban lengkap atas pertanyaan yang sering diajukan pasien seputar prosedur, kenyamanan, dan biaya perawatan.",
      faqs: [
        {
          question: "Apakah tindakan scaling (pembersihan karang) dan tambal gigi terasa ngilu/sakit?",
          answer:
            "Di SmileCare, kami menggunakan teknologi EMS Swiss Piezon Airflow yang mengatur getaran ultrasonik secara presisi dengan air hangat, sehingga meminimalisir rasa ngilu secara drastis. Untuk penambalan dalam, dokter kami memberikan anestesi lokal dengan teknik injeksi ultra-gentle.",
        },
        {
          question: "Apakah klinik menerima klaim asuransi kesehatan & reimbursement?",
          answer:
            "Ya, kami bekerja sama dengan berbagai jaringan asuransi kesehatan terkemuka (AdMedika, Halodoc, BCA Life, Prudential, Manulife, dll) baik untuk sistem cashless maupun reimbursement lengkap dengan surat keterangan medis dokter.",
        },
        {
          question: "Bagaimana alur konsultasi pemasangan behel atau Invisalign?",
          answer:
            "Proses dimulai dengan konsultasi bersama Dokter Spesialis Ortodonti (Sp.Ort), dilanjutkan foto rontgen panoramik dan 3D Intraoral Scanning. Anda akan melihat simulasi pergerakan gigi 3D sebelum memutuskan paket perawatan yang diinginkan.",
        },
        {
          question: "Apakah tersedia fasilitas cicilan 0% untuk perawatan estetik (Veneer/Behel)?",
          answer:
            "Tentu. Kami menyediakan fasilitas cicilan 0% tenor hingga 12-24 bulan menggunakan kartu kredit (BCA, Mandiri, BNI, CIMB Niaga, dll) maupun mitra pembiayaan kesehatan terpercaya.",
        },
        {
          question: "Bagaimana jika saya mengalami kondisi sakit gigi darurat?",
          answer:
            "Klinik kami menyediakan slot darurat harian khusus (Emergency Dental Slot). Anda dapat langsung menghubungi Hotline WhatsApp klinik untuk mendapatkan penanganan prioritas pada hari yang sama.",
        },
      ],
    },
    render: ({
      badge = "",
      heading = "",
      subheading = "",
      faqs = [],
      puck,
      id,
    }: Partial<SmilecareFaqProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="faq"
          className="py-14 md:py-20"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-card-bg, #ffffff)",
            borderBottom: "1px solid var(--sc-border, #e2e8f0)",
          }}
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6">
            {/* Header */}
            <div
              className="sc-section-header text-center max-w-2xl mx-auto mb-10 sm:mb-14 space-y-2.5"
              style={{
                textAlign: "center",
                maxWidth: "42rem",
                marginLeft: "auto",
                marginRight: "auto",
                marginBottom: "2.5rem",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <div className="sc-badge" style={{ margin: "0 auto" }}>
                <HelpCircle className="w-3.5 h-3.5" style={{ color: "var(--sc-primary, #00685f)" }} />
                <InlineText id={componentId} propName="badge" value={badge} tag="span" />
              </div>
              <h2
                className="sc-section-title text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight"
                style={{
                  color: "var(--sc-text, #0f172a)",
                  textAlign: "center",
                  width: "100%",
                  margin: 0,
                }}
              >
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
              <p
                className="sc-section-subtitle text-sm sm:text-base leading-relaxed"
                style={{
                  color: "var(--sc-text-variant, #334155)",
                  textAlign: "center",
                  width: "100%",
                  maxWidth: "38rem",
                  marginLeft: "auto",
                  marginRight: "auto",
                  margin: "0 auto",
                }}
              >
                <InlineText
                  id={componentId}
                  propName="subheading"
                  value={subheading}
                  tag="span"
                  multiline
                />
              </p>
            </div>

            {/* Accordion FAQ List */}
            <div className="space-y-3">
              {faqs.map((faq: FaqItem, idx: number) => (
                <details
                  key={idx}
                  className="rounded-xl border p-4 sm:p-5 group transition-all open:shadow-xs"
                  style={{
                    borderColor: "var(--sc-border, #e2e8f0)",
                    backgroundColor: "var(--sc-bg-alt, #f8fafc)",
                  }}
                  open={idx === 0}
                >
                  <summary
                    className="font-bold text-sm sm:text-base cursor-pointer flex justify-between items-center list-none select-none outline-none"
                    style={{ color: "var(--sc-text, #0f172a)" }}
                  >
                    <span className="pr-4 leading-snug">{faq.question}</span>
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center shrink-0 group-open:rotate-180 transition-all duration-300"
                      style={{
                        backgroundColor: "var(--sc-primary-light, #e6f6f4)",
                        color: "var(--sc-primary, #00685f)",
                      }}
                    >
                      <ChevronDown className="w-4 h-4" />
                    </span>
                  </summary>
                  <p
                    className="mt-3 text-xs sm:text-sm leading-relaxed pt-3 border-t"
                    style={{
                      color: "var(--sc-text-variant, #334155)",
                      borderColor: "var(--sc-border, #e2e8f0)",
                    }}
                  >
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      );
    },
  },
};
