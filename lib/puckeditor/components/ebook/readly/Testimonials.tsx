"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Star, CheckCircle2 } from "lucide-react";

type TestimonialItem = {
  name: string;
  role: string;
  avatarUrl: string;
  quote: string;
  tag: string;
};

export type ReadlyTestimonialsProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  testimonials: TestimonialItem[];
};

export const testimonialsComponents: Config["components"] = {
  Readly_Testimonials: {
    label: "📖 Ulasan Pembaca (Readly)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul Penjelasan" },
      testimonials: {
        type: "array",
        label: "Daftar Testimoni (Maksimal 3)",
        arrayFields: {
          name: { type: "text", label: "Nama Pembaca" },
          role: { type: "text", label: "Pekerjaan / Jabatan" },
          avatarUrl: imageField("Foto Profil Pembaca"),
          quote: { type: "textarea", label: "Isi Ulasan / Testimoni" },
          tag: { type: "text", label: "Tag Pembaca Terverifikasi" },
        },
        getItemSummary: (item: TestimonialItem) => item.name || "Testimoni",
      },
    },
    defaultProps: {
      eyebrow: "KISAH SUKSES PEMBACA",
      title: "Apa Kata Mereka yang Telah Mempraktikkannya?",
      subtitle:
        "Testimoni nyata dari para founder, manajer, dan profesional yang bertransformasi menjadi lebih produktif.",
      testimonials: [
        {
          name: "Sarah Amanda",
          role: "Product Lead di SaaS Tech",
          avatarUrl:
            "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&h=200&q=80",
          quote:
            "Ebook ini mengubah cara saya menyusun prioritas harian secara fundamental. Dulu saya selalu pulang kantor dengan rasa bersalah karena to-do list tidak pernah selesai. Sekarang prioritas utama saya beres sebelum jam makan siang.",
          tag: "Pembaca Terverifikasi",
        },
        {
          name: "Dimas Wicaksono",
          role: "Senior UI/UX Designer & Freelancer",
          avatarUrl:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
          quote:
            "Sangat to-the-point dan tidak ada kata-kata basa-basi. Nilai dari 5 Template Notion-nya saja sudah melampaui harga yang dibayarkan. Wajib dibaca oleh siapa saja yang sering kewalahan dengan banyak proyek sekaligus.",
          tag: "Pembaca Terverifikasi",
        },
        {
          name: "Nadya Putri",
          role: "Content Creator & Entrepreneur",
          avatarUrl:
            "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&h=200&q=80",
          quote:
            "Bab tentang proteksi energi dan ritme kerja 90 menit benar-benar membuka mata saya. Saya bisa memproduksi 2x lipat konten tanpa merasa burnout atau cemas di akhir pekan. Sungguh investasi terbaik tahun ini.",
          tag: "Pembaca Terverifikasi",
        },
      ],
    },
    render: ({
      eyebrow = "KISAH SUKSES PEMBACA",
      title = "Apa Kata Mereka yang Telah Mempraktikkannya?",
      subtitle = "Testimoni nyata dari para profesional yang bertransformasi.",
      testimonials = [],
      puck,
      id,
    }: Partial<ReadlyTestimonialsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section id="testimonials" className="rd-section bg-slate-50/40">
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

            {/* Exactly 3 Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
              {testimonials.slice(0, 3).map((item: TestimonialItem, idx: number) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-white p-8 border border-slate-200/80 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    {/* Stars + Badge */}
                    <div className="flex items-center justify-between gap-2 mb-6">
                      <div className="flex items-center gap-1 text-amber-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-amber-400 stroke-amber-400" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        {item.tag}
                      </span>
                    </div>

                    {/* Quote text */}
                    <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed font-normal italic mb-8">
                      “{item.quote}”
                    </p>
                  </div>

                  {/* Reader author info */}
                  <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                    <InlineImage
                      id={componentId}
                      propName="avatarUrl"
                      arrayPropName="testimonials"
                      arrayIndex={idx}
                      src={item.avatarUrl}
                      alt={item.name}
                      className="w-11 h-11 rounded-full object-cover ring-2 ring-slate-100 shrink-0"
                      style={{ width: 44, height: 44, borderRadius: "9999px" }}
                    />
                    <div className="flex flex-col">
                      <span className="text-sm font-bold text-slate-900 leading-snug">
                        {item.name}
                      </span>
                      <span className="text-xs text-slate-500 leading-tight mt-0.5">
                        {item.role}
                      </span>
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
