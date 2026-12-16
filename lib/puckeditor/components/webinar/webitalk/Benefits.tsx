"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import {
  Video,
  FileText,
  Award,
  MessageSquare,
  Layers,
  HelpCircle,
  Sparkles,
  Check,
} from "lucide-react";

type BenefitItem = {
  iconType: string;
  title: string;
  description: string;
  badge: string;
};

export type WebitalkBenefitsProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  benefits: BenefitItem[];
};

export const benefitsComponents: Config["components"] = {
  Webitalk_Benefits: {
    label: "🎓 Fasilitas & Benefit Kelas (WebiTalk)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul" },
      benefits: {
        type: "array",
        label: "Daftar Benefit",
        arrayFields: {
          iconType: {
            type: "select",
            label: "Ikon",
            options: [
              { label: "Video Recording", value: "video" },
              { label: "E-Book / PDF", value: "ebook" },
              { label: "Sertifikat", value: "certificate" },
              { label: "Komunitas", value: "community" },
              { label: "Template / Notion", value: "template" },
              { label: "Q&A / Mentor", value: "qa" },
            ],
          },
          title: { type: "text", label: "Judul Benefit" },
          description: { type: "textarea", label: "Deskripsi Benefit" },
          badge: { type: "text", label: "Badge Nilai (Lifetime / Free)" },
        },
        getItemSummary: (item: BenefitItem) => item.title || "Benefit",
        defaultItemProps: {
          iconType: "video",
          title: "Benefit Baru",
          description: "Deskripsi fasilitas yang didapatkan...",
          badge: "Included",
        },
      },
    },
    defaultProps: {
      eyebrow: "FASILITAS & VALUE MAKSIMAL",
      title: "Semua yang Anda Dapatkan dalam Satu Paket Lengkap",
      subtitle:
        "Bukan hanya hadir saat webinar live, Anda juga mendapatkan materi pendukung permanen yang dapat dipelajari kembali kapan saja.",
      benefits: [
        {
          iconType: "video",
          title: "Rekaman Video Full HD (Lifetime Access)",
          description:
            "Akses tanpa batas waktu ke seluruh video rekaman webinar resolusi tinggi. Putar ulang kapan saja sesuai kenyamanan ritme belajar Anda.",
          badge: "Senilai Rp 300.000",
        },
        {
          iconType: "ebook",
          title: "E-Book Panduan Eksklusif & Slide PDF",
          description:
            "Dokumentasi lengkap materi pembelajaran, bagan visual, dan ringkasan eksekutif siap baca berformat PDF ramah mobile.",
          badge: "Senilai Rp 150.000",
        },
        {
          iconType: "certificate",
          title: "Sertifikat Digital Resmi & Terverifikasi",
          description:
            "Sertifikat kelulusan berlisensi resmi lengkap dengan nomor verifikasi digital, siap dipajang di LinkedIn dan CV profesional.",
          badge: "Official Verified",
        },
        {
          iconType: "community",
          title: "Akses Komunitas Alumni VIP",
          description:
            "Bergabung ke grup komunitas diskusi eksklusif bersama ribuan alumni profesional untuk networking, sharing lowongan, dan kolaborasi.",
          badge: "Networking Seumur Hidup",
        },
        {
          iconType: "template",
          title: "10+ Ready-to-Use Notion & Sheet Templates",
          description:
            "Koleksi framework aksi nyata: Action Plan Tracker, Script Negosiasi Gaji, Resume Template, dan Personal Branding Matrix.",
          badge: "Senilai Rp 250.000",
        },
        {
          iconType: "qa",
          title: "Prioritas Sesi Live Q&A & Konsultasi",
          description:
            "Peluang mendapatkan sesi hot-seat consultation langsung dengan instruktur saat live webinar untuk membedah problem karier pribadi.",
          badge: "Direct Access",
        },
      ],
    },
    render: ({
      eyebrow = "FASILITAS & VALUE MAKSIMAL",
      title = "Semua yang Anda Dapatkan dalam Satu Paket Lengkap",
      subtitle = "Bukan hanya hadir saat webinar...",
      benefits = [],
      puck,
      id,
    }: Partial<WebitalkBenefitsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      const renderIcon = (type: string) => {
        switch (type) {
          case "video":
            return <Video className="w-6 h-6 stroke-[2.2]" />;
          case "ebook":
            return <FileText className="w-6 h-6 stroke-[2.2]" />;
          case "certificate":
            return <Award className="w-6 h-6 stroke-[2.2]" />;
          case "community":
            return <MessageSquare className="w-6 h-6 stroke-[2.2]" />;
          case "template":
            return <Layers className="w-6 h-6 stroke-[2.2]" />;
          case "qa":
          default:
            return <HelpCircle className="w-6 h-6 stroke-[2.2]" />;
        }
      };

      return (
        <section id="benefits" className="wb-section bg-slate-50/50 relative">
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

             {/* Benefits Grid (2 Columns for more breathing room) */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
              {benefits.map((b: BenefitItem, idx: number) => (
                <div
                  key={idx}
                  className="p-7 rounded-3xl bg-white border border-slate-200/80 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Row: Icon + Value Badge */}
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-xs">
                        {renderIcon(b.iconType)}
                      </div>
                      <span className="px-3 py-1 rounded-full text-[11px] font-extrabold bg-blue-100/70 text-blue-700">
                        {b.badge}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-slate-900 leading-snug mb-3">
                      {b.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed font-normal">
                      {b.description}
                    </p>
                  </div>

                  <div className="pt-5 border-t border-slate-100 flex items-center gap-2 text-xs font-bold text-emerald-600 mt-4">
                    <Check className="w-4 h-4 stroke-[3]" />
                    <span>Sudah Termasuk dalam Tiket</span>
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
