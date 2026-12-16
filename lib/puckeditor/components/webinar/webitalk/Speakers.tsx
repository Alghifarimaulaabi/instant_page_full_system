"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Sparkles, Award, Briefcase, ExternalLink } from "lucide-react";

type SpeakerItem = {
  name: string;
  role: string;
  company: string;
  credentials: string;
  topicTitle: string;
  imageUrl: string;
};

export type WebitalkSpeakersProps = {
  eyebrow: string;
  title: string;
  subtitle: string;
  speakers: SpeakerItem[];
};

export const speakersComponents: Config["components"] = {
  Webitalk_Speakers: {
    label: "🎓 Profil Pembicara & Instruktur (WebiTalk)",
    fields: {
      eyebrow: { type: "text", label: "Eyebrow Kecil" },
      title: { type: "text", label: "Judul Utama" },
      subtitle: { type: "textarea", label: "Subjudul" },
      speakers: {
        type: "array",
        label: "Daftar Pembicara",
        arrayFields: {
          name: { type: "text", label: "Nama Pembicara" },
          role: { type: "text", label: "Jabatan / Role" },
          company: { type: "text", label: "Perusahaan / Instansi" },
          credentials: { type: "textarea", label: "Kredensial Singkat" },
          topicTitle: { type: "text", label: "Topik yang Dibawakan" },
          imageUrl: imageField("Foto Pembicara"),
        },
        getItemSummary: (item: SpeakerItem) => item.name || "Pembicara",
        defaultItemProps: {
          name: "Nama Lengkap, M.Sc.",
          role: "Senior Lead Specialist",
          company: "Global Tech Corp",
          credentials: "10+ tahun pengalaman memimpin transformasi digital dan talenta muda.",
          topicTitle: "Topik Sesi Pembicara",
          imageUrl:
            "https://images.unsplash.com/photo-1762968274962-20c12e6e8ecd?auto=format&fit=crop&w=600&q=80",
        },
      },
    },
    defaultProps: {
      eyebrow: "PEMBICARA & PRAKTISI UTAMA",
      title: "Belajar Langsung dari Para Ahli Teruji di Bidangnya",
      subtitle:
        "Bukan sekadar akademisi teoritis, melainkan para praktisi yang berkecimpung langsung di industri teknologi dan korporasi terkemuka.",
      speakers: [
        {
          name: "Rangga Pratama",
          role: "Head of Product Strategy",
          company: "Ex-Tech Unicorn",
          credentials:
            "12+ tahun pengalaman membangun produk berskala 10M+ pengguna dan membimbing ratusan talenta bertransisi ke karier high-income.",
          topicTitle: "Materi: High-Income Skills & Growth Framework",
          imageUrl:
            "https://images.unsplash.com/photo-1762968274962-20c12e6e8ecd?auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "Nadia Sarah, MBA",
          role: "Career Coach & Talent Partner",
          company: "TalentForge Global",
          credentials:
            "Telah membantu lebih dari 1.500 profesional muda menembus interview perusahaan multinasional dan melipatgandakan gaji.",
          topicTitle: "Materi: Personal Branding & Gaji Negosiasi",
          imageUrl:
            "https://images.unsplash.com/photo-1769839271768-aee5469799ee?auto=format&fit=crop&w=600&q=80",
        },
        {
          name: "Dimas Wicaksono",
          role: "VP of Strategic Growth",
          company: "Nexus Ventures",
          credentials:
            "Praktisi venture capital dan konsultan strategi bisnis untuk perusahaan rintisan di Asia Tenggara.",
          topicTitle: "Materi: High-Value Networking & Action Plan",
          imageUrl:
            "https://images.unsplash.com/photo-1762968280286-0bfcc4afd0ea?auto=format&fit=crop&w=600&q=80",
        },
      ],
    },
    render: ({
      eyebrow = "PEMBICARA & PRAKTISI UTAMA",
      title = "Belajar Langsung dari Para Ahli Teruji di Bidangnya",
      subtitle = "Bukan sekadar akademisi teoritis...",
      speakers = [],
      puck,
      id,
    }: Partial<WebitalkSpeakersProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section id="speakers" className="wb-section bg-slate-50/60 relative">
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

            {/* Speakers Grid (3 Cards on Desktop) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {speakers.map((speaker: SpeakerItem, idx: number) => (
                <div
                  key={idx}
                  className="rounded-3xl bg-white border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group"
                >
                  {/* Photo Container */}
                  <div className="relative aspect-[4/4.5] overflow-hidden bg-slate-900">
                    <InlineImage
                      id={componentId}
                      propName="imageUrl"
                      arrayPropName="speakers"
                      arrayIndex={idx}
                      src={speaker.imageUrl}
                      alt={speaker.name}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      style={{ width: "100%", height: "100%" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07132C]/80 via-transparent to-transparent pointer-events-none" />

                    {/* Topic Pill on photo */}
                    <div className="absolute bottom-3 left-3 right-3 pointer-events-none">
                      <span className="inline-block px-3 py-1 rounded-xl text-[11px] font-bold bg-white/95 text-blue-900 backdrop-blur-md shadow-md">
                        {speaker.topicTitle}
                      </span>
                    </div>
                  </div>

                  {/* Body Info */}
                  <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-xl font-black text-slate-900 leading-tight">
                        {speaker.name}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs font-bold text-blue-600 mt-1">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>
                          {speaker.role} • {speaker.company}
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal mt-3">
                        {speaker.credentials}
                      </p>
                    </div>

                    {/* Verified Badge */}
                    <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500">
                      <span className="flex items-center gap-1 text-emerald-600">
                        <Award className="w-3.5 h-3.5" /> Terverifikasi
                      </span>
                       <span className="text-blue-600 flex items-center gap-1 hover:underline cursor-pointer">
                         <ExternalLink className="w-3.5 h-3.5" /> Profil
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
