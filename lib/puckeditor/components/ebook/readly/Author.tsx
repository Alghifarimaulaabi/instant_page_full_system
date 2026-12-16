"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Award } from "lucide-react";

export type ReadlyAuthorProps = {
  eyebrow: string;
  authorName: string;
  authorRole: string;
  bioParagraph1: string;
  bioParagraph2: string;
  metric1Number: string;
  metric1Label: string;
  metric2Number: string;
  metric2Label: string;
  metric3Number: string;
  metric3Label: string;
  quoteText: string;
  imageUrl?: string;
  imageAlt?: string;
};

export const authorComponents: Config["components"] = {
  Readly_Author: {
    label: "📖 Profil Penulis (Readly)",
    fields: {
      eyebrow: { type: "text", label: "Tagline Penulis" },
      authorName: { type: "text", label: "Nama Penulis" },
      authorRole: { type: "text", label: "Gelar / Profesi Penulis" },
      bioParagraph1: { type: "textarea", label: "Biografi Paragraf 1" },
      bioParagraph2: { type: "textarea", label: "Biografi Paragraf 2" },
      metric1Number: { type: "text", label: "Metrik 1 Angka" },
      metric1Label: { type: "text", label: "Metrik 1 Label" },
      metric2Number: { type: "text", label: "Metrik 2 Angka" },
      metric2Label: { type: "text", label: "Metrik 2 Label" },
      metric3Number: { type: "text", label: "Metrik 3 Angka" },
      metric3Label: { type: "text", label: "Metrik 3 Label" },
      quoteText: { type: "textarea", label: "Kutipan / Signature Quote" },
      imageUrl: imageField("Foto Profil Penulis"),
      imageAlt: { type: "text", label: "Alt Teks Foto Penulis" },
    },
    defaultProps: {
      eyebrow: "MENGENAL PENULIS",
      authorName: "Raditya Pratama",
      authorRole: "Praktisi Produktivitas & Konsultan Alur Kerja",
      bioParagraph1:
        "Selama lebih dari satu dekade, Raditya telah mendampingi lebih dari 50.000 profesional, founder startup, dan kreator konten merancang sistem kerja yang berkelanjutan tanpa mengorbankan kesehatan mental.",
      bioParagraph2:
        "Melalui ebook ini, ia merangkum seluruh pengalaman lapangan dan studi kognitif ke dalam formula sederhana yang langsung dapat diterapkan oleh siapa saja yang ingin keluar dari jerat kesibukan tanpa arah.",
      metric1Number: "12+",
      metric1Label: "Tahun Pengalaman Riset",
      metric2Number: "50.000+",
      metric2Label: "Alumni & Pembaca Aktif",
      metric3Number: "4.9/5",
      metric3Label: "Rata-rata Rating Kepuasan",
      quoteText:
        "Produktivitas sejati bukanlah tentang melakukan sebanyak mungkin hal dalam sehari, melainkan tentang memastikan hal yang paling bernilai tuntas dengan kualitas terbaik.",
      imageUrl:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      imageAlt: "Raditya Pratama - Penulis Ebook",
    },
    render: ({
      eyebrow = "MENGENAL PENULIS",
      authorName = "Raditya Pratama",
      authorRole = "Praktisi Produktivitas & Konsultan Alur Kerja",
      bioParagraph1 = "Selama lebih dari satu dekade, Raditya telah mendampingi lebih dari 50.000 profesional.",
      bioParagraph2 = "Melalui ebook ini, ia merangkum seluruh pengalaman lapangan ke dalam formula sederhana.",
      metric1Number = "12+",
      metric1Label = "Tahun Riset",
      metric2Number = "50.000+",
      metric2Label = "Alumni Aktif",
      metric3Number = "4.9/5",
      metric3Label = "Rating Ulasan",
      quoteText = "Produktivitas sejati bukanlah tentang melakukan sebanyak mungkin hal.",
      imageUrl = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
      imageAlt = "Penulis Ebook",
      puck,
      id,
    }: Partial<ReadlyAuthorProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section id="author" className="rd-section bg-white border-b border-slate-100">
          <div className="rd-container">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
              {/* Author Photo Column */}
              <div className="lg:col-span-5 flex justify-center">
                <div className="relative w-full max-w-[340px] aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-100">
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    src={imageUrl}
                    alt={imageAlt || authorName}
                    className="w-full h-full object-cover object-top"
                  />

                  {/* Subtle Corner Badge */}
                  <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-3 rounded-2xl border border-slate-100 shadow-md">
                    <div className="flex items-center gap-2 text-indigo-600 font-bold text-xs">
                      <Award className="w-4 h-4" />
                      <span>Bestselling Digital Author</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Author Bio Details */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <span className="text-xs font-extrabold tracking-widest text-indigo-600 uppercase mb-2 block">
                    <InlineText id={componentId} propName="eyebrow" value={eyebrow} tag="span" />
                  </span>
                  <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2">
                    <InlineText id={componentId} propName="authorName" value={authorName} tag="span" />
                  </h2>
                  <p className="text-sm font-semibold text-slate-500">
                    <InlineText id={componentId} propName="authorRole" value={authorRole} tag="span" />
                  </p>
                </div>

                <div className="space-y-4 text-base text-slate-600 leading-relaxed font-normal">
                  <p>
                    <InlineText id={componentId} propName="bioParagraph1" value={bioParagraph1} tag="span" />
                  </p>
                  <p>
                    <InlineText id={componentId} propName="bioParagraph2" value={bioParagraph2} tag="span" />
                  </p>
                </div>

                {/* Personal Quote Card */}
                <div className="p-5 rounded-2xl bg-indigo-50/70 border-l-4 border-indigo-600 relative">
                  <p className="text-sm italic text-indigo-950 font-medium leading-relaxed">
                    “<InlineText id={componentId} propName="quoteText" value={quoteText} tag="span" />”
                  </p>
                </div>

                {/* Credentials Row */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                  <div>
                    <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      <InlineText id={componentId} propName="metric1Number" value={metric1Number} tag="span" />
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                      <InlineText id={componentId} propName="metric1Label" value={metric1Label} tag="span" />
                    </div>
                  </div>

                  <div>
                    <div className="text-xl sm:text-2xl font-black text-indigo-600 tracking-tight">
                      <InlineText id={componentId} propName="metric2Number" value={metric2Number} tag="span" />
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                      <InlineText id={componentId} propName="metric2Label" value={metric2Label} tag="span" />
                    </div>
                  </div>

                  <div>
                    <div className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                      <InlineText id={componentId} propName="metric3Number" value={metric3Number} tag="span" />
                    </div>
                    <div className="text-[11px] sm:text-xs text-slate-500 font-medium mt-0.5">
                      <InlineText id={componentId} propName="metric3Label" value={metric3Label} tag="span" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
