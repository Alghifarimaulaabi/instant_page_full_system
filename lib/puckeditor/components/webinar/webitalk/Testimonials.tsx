"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Sparkles, Star, Quote } from "lucide-react";

type TestimonialItem = {
  name: string;
  role: string;
  avatarUrl: string;
  rating: number;
  quote: string;
  outcome: string;
};

export type WebitalkTestimonialsProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  testimonials: TestimonialItem[];
};

export const testimonialsComponents: Config["components"] = {
  Webitalk_Testimonials: {
    label: "🎓 Testimoni & Cerita Sukses Alumni (WebiTalk)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul" },
      testimonials: {
        type: "array",
        label: "Daftar Testimoni",
        arrayFields: {
          name: { type: "text", label: "Nama Peserta" },
          role: { type: "text", label: "Posisi / Perusahaan" },
          avatarUrl: imageField("Foto Peserta"),
          rating: { type: "number", label: "Rating Bintang (1-5)" },
          quote: { type: "textarea", label: "Isi Ulasan / Testimoni" },
          outcome: { type: "text", label: "Hasil Nyata (misal: Naik Gaji 40%)" },
        },
        getItemSummary: (item: TestimonialItem) => item.name || "Testimoni",
        defaultItemProps: {
          name: "Nama Peserta",
          role: "Product Manager • Tech Startup",
          avatarUrl:
            "https://images.unsplash.com/photo-1762968280286-0bfcc4afd0ea?auto=format&fit=crop&w=120&h=120&q=80",
          rating: 5,
          quote: "Materi yang dibawakan sangat daging dan actionable...",
          outcome: "Berhasil promosi posisi dalam 2 bulan",
        },
      },
    },
    defaultProps: {
      eyebrow: "KISAH SUKSES ALUMNI",
      title: "Apa Kata Mereka yang Telah Mengikuti Sesi Kami?",
      subtitle:
        "Ribuan alumni telah membuktikan langsung dampak strategi yang diajarkan dalam karier dan kehidupan profesional mereka.",
      testimonials: [
        {
          name: "Bagas Wicaksono",
          role: "Senior UI/UX Designer • Fintech Unicorn",
          avatarUrl:
            "https://images.unsplash.com/photo-1762968280286-0bfcc4afd0ea?auto=format&fit=crop&w=120&h=120&q=80",
          rating: 5,
          quote:
            "Framework negosiasi gaji dan portfolio audit dari Mas Rangga benar-benar manjur. Dalam 1 bulan setelah webinar, saya berhasil mendapatkan offer baru dengan kenaikan kompensasi 55%!",
          outcome: "Kenaikan Gaji 55% & Pindah Role",
        },
        {
          name: "Clarissa Dewi",
          role: "Product Marketing Lead • Regional SaaS",
          avatarUrl:
            "https://images.unsplash.com/photo-1769839271768-aee5469799ee?auto=format&fit=crop&w=120&h=120&q=80",
          rating: 5,
          quote:
            "Webinar terbaik yang pernah saya ikuti tahun ini. Tidak ada materi basa-basi. Template Notion dan script LinkedIn yang dibagikan langsung mendatangkan 4 pesan recruiter dalam seminggu.",
          outcome: "4 Inbound Recruiter Offer",
        },
        {
          name: "Farhan Ardiansyah",
          role: "Growth Marketer • E-Commerce Group",
          avatarUrl:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&h=120&q=80",
          rating: 5,
          quote:
            "Insight mengenai high-income skills sangat membuka mata saya. Sesi live Q&A-nya interaktif dan pertanyaan saya dijawab tuntas dengan studi kasus spesifik. Highly recommended!",
          outcome: "Promosi Lead Strategist",
        },
      ],
    },
    render: ({
      eyebrow = "KISAH SUKSES ALUMNI",
      title = "Apa Kata Mereka yang Telah Mengikuti Sesi Kami?",
      subtitle = "Ribuan alumni telah membuktikan...",
      testimonials = [],
      puck,
      id,
    }: Partial<WebitalkTestimonialsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section className="wb-section bg-white relative">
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

            {/* Testimonials 3 Columns */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((t: TestimonialItem, idx: number) => (
                <div
                  key={idx}
                  className="p-7 sm:p-8 rounded-3xl bg-slate-50/70 border border-slate-200/80 shadow-xs hover:shadow-xl hover:bg-white hover:border-blue-300 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    {/* Stars + Quote Icon */}
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(t.rating || 5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                        ))}
                      </div>
                      <Quote className="w-6 h-6 text-blue-200" />
                    </div>

                    {/* Outcome Badge */}
                    <div className="inline-block px-3 py-1 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-700 border border-emerald-200/80 mb-4">
                      ✓ {t.outcome}
                    </div>

                    {/* Quote Text */}
                    <p className="text-sm text-slate-700 leading-relaxed font-normal mb-6">
                      “{t.quote}”
                    </p>
                  </div>

                  {/* Profile Row */}
                  <div className="pt-5 border-t border-slate-200/80 flex items-center gap-3.5">
                    <InlineImage
                      id={componentId}
                      propName="avatarUrl"
                      arrayPropName="testimonials"
                      arrayIndex={idx}
                      src={t.avatarUrl}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-blue-500/20 shadow-xs shrink-0"
                      style={{ width: 44, height: 44, borderRadius: "9999px" }}
                    />
                    <div className="flex flex-col min-w-0">
                      <div className="text-sm font-black text-slate-900 leading-tight truncate">
                        {t.name}
                      </div>
                      <div className="text-xs text-slate-500 font-medium leading-tight truncate mt-0.5">
                        {t.role}
                      </div>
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
