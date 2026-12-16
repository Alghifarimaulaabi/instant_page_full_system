"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import {
  Star,
  ShoppingBag,
  Play,
  BookOpen,
  Download,
  ShieldCheck,
  FileText,
} from "lucide-react";

export type ReadlyHeroProps = {
  badgeText: string;
  headlinePart1: string;
  headlinePart2: string;
  headlineHighlight: string;
  description: string;
  benefit1Title: string;
  benefit1Desc: string;
  benefit2Title: string;
  benefit2Desc: string;
  benefit3Title: string;
  benefit3Desc: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  socialProofRating: string;
  socialProofText: string;
  bookBadge: string;
  bookTitleSmall: string;
  bookTitleLarge: string;
  bookSubtitle: string;
  bookAuthor: string;
  floatingCardTitle: string;
  floatingCardSubtitle: string;
  coverImageUrl?: string;
  layoutAlignment?: "left" | "center" | "right";
};

export const heroComponents: Config["components"] = {
  Readly_Hero: {
    label: "📖 Hero Ebook & Mockup 3D (Readly)",
    fields: {
      layoutAlignment: {
        type: "select",
        label: "🖼️ Tata Letak Konten",
        options: [
          { label: "Konten di Kiri, Mockup di Kanan (Standar)", value: "right" },
          { label: "Konten di Tengah (Simetris)", value: "center" },
          { label: "Mockup di Kiri, Konten di Kanan", value: "left" },
        ],
      },
      badgeText: { type: "text", label: "Teks Pill Badge" },
      headlinePart1: { type: "text", label: "Judul Baris 1" },
      headlinePart2: { type: "text", label: "Judul Baris 2 Awal" },
      headlineHighlight: { type: "text", label: "Judul Baris 2 Aksen Gradient" },
      description: { type: "textarea", label: "Deskripsi Subjudul" },
      benefit1Title: { type: "text", label: "Benefit 1 Judul" },
      benefit1Desc: { type: "text", label: "Benefit 1 Deskripsi Singkat" },
      benefit2Title: { type: "text", label: "Benefit 2 Judul" },
      benefit2Desc: { type: "text", label: "Benefit 2 Deskripsi Singkat" },
      benefit3Title: { type: "text", label: "Benefit 3 Judul" },
      benefit3Desc: { type: "text", label: "Benefit 3 Deskripsi Singkat" },
      primaryCtaLabel: { type: "text", label: "Label Tombol Utama" },
      primaryCtaHref: { type: "text", label: "Link Tombol Utama" },
      secondaryCtaLabel: { type: "text", label: "Label Tombol Sekunder" },
      secondaryCtaHref: { type: "text", label: "Link Tombol Sekunder" },
      socialProofRating: { type: "text", label: "Rating Angka" },
      socialProofText: { type: "text", label: "Teks Jumlah Pembaca" },
      bookBadge: { type: "text", label: "Label Atas Cover Buku (EBOOK)" },
      bookTitleSmall: { type: "text", label: "Judul Cover Baris 1" },
      bookTitleLarge: { type: "text", label: "Judul Cover Baris 2 (Besar)" },
      bookSubtitle: { type: "text", label: "Subjudul Cover Buku" },
      bookAuthor: { type: "text", label: "Penerbit / Penulis Cover" },
      floatingCardTitle: { type: "text", label: "Kartu Mengambang Judul" },
      floatingCardSubtitle: { type: "text", label: "Kartu Mengambang Subjudul" },
      coverImageUrl: imageField("Custom Foto Cover Buku (Opsional)"),
    },
    defaultProps: {
      layoutAlignment: "right",
      badgeText: "Ebook Berkualitas untuk Hidup Lebih Baik",
      headlinePart1: "Pengetahuan Baru,",
      headlinePart2: "Hidup",
      headlineHighlight: "Lebih Bermakna",
      description:
        "Temukan insight berharga, tingkatkan skill, dan wujudkan versi terbaik dirimu dengan koleksi ebook pilihan kami.",
      benefit1Title: "Koleksi Lengkap",
      benefit1Desc: "Berbagai topik berkualitas",
      benefit2Title: "Akses Instan",
      benefit2Desc: "Download & baca kapan saja",
      benefit3Title: "Konten Terpercaya",
      benefit3Desc: "Ditulis oleh ahli di bidangnya",
      primaryCtaLabel: "Dapatkan Sekarang",
      primaryCtaHref: "#pricing",
      secondaryCtaLabel: "Lihat Preview",
      secondaryCtaHref: "#preview",
      socialProofRating: "4.9/5",
      socialProofText: "dari 2.500+ pembaca",
      bookBadge: "EBOOK",
      bookTitleSmall: "Mindset",
      bookTitleLarge: "Produktif",
      bookSubtitle: "Cara sederhana untuk hidup lebih fokus dan bermakna",
      bookAuthor: "Readly Books",
      floatingCardTitle: "120+ Halaman",
      floatingCardSubtitle: "Insight praktis dan aplikatif",
      coverImageUrl: "",
    },
    render: ({
      layoutAlignment = "right",
      badgeText = "Ebook Berkualitas untuk Hidup Lebih Baik",
      headlinePart1 = "Pengetahuan Baru,",
      headlinePart2 = "Hidup",
      headlineHighlight = "Lebih Bermakna",
      description = "Temukan insight berharga, tingkatkan skill, dan wujudkan versi terbaik dirimu dengan koleksi ebook pilihan kami.",
      benefit1Title = "Koleksi Lengkap",
      benefit1Desc = "Berbagai topik berkualitas",
      benefit2Title = "Akses Instan",
      benefit2Desc = "Download & baca kapan saja",
      benefit3Title = "Konten Terpercaya",
      benefit3Desc = "Ditulis oleh ahli di bidangnya",
      primaryCtaLabel = "Dapatkan Sekarang",
      primaryCtaHref = "#pricing",
      secondaryCtaLabel = "Lihat Preview",
      secondaryCtaHref = "#preview",
      socialProofRating = "4.9/5",
      socialProofText = "dari 2.500+ pembaca",
      bookBadge = "EBOOK",
      bookTitleSmall = "Mindset",
      bookTitleLarge = "Produktif",
      bookSubtitle = "Cara sederhana untuk hidup lebih fokus dan bermakna",
      bookAuthor = "Readly Books",
      floatingCardTitle = "120+ Halaman",
      floatingCardSubtitle = "Insight praktis dan aplikatif",
      coverImageUrl = "",
      puck,
      id,
    }: Partial<ReadlyHeroProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      const isReverse = layoutAlignment === "left";
      const isCenter = layoutAlignment === "center";

      return (
        <section
          id="home"
          className="relative pt-6 pb-16 md:pt-12 md:pb-24 lg:pt-16 lg:pb-28 overflow-hidden"
          style={{
            backgroundColor: "var(--rd-bg, #FFFFFF)",
          }}
        >
          {/* Subtle Ambient Background Gradient Circle */}
          <div
            className="absolute top-0 right-0 w-[550px] h-[550px] md:w-[750px] md:h-[750px] rounded-full pointer-events-none opacity-40 blur-3xl -z-10 translate-x-1/4 -translate-y-1/4"
            style={{
              background:
                "radial-gradient(circle, rgba(99, 102, 241, 0.28) 0%, rgba(238, 242, 255, 0.4) 50%, transparent 70%)",
            }}
          />

          <div className="rd-container relative">
            <div
              className={`grid grid-cols-1 items-center gap-12 lg:gap-16 ${
                isCenter
                  ? "max-w-4xl mx-auto text-center"
                  : isReverse
                  ? "lg:grid-cols-12"
                  : "lg:grid-cols-12"
              }`}
            >
              {/* ───────────────────────────────────────────────────────────── */}
              {/* LEFT: CONTENT COLUMN                                          */}
              {/* ───────────────────────────────────────────────────────────── */}
              <div
                className={`flex flex-col ${
                  isCenter
                    ? "items-center"
                    : isReverse
                    ? "lg:col-span-6 lg:order-2"
                    : "lg:col-span-7"
                }`}
              >
                {/* 1. Pill Badge */}
                <div className="mb-5 md:mb-6">
                  <div className="rd-pill-badge">
                    <div className="w-4 h-4 rounded-full bg-indigo-600 text-white flex items-center justify-center shrink-0">
                      <Star className="w-2.5 h-2.5 fill-white" />
                    </div>
                    <InlineText id={componentId} propName="badgeText" value={badgeText} tag="span" />
                  </div>
                </div>

                {/* 2. Strong Headline */}
                <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-slate-900 leading-[1.14] tracking-tight mb-5 md:mb-6">
                  <InlineText id={componentId} propName="headlinePart1" value={headlinePart1} tag="span" />
                  <br />
                  <InlineText id={componentId} propName="headlinePart2" value={headlinePart2} tag="span" />{" "}
                  <span className="rd-gradient-text">
                    <InlineText id={componentId} propName="headlineHighlight" value={headlineHighlight} tag="span" />
                  </span>
                </h1>

                {/* 3. Supporting Paragraph */}
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[530px] mb-8 md:mb-10 font-normal">
                  <InlineText id={componentId} propName="description" value={description} tag="span" />
                </p>

                {/* 4. Benefit Highlights Row (Max 3 items) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-3 mb-8 md:mb-10 w-full max-w-[580px]">
                  {/* Benefit 1 */}
                  <div className="flex items-start gap-3 p-2.5 sm:p-2 rounded-xl bg-slate-50/70 sm:bg-transparent border sm:border-0 border-slate-100">
                    <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <BookOpen className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-900 leading-snug">
                        <InlineText id={componentId} propName="benefit1Title" value={benefit1Title} tag="span" />
                      </span>
                      <span className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        <InlineText id={componentId} propName="benefit1Desc" value={benefit1Desc} tag="span" />
                      </span>
                    </div>
                  </div>

                  {/* Benefit 2 */}
                  <div className="flex items-start gap-3 p-2.5 sm:p-2 rounded-xl bg-slate-50/70 sm:bg-transparent border sm:border-0 border-slate-100">
                    <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <Download className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-900 leading-snug">
                        <InlineText id={componentId} propName="benefit2Title" value={benefit2Title} tag="span" />
                      </span>
                      <span className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        <InlineText id={componentId} propName="benefit2Desc" value={benefit2Desc} tag="span" />
                      </span>
                    </div>
                  </div>

                  {/* Benefit 3 */}
                  <div className="flex items-start gap-3 p-2.5 sm:p-2 rounded-xl bg-slate-50/70 sm:bg-transparent border sm:border-0 border-slate-100">
                    <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-900 leading-snug">
                        <InlineText id={componentId} propName="benefit3Title" value={benefit3Title} tag="span" />
                      </span>
                      <span className="text-[11px] text-slate-500 leading-tight mt-0.5">
                        <InlineText id={componentId} propName="benefit3Desc" value={benefit3Desc} tag="span" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* 5. CTA Row (Primary + Secondary) */}
                <div className="flex flex-wrap items-center gap-4 mb-8 sm:mb-10">
                  <a href={primaryCtaHref} className="rd-btn-primary py-3.5 px-7 text-base">
                    <ShoppingBag className="w-4 h-4 stroke-[2.2]" />
                    <span>
                      <InlineText id={componentId} propName="primaryCtaLabel" value={primaryCtaLabel} tag="span" />
                    </span>
                  </a>

                  <a href={secondaryCtaHref} className="rd-btn-secondary py-3.5 px-6 text-base">
                    <div className="w-5 h-5 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <Play className="w-2.5 h-2.5 fill-indigo-600 ml-0.5" />
                    </div>
                    <span>
                      <InlineText id={componentId} propName="secondaryCtaLabel" value={secondaryCtaLabel} tag="span" />
                    </span>
                  </a>
                </div>

                {/* 6. Social Proof Row */}
                <div className="flex items-center gap-4 pt-2">
                  {/* Avatar Cluster */}
                  <div className="flex -space-x-2.5 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                      src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&h=120&q=80"
                      alt="Reader Avatar 1"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&h=120&q=80"
                      alt="Reader Avatar 2"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="inline-block h-9 w-9 rounded-full ring-2 ring-white object-cover"
                      src="https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=120&h=120&q=80"
                      alt="Reader Avatar 3"
                    />
                  </div>

                  {/* Stars + Rating count */}
                  <div className="flex flex-col justify-center">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-amber-400 stroke-amber-400" />
                      ))}
                    </div>
                    <div className="text-xs font-medium text-slate-600 mt-0.5">
                      <strong className="text-slate-900 font-bold">
                        <InlineText id={componentId} propName="socialProofRating" value={socialProofRating} tag="span" />
                      </strong>{" "}
                      <InlineText id={componentId} propName="socialProofText" value={socialProofText} tag="span" />
                    </div>
                  </div>
                </div>
              </div>

              {/* ───────────────────────────────────────────────────────────── */}
              {/* RIGHT: 3D EBOOK MOCKUP & PEDESTAL                             */}
              {/* ───────────────────────────────────────────────────────────── */}
              <div
                className={`relative flex items-center justify-center ${
                  isCenter
                    ? "mt-12"
                    : isReverse
                    ? "lg:col-span-6 lg:order-1"
                    : "lg:col-span-5"
                }`}
              >
                {/* Visual Glow Circle Behind Mockup */}
                <div
                  className="absolute w-[360px] h-[360px] sm:w-[440px] sm:h-[440px] rounded-full -z-10"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(224, 231, 255, 0.75) 0%, rgba(238, 242, 255, 0.35) 60%, transparent 80%)",
                  }}
                />

                {/* Decorative Subtle Dots Pattern (Top Right of visual) */}
                <div className="absolute -top-6 -right-6 hidden sm:grid grid-cols-4 gap-2 opacity-35 pointer-events-none -z-10">
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                  ))}
                </div>

                {/* Decorative Botanical Leaf Accent (Right edge) */}
                <div className="absolute right-0 sm:-right-8 bottom-12 w-28 h-40 opacity-40 pointer-events-none -z-5 hidden sm:block">
                  <svg viewBox="0 0 100 140" fill="none" className="w-full h-full text-indigo-400">
                    <path
                      d="M50 140 C50 100 40 40 90 20 C60 40 50 80 50 140 Z"
                      fill="currentColor"
                      opacity="0.3"
                    />
                    <path
                      d="M50 110 C50 80 15 40 60 10 C35 35 45 75 50 110 Z"
                      fill="currentColor"
                      opacity="0.25"
                    />
                    <path
                      d="M50 80 C50 50 80 20 85 0 C65 15 55 45 50 80 Z"
                      fill="currentColor"
                      opacity="0.2"
                    />
                  </svg>
                </div>

                {/* 3D Scene Wrapper */}
                <div className="rd-ebook-scene py-10 px-4">
                  {/* 3D Book Container */}
                  <div className="rd-ebook-3d w-[240px] sm:w-[280px] md:w-[300px] aspect-[1/1.42] rounded-xl overflow-visible shadow-2xl">
                    {/* Realistic Book Mockup Cover Presentation */}
                    <div
                      className="w-full h-full rounded-xl overflow-hidden relative flex flex-col justify-between text-white select-none border-l border-white/20"
                      style={{
                        background:
                          "linear-gradient(175deg, #101935 0%, #152042 35%, #1e2954 60%, #302b63 100%)",
                        boxShadow: "var(--rd-shadow-book)",
                      }}
                    >
                      {coverImageUrl ? (
                        /* Custom Cover Image with 3D sheen overlay */
                        <div className="absolute inset-0 z-0">
                          <InlineImage
                            id={componentId}
                            propName="coverImageUrl"
                            src={coverImageUrl}
                            alt="Book Cover"
                            className="w-full h-full object-cover"
                            style={{ width: "100%", height: "100%" }}
                          />
                          {/* Book spine lighting overlay */}
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              background:
                                "linear-gradient(90deg, rgba(255,255,255,0.2) 0%, rgba(255,255,255,0.03) 12%, transparent 60%, rgba(0,0,0,0.3) 100%)",
                            }}
                          />
                        </div>
                      ) : (
                        <>
                          {/* Dusk Landscape Artwork Vector Illustration */}
                          <div className="absolute inset-0 z-0 overflow-hidden">
                            {/* Gradient sky */}
                            <div
                              className="absolute inset-0"
                              style={{
                                background:
                                  "linear-gradient(180deg, #0e172a 0%, #1e293b 40%, #334155 60%, #475569 85%, #64748b 100%)",
                              }}
                            />
                            {/* Sun glow */}
                            <div
                              className="absolute bottom-28 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full"
                              style={{
                                background:
                                  "radial-gradient(circle, rgba(254, 215, 170, 0.95) 0%, rgba(251, 146, 60, 0.45) 40%, transparent 70%)",
                              }}
                            />
                            {/* Mountain Layers */}
                            <svg
                              viewBox="0 0 300 200"
                              preserveAspectRatio="none"
                              className="absolute bottom-0 inset-x-0 w-full h-44 text-slate-900"
                            >
                              <path
                                d="M0,200 L0,120 Q60,70 140,110 T300,90 L300,200 Z"
                                fill="#1e293b"
                                opacity="0.85"
                              />
                              <path
                                d="M0,200 L0,140 Q80,100 170,140 T300,120 L300,200 Z"
                                fill="#0f172a"
                              />
                              {/* Winding road/river */}
                              <path
                                d="M150,110 Q145,150 160,170 T130,200"
                                stroke="#fed7aa"
                                strokeWidth="3"
                                fill="none"
                                opacity="0.6"
                              />
                            </svg>
                            {/* Subtle book sheen highlight */}
                            <div
                              className="absolute inset-0"
                              style={{
                                background:
                                  "linear-gradient(90deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 15%, transparent 60%, rgba(0,0,0,0.25) 100%)",
                              }}
                            />
                          </div>

                          {/* Cover Content Top */}
                          <div className="relative z-10 text-center pt-5 px-4">
                            <span className="text-[10px] sm:text-xs font-extrabold tracking-[0.25em] text-indigo-300 uppercase">
                              <InlineText id={componentId} propName="bookBadge" value={bookBadge} tag="span" />
                            </span>
                          </div>

                          {/* Cover Content Center (Titles) */}
                          <div className="relative z-10 text-center px-4 py-4">
                            <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white/95 leading-tight">
                              <InlineText id={componentId} propName="bookTitleSmall" value={bookTitleSmall} tag="span" />
                            </div>
                            <div className="text-3xl sm:text-4xl font-black tracking-tight text-white leading-none mt-1">
                              <InlineText id={componentId} propName="bookTitleLarge" value={bookTitleLarge} tag="span" />
                            </div>
                            <div className="w-8 h-0.5 bg-indigo-300/60 mx-auto my-3" />
                            <p className="text-[11px] sm:text-xs text-slate-200/90 max-w-[200px] mx-auto leading-relaxed font-normal">
                              <InlineText id={componentId} propName="bookSubtitle" value={bookSubtitle} tag="span" />
                            </p>
                          </div>

                          {/* Cover Content Bottom (Publisher) */}
                          <div className="relative z-10 text-center pb-5 px-4">
                            <span className="text-[10px] font-bold tracking-wider text-slate-300 uppercase">
                              <InlineText id={componentId} propName="bookAuthor" value={bookAuthor} tag="span" />
                            </span>
                          </div>
                        </>
                      )}
                    </div>

                    {/* 3D Spine and Pages Edge */}
                    <div className="rd-ebook-pages-edge" />
                  </div>

                  {/* 3D Pedestal Platform Underneath Book */}
                  <div className="rd-pedestal" />

                  {/* Floating Information Card at bottom-right of Mockup */}
                  <div className="absolute -bottom-3 -right-2 sm:-right-6 z-20">
                    <div className="rd-floating-card">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5 stroke-[2]" />
                      </div>
                      <div className="flex flex-col text-left">
                        <span className="text-sm font-bold text-slate-900 leading-tight">
                          <InlineText id={componentId} propName="floatingCardTitle" value={floatingCardTitle} tag="span" />
                        </span>
                        <span className="text-xs text-slate-500 leading-tight mt-0.5">
                          <InlineText id={componentId} propName="floatingCardSubtitle" value={floatingCardSubtitle} tag="span" />
                        </span>
                      </div>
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
