"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import {
  Calendar,
  Clock,
  Radio,
  ArrowRight,
  Play,
  FileText,
  Mic,
  Users,
  ChevronDown,
} from "lucide-react";

export type WebitalkHeroProps = {
  liveBadgeText: string;
  headlinePart1: string;
  headlinePart2: string;
  headlineHighlight: string;
  description: string;
  dateLabel: string;
  dateValue: string;
  timeLabel: string;
  timeValue: string;
  platformLabel: string;
  platformValue: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  socialProofCount: string;
  socialProofSubtext: string;
  card1Title: string;
  card1Subtitle: string;
  card2Title: string;
  card2Subtitle: string;
  card3Title: string;
  card3Subtitle: string;
  speaker1Image?: string;
  speaker2Image?: string;
  speaker3Image?: string;
  layoutAlignment?: "left" | "center" | "right";
};

export const heroComponents: Config["components"] = {
  Webitalk_Hero: {
    label: "🎓 Hero Live Webinar & Speakers (WebiTalk)",
    fields: {
      layoutAlignment: {
        type: "select",
        label: "🖼️ Tata Letak Konten",
        options: [
          { label: "Konten di Kiri, Visual di Kanan (Standar)", value: "right" },
          { label: "Konten di Tengah (Simetris)", value: "center" },
          { label: "Visual di Kiri, Konten di Kanan", value: "left" },
        ],
      },
      liveBadgeText: { type: "text", label: "Teks Badge Live (LIVE WEBINAR)" },
      headlinePart1: { type: "text", label: "Judul Baris 1" },
      headlinePart2: { type: "text", label: "Judul Baris 2" },
      headlineHighlight: { type: "text", label: "Judul Baris 3 (Aksen Cyan)" },
      description: { type: "textarea", label: "Deskripsi Subjudul" },
      dateLabel: { type: "text", label: "Label Tanggal" },
      dateValue: { type: "text", label: "Isi Tanggal" },
      timeLabel: { type: "text", label: "Label Waktu" },
      timeValue: { type: "text", label: "Isi Waktu" },
      platformLabel: { type: "text", label: "Label Platform" },
      platformValue: { type: "text", label: "Isi Platform" },
      primaryCtaLabel: { type: "text", label: "Label Tombol Utama" },
      primaryCtaHref: { type: "text", label: "Link Tombol Utama" },
      secondaryCtaLabel: { type: "text", label: "Label Tombol Sekunder" },
      secondaryCtaHref: { type: "text", label: "Link Tombol Sekunder" },
      socialProofCount: { type: "text", label: "Jumlah Peserta (2.500+)" },
      socialProofSubtext: { type: "text", label: "Subteks Peserta" },
      card1Title: { type: "text", label: "Kartu 1 Judul (Materi Eksklusif)" },
      card1Subtitle: { type: "text", label: "Kartu 1 Subjudul" },
      card2Title: { type: "text", label: "Kartu 2 Judul (Pembicara Ahli)" },
      card2Subtitle: { type: "text", label: "Kartu 2 Subjudul" },
      card3Title: { type: "text", label: "Kartu 3 Judul (Live Q&A)" },
      card3Subtitle: { type: "text", label: "Kartu 3 Subjudul" },
      speaker1Image: imageField("Foto Pembicara Utama (Tengah/Depan)"),
      speaker2Image: imageField("Foto Pembicara Pendukung 1 (Kiri)"),
      speaker3Image: imageField("Foto Pembicara Pendukung 2 (Kanan)"),
    },
    defaultProps: {
      layoutAlignment: "right",
      liveBadgeText: "LIVE WEBINAR",
      headlinePart1: "Kembangkan Diri,",
      headlinePart2: "Tingkatkan Karier,",
      headlineHighlight: "Raih Masa Depan!",
      description:
        "Bergabunglah dalam webinar inspiratif bersama para ahli dan praktisi untuk membahas strategi, insight, dan solusi nyata yang bisa langsung kamu terapkan.",
      dateLabel: "Tanggal",
      dateValue: "24 Mei 2026",
      timeLabel: "Waktu",
      timeValue: "19.00 - 21.00 WIB",
      platformLabel: "Platform",
      platformValue: "Zoom Webinar",
      primaryCtaLabel: "Daftar Sekarang",
      primaryCtaHref: "#pricing",
      secondaryCtaLabel: "Tonton Trailer",
      secondaryCtaHref: "#trailer",
      socialProofCount: "2.500+",
      socialProofSubtext: "Telah mendaftar",
      card1Title: "Materi Eksklusif",
      card1Subtitle: "E-book & Template Premium",
      card2Title: "Bersama Pembicara Ahli",
      card2Subtitle: "Praktisi berpengalaman di bidangnya",
      card3Title: "Live Q&A",
      card3Subtitle: "Sesi tanya jawab langsung",
      speaker1Image:
        "https://images.unsplash.com/photo-1762968274962-20c12e6e8ecd?auto=format&fit=crop&w=800&q=80",
      speaker2Image:
        "https://images.unsplash.com/photo-1769839271768-aee5469799ee?auto=format&fit=crop&w=600&q=80",
      speaker3Image:
        "https://images.unsplash.com/photo-1762968280286-0bfcc4afd0ea?auto=format&fit=crop&w=600&q=80",
    },
    render: ({
      layoutAlignment = "right",
      liveBadgeText = "LIVE WEBINAR",
      headlinePart1 = "Kembangkan Diri,",
      headlinePart2 = "Tingkatkan Karier,",
      headlineHighlight = "Raih Masa Depan!",
      description = "Bergabunglah dalam webinar inspiratif bersama para ahli dan praktisi untuk membahas strategi, insight, dan solusi nyata yang bisa langsung kamu terapkan.",
      dateLabel = "Tanggal",
      dateValue = "24 Mei 2026",
      timeLabel = "Waktu",
      timeValue = "19.00 - 21.00 WIB",
      platformLabel = "Platform",
      platformValue = "Zoom Webinar",
      primaryCtaLabel = "Daftar Sekarang",
      primaryCtaHref = "#pricing",
      secondaryCtaLabel = "Tonton Trailer",
      secondaryCtaHref = "#trailer",
      socialProofCount = "2.500+",
      socialProofSubtext = "Telah mendaftar",
      card1Title = "Materi Eksklusif",
      card1Subtitle = "E-book & Template Premium",
      card2Title = "Bersama Pembicara Ahli",
      card2Subtitle = "Praktisi berpengalaman di bidangnya",
      card3Title = "Live Q&A",
      card3Subtitle = "Sesi tanya jawab langsung",
      speaker1Image,
      speaker2Image,
      speaker3Image,
      puck,
      id,
    }: Partial<WebitalkHeroProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      const isReverse = layoutAlignment === "left";
      const isCenter = layoutAlignment === "center";

      const defaultSpeaker1 =
        speaker1Image ||
        "https://images.unsplash.com/photo-1762968274962-20c12e6e8ecd?auto=format&fit=crop&w=800&q=80";
      const defaultSpeaker2 =
        speaker2Image ||
        "https://images.unsplash.com/photo-1769839271768-aee5469799ee?auto=format&fit=crop&w=600&q=80";
      const defaultSpeaker3 =
        speaker3Image ||
        "https://images.unsplash.com/photo-1762968280286-0bfcc4afd0ea?auto=format&fit=crop&w=600&q=80";

      return (
        <section
          id="home"
          className="relative pt-6 pb-20 md:pt-10 md:pb-28 lg:pt-14 lg:pb-36 md:overflow-hidden text-white select-none"
          style={{
            background:
              "var(--wb-hero-gradient, linear-gradient(150deg, #07349C 0%, #0B4FD8 35%, #1060FD 70%, #0284C7 100%))",
          }}
        >
          {/* Subtle Ambient Radial Glows */}
          <div
            className="absolute -top-32 -left-32 w-[550px] h-[550px] rounded-full pointer-events-none opacity-40 blur-3xl -z-10"
            style={{
              background: "radial-gradient(circle, rgba(56, 189, 248, 0.4) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute top-1/3 -right-32 w-[650px] h-[650px] rounded-full pointer-events-none opacity-30 blur-3xl -z-10"
            style={{
              background: "radial-gradient(circle, rgba(16, 96, 253, 0.5) 0%, transparent 70%)",
            }}
          />

          <div className="wb-container relative z-10">
            <div
              className={`grid grid-cols-1 items-center gap-12 lg:gap-14 ${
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
                    : "lg:col-span-6"
                }`}
              >
                {/* 1. Live Badge */}
                <div className="mb-5 md:mb-6">
                  <div className="wb-live-badge">
                    <div className="wb-live-dot" />
                    <InlineText id={componentId} propName="liveBadgeText" value={liveBadgeText} tag="span" />
                  </div>
                </div>

                {/* 2. Headline with Accent */}
                <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-black text-white leading-[1.12] tracking-tight mb-5 md:mb-6">
                  <InlineText id={componentId} propName="headlinePart1" value={headlinePart1} tag="span" />{" "}
                  <InlineText id={componentId} propName="headlinePart2" value={headlinePart2} tag="span" />
                  <br />
                  <span className="wb-cyan-text">
                    <InlineText id={componentId} propName="headlineHighlight" value={headlineHighlight} tag="span" />
                  </span>
                </h1>

                {/* 3. Supporting Paragraph */}
                <p className="text-base sm:text-lg text-white/85 leading-relaxed max-w-[540px] mb-7 md:mb-8 font-normal">
                  <InlineText id={componentId} propName="description" value={description} tag="span" />
                </p>

                {/* 4. Event Information Chips (3 horizontal chips) */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8 w-full max-w-[560px]">
                  {/* Chip 1: Tanggal */}
                  <div className="wb-event-chip">
                    <div className="w-9 h-9 rounded-xl bg-white/20 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Calendar className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] uppercase font-bold text-white/70 leading-tight tracking-wider">
                        <InlineText id={componentId} propName="dateLabel" value={dateLabel} tag="span" />
                      </span>
                      <span className="text-xs font-black text-white leading-tight mt-0.5 truncate">
                        <InlineText id={componentId} propName="dateValue" value={dateValue} tag="span" />
                      </span>
                    </div>
                  </div>

                  {/* Chip 2: Waktu */}
                  <div className="wb-event-chip">
                    <div className="w-9 h-9 rounded-xl bg-white/20 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Clock className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] uppercase font-bold text-white/70 leading-tight tracking-wider">
                        <InlineText id={componentId} propName="timeLabel" value={timeLabel} tag="span" />
                      </span>
                      <span className="text-xs font-black text-white leading-tight mt-0.5 truncate">
                        <InlineText id={componentId} propName="timeValue" value={timeValue} tag="span" />
                      </span>
                    </div>
                  </div>

                  {/* Chip 3: Platform */}
                  <div className="wb-event-chip">
                    <div className="w-9 h-9 rounded-xl bg-white/20 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Radio className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="flex flex-col min-w-0">
                      <span className="text-[10px] uppercase font-bold text-white/70 leading-tight tracking-wider">
                        <InlineText id={componentId} propName="platformLabel" value={platformLabel} tag="span" />
                      </span>
                      <span className="text-xs font-black text-white leading-tight mt-0.5 truncate">
                        <InlineText id={componentId} propName="platformValue" value={platformValue} tag="span" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* 5. CTA Row */}
                <div className="flex flex-wrap items-center gap-3.5 mb-7">
                  <a href={primaryCtaHref} className="wb-btn-primary group">
                    <span>
                      <InlineText id={componentId} propName="primaryCtaLabel" value={primaryCtaLabel} tag="span" />
                    </span>
                    <ArrowRight className="w-4 h-4 stroke-[2.5] transition-transform group-hover:translate-x-1" />
                  </a>

                  <a href={secondaryCtaHref} className="wb-btn-secondary group">
                    <div className="w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center">
                      <Play className="w-2.5 h-2.5 fill-white ml-0.5" />
                    </div>
                    <span>
                      <InlineText id={componentId} propName="secondaryCtaLabel" value={secondaryCtaLabel} tag="span" />
                    </span>
                  </a>
                </div>

                {/* 6. Social Proof Row */}
                <div className="flex items-center gap-3.5 pt-1">
                  {/* Overlapping Avatars */}
                  <div className="flex -space-x-2 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-white/80 object-cover"
                      src="https://images.unsplash.com/photo-1762968274962-20c12e6e8ecd?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Peserta 1"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-white/80 object-cover"
                      src="https://images.unsplash.com/photo-1769839271768-aee5469799ee?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Peserta 2"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-white/80 object-cover"
                      src="https://images.unsplash.com/photo-1762968280286-0bfcc4afd0ea?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Peserta 3"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-white/80 object-cover"
                      src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Peserta 4"
                    />
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      className="inline-block h-8 w-8 rounded-full ring-2 ring-white/80 object-cover"
                      src="https://images.unsplash.com/photo-1522075469751-3a6694c2a283?auto=format&fit=crop&w=100&h=100&q=80"
                      alt="Peserta 5"
                    />
                  </div>

                  {/* Rating text */}
                  <div className="flex flex-col text-left">
                    <span className="text-xs font-bold text-white leading-tight">
                      <strong className="text-cyan-300 font-extrabold">
                        <InlineText id={componentId} propName="socialProofCount" value={socialProofCount} tag="span" />
                      </strong>{" "}
                      <InlineText id={componentId} propName="socialProofSubtext" value={socialProofSubtext} tag="span" />
                    </span>
                  </div>
                </div>
              </div>

              {/* ───────────────────────────────────────────────────────────── */}
              {/* RIGHT: SPEAKER GROUP & DEPTH COMPOSITION                      */}
              {/* ───────────────────────────────────────────────────────────── */}
              <div
                className={`relative flex items-center justify-center ${
                  isCenter
                    ? "mt-12"
                    : isReverse
                    ? "lg:col-span-6 lg:order-1"
                    : "lg:col-span-6"
                }`}
              >
                {/* Decorative Slanted Modern Blue Backdrop */}
                <div
                  className="absolute inset-0 max-w-[500px] h-[480px] sm:h-[540px] mx-auto rounded-3xl -z-10 transform rotate-1"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255, 255, 255, 0.18) 0%, rgba(255, 255, 255, 0.04) 100%)",
                    border: "1px solid rgba(255, 255, 255, 0.25)",
                    backdropFilter: "blur(16px)",
                  }}
                />

                {/* Dot Matrix Pattern Accent (Top Right) */}
                <div className="absolute top-2 right-2 sm:-right-4 hidden sm:grid grid-cols-5 gap-2 opacity-35 pointer-events-none -z-5">
                  {[...Array(20)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 rounded-full bg-cyan-300" />
                  ))}
                </div>

                {/* Floating Card 1: Top Right (Materi Eksklusif) */}
                <div className="absolute top-2 right-2 sm:-top-4 sm:right-0 sm:-right-4 z-30">
                  <div className="wb-floating-card">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-xs">
                      <FileText className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-black text-slate-900 leading-tight">
                        <InlineText id={componentId} propName="card1Title" value={card1Title} tag="span" />
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium leading-tight mt-0.5">
                        <InlineText id={componentId} propName="card1Subtitle" value={card1Subtitle} tag="span" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Main Speakers Composition Frame */}
                <div className="relative w-full max-w-[460px] h-[440px] sm:h-[500px] flex items-end justify-center px-4 overflow-visible">
                  {/* Speaker 2 (Left Background) */}
                  <div className="absolute left-2 sm:left-6 bottom-10 w-[140px] sm:w-[170px] aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 border-white/30 transform -rotate-3 z-10 transition-transform duration-300 hover:rotate-0">
                    <InlineImage
                      id={componentId}
                      propName="speaker2Image"
                      src={defaultSpeaker2}
                      alt="Co-speaker 1"
                      className="w-full h-full object-cover object-top"
                      style={{ width: "100%", height: "100%" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07349C]/80 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Speaker 3 (Right Background) */}
                  <div className="absolute right-2 sm:right-6 bottom-10 w-[140px] sm:w-[170px] aspect-[3/4] rounded-2xl overflow-hidden shadow-xl border-2 border-white/30 transform rotate-3 z-10 transition-transform duration-300 hover:rotate-0">
                    <InlineImage
                      id={componentId}
                      propName="speaker3Image"
                      src={defaultSpeaker3}
                      alt="Co-speaker 2"
                      className="w-full h-full object-cover object-top"
                      style={{ width: "100%", height: "100%" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07349C]/80 via-transparent to-transparent pointer-events-none" />
                  </div>

                  {/* Speaker 1 (Center Foreground - Key Host) */}
                  <div className="relative w-[180px] sm:w-[220px] aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/50 z-20 transition-transform duration-300 hover:scale-[1.02]">
                    <InlineImage
                      id={componentId}
                      propName="speaker1Image"
                      src={defaultSpeaker1}
                      alt="Main Speaker"
                      className="w-full h-full object-cover object-top"
                      style={{ width: "100%", height: "100%" }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07349C]/80 via-transparent to-transparent pointer-events-none" />
                  </div>
                </div>

                {/* Floating Card 2: Bottom Left (Bersama Pembicara Ahli) */}
                <div className="absolute bottom-2 left-2 sm:-bottom-5 sm:left-0 sm:-left-4 z-30">
                  <div className="wb-floating-card wb-floating-card-reverse">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 shadow-xs">
                      <Mic className="w-4 h-4 stroke-[2.2]" />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-xs font-black text-slate-900 leading-tight">
                        <InlineText id={componentId} propName="card2Title" value={card2Title} tag="span" />
                      </span>
                      <span className="text-[10px] text-slate-500 font-medium leading-tight mt-0.5">
                        <InlineText id={componentId} propName="card2Subtitle" value={card2Subtitle} tag="span" />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Floating Card 3: Bottom Right Circular Badge (Live Q&A) */}
                <div className="absolute bottom-2 right-2 sm:-bottom-4 sm:-right-2 sm:-right-6 z-30">
                  <div className="wb-circle-badge">
                    <Users className="w-5 h-5 mb-1" />
                    <span className="text-xs font-black leading-tight">
                      <InlineText id={componentId} propName="card3Title" value={card3Title} tag="span" />
                    </span>
                    <span className="text-[8px] text-cyan-200 leading-tight mt-0.5 font-medium">
                      <InlineText id={componentId} propName="card3Subtitle" value={card3Subtitle} tag="span" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Smooth Curved Wave Separator Bottom */}
          <div className="absolute bottom-0 inset-x-0 overflow-hidden leading-none pointer-events-none z-10">
            <svg
              viewBox="0 0 1200 120"
              preserveAspectRatio="none"
              className="relative block w-full h-12 sm:h-16 text-white fill-current"
            >
              <path d="M0,0 C150,90 400,100 600,60 C800,20 1050,80 1200,40 L1200,120 L0,120 Z" />
            </svg>
          </div>

          {/* Scroll Down Indicator */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center">
            <a
              href="#about"
              className="w-9 h-9 rounded-full bg-white text-blue-600 flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
              aria-label="Scroll Down"
            >
              <ChevronDown className="w-5 h-5 animate-bounce" />
            </a>
          </div>
        </section>
      );
    },
  },
};
