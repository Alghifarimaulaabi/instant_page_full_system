"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Star, CheckCircle2, MessageSquareQuote } from "lucide-react";

type TestimonialItem = {
  quote: string;
  name: string;
  treatment: string;
  rating: number;
  avatarUrl: string;
};

export type SmilecareTestimonialsProps = {
  badge: string;
  heading: string;
  subheading: string;
  testimonials: TestimonialItem[];
};

export const testimonialsComponents: Config["components"] = {
  Smilecare_Testimonials: {
    label: "🦷 Ulasan Pasien Terverifikasi (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      testimonials: {
        type: "array",
        label: "Daftar Review Pasien",
        arrayFields: {
          name: { type: "text", label: "Nama Pasien" },
          treatment: { type: "text", label: "Jenis Perawatan (contoh: Pasien Invisalign • 10 Bulan)" },
          quote: { type: "textarea", label: "Ulasan / Pengalaman Nyata Pasien" },
          avatarUrl: imageField("Foto Profil Pasien"),
          rating: { type: "number", label: "Bintang Rating (1-5)", min: 1, max: 5 },
        },
        getItemSummary: (item: TestimonialItem) => `${item.name} (${item.treatment || "Pasien"})`,
        defaultItemProps: {
          name: "Nama Pasien",
          treatment: "Pasien Perawatan Gigi",
          quote: "Pelayanan sangat ramah, dokternya komunikatif dan tempatnya sangat bersih serta nyaman.",
          avatarUrl: "https://placehold.co/100x100/00685f/ffffff?text=Pasien",
          rating: 5,
        },
      },
    },
    defaultProps: {
      badge: "Pengalaman Nyata Pasien",
      heading: "Cerita Senyum Pasien SmileCare",
      subheading: "Lebih dari 12.000 pasien telah mempercayakan kesehatan dan estetika gigi mereka kepada tim dokter spesialis kami.",
      testimonials: [
        {
          name: "Nadia Saraswati",
          treatment: "Invisalign Treatment • 10 Bulan",
          quote:
            "Awalnya ragu pasang behel karena tuntutan pekerjaan sering presentasi ke klien. Akhirnya konsultasi ke drg. Amanda Sp.Ort dan dibuatkan simulasi 3D. Sekarang gigi rapi dalam 10 bulan tanpa sakit atau sariawan sama sekali!",
          avatarUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAdXNP2Af_161xEGplThSNoIsOHmTf6-pw8EDnt3kun210darSkQn7iHE151RpyLc8xaFh9pTzvr-apukIeNl4KDzOPH_9yfBsCmTmGFjrTTKoquQKWMM9kXgIHEzv_qGze6xxVt5ENUUWg-P_8C3mmFIHDYWgudL4G0HldQtpUx90n5H4FdcjPeznIVRUA4LRGYlsawSJqvJo6QCx5c30o3W-_isYIdMovDqJnomGXqH0YgcaPWaM3",
          rating: 5,
        },
        {
          name: "Rian Pratama",
          treatment: "Scaling AirFlow & Laser Whitening",
          quote:
            "Pertama kali ngerasain scaling yang bener-bener gak ngilu karena pakai Swiss AirFlow. Lanjut bleaching 1 jam, gigi langsung cerah natural tanpa hipersensitif. Ruangannya privat, wangi aromaterapi, dokternya telaten banget!",
          avatarUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBfZOioQdtt-tkoBApzLgPqET1ydWxch1v8hUEytqeAujJ5kcInxFhR_wlKromEZm6JVWbgqgTTo42HBfUeLc6KLd_hpDZEbmkmwStPKtquLsYq3BaqTEr6hiZzwJbLwY66uLm7vHLPQ1iiQibkZKlENkLbc6lNwh34nH-2pvCnctYoffBfuspGu4wBQaF0mGHjNqVsricS9M9Erou23ABfmF-LgtEQELFesSXVYd7hdUYscUUNLVvk",
          rating: 5,
        },
        {
          name: "Citra Kirana & Mama",
          treatment: "Perawatan Saluran Akar (Sp.KG)",
          quote:
            "drg. Budi Sp.KG telaten banget nyelamatin gigi geraham saya yang bolong parah dan sempat infeksi. Dari anestesi awal sampai penambalan estetik gak kerasa sakit sama sekali. Rincian biayanya juga dijelasin transparan di awal.",
          avatarUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBDlltY6SLP5Arm3DfdelK8FV3YSGMOIXN9NK9D1boGEH9S8ImRMKQxUgD_-PhcG2B97gj6U5VCYH0ywftgI8K4-l-F0omzwqoRWS6IS8fxL2nksaF1Hn5yi9DB9ilPkkPC4PkR3Je7ZCckva2REYL7-GFWY8-wJRjgZJq2PuBRQ5Q6nS-ZJvBRwPFEsRf4F2aHnz1YagkznVhCxPPtRZCMbPGlZAr8TylS8_Eooh0Cxr1OE4eIeTHN",
          rating: 5,
        },
      ],
    },
    render: ({
      badge = "",
      heading = "",
      subheading = "",
      testimonials = [],
      puck,
      id,
    }: Partial<SmilecareTestimonialsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="testimonials"
          className="py-14 md:py-20"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-bg, #f8fafc)",
            borderBottom: "1px solid var(--sc-border, #e2e8f0)",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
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
                <MessageSquareQuote className="w-3.5 h-3.5" style={{ color: "var(--sc-primary, #00685f)" }} />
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

            {/* Testimonials Grid */}
            <div className="sc-testi-grid">
              {testimonials.map((item: TestimonialItem, idx: number) => (
                <div
                  key={idx}
                  className="sc-testi-card flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    {/* Star Rating & Verified Pill */}
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1 text-amber-500">
                        {[...Array(item.rating || 5)].map((_, sIdx) => (
                          <Star key={sIdx} className="w-4 h-4 fill-amber-400 text-amber-400" />
                        ))}
                      </div>
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                        <span>Terverifikasi</span>
                      </span>
                    </div>

                    {/* Patient Quote */}
                    <p
                      className="text-xs sm:text-sm leading-relaxed italic"
                      style={{ color: "var(--sc-text-variant, #334155)", margin: 0 }}
                    >
                      &quot;{item.quote}&quot;
                    </p>
                  </div>

                  {/* Patient Info Footer */}
                  <div
                    className="flex items-center gap-3 pt-3.5 mt-4 border-t"
                    style={{ borderColor: "var(--sc-border, #e2e8f0)" }}
                  >
                    <InlineImage
                      id={componentId}
                      propName="avatarUrl"
                      arrayPropName="testimonials"
                      arrayIndex={idx}
                      src={item.avatarUrl}
                      alt={item.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0"
                      style={{ width: 40, height: 40, borderRadius: "9999px", border: "2px solid var(--sc-border, #e2e8f0)" }}
                    />
                    <div className="min-w-0">
                      <h4
                        className="text-xs sm:text-sm font-bold truncate"
                        style={{ color: "var(--sc-text, #0f172a)", margin: 0 }}
                      >
                        {item.name}
                      </h4>
                      <p
                        className="text-[11px] font-medium truncate"
                        style={{ color: "var(--sc-text-muted, #64748b)", margin: 0 }}
                      >
                        {item.treatment}
                      </p>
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
