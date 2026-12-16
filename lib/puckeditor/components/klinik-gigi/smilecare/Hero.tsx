"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Calendar, ArrowRight, ShieldCheck, CheckCircle2, UserCheck } from "lucide-react";

export type SmilecareHeroProps = {
  layoutAlignment?: "right" | "center" | "left";
  imagePosition?: "right" | "center" | "left";
  badge: string;
  heading: string;
  headingHighlight: string;
  subtitle: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  stat1Number: string;
  stat1Label: string;
  stat2Number: string;
  stat2Label: string;
  stat3Number: string;
  stat3Label: string;
  imageUrl: string;
  imageAlt: string;
  doctorOnDutyName: string;
  doctorOnDutySpecialty: string;
};

export const heroComponents: Config["components"] = {
  Smilecare_Hero: {
    label: "🦷 Hero Section (SmileCare)",
    fields: {
      layoutAlignment: {
        type: "select",
        label: "🖼️ Tata Letak & Posisi Gambar",
        options: [
          { label: "Gambar di Kanan (Teks Kiri)", value: "right" },
          { label: "Gambar di Tengah (Simetris)", value: "center" },
          { label: "Gambar di Kiri (Teks Kanan)", value: "left" },
        ],
      },
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama (Baris 1)" },
      headingHighlight: { type: "text", label: "Judul Sorotan (Baris 2 Berwarna)" },
      subtitle: { type: "textarea", label: "Deskripsi Subtitle" },
      primaryCtaLabel: { type: "text", label: "Label Tombol Utama" },
      primaryCtaHref: { type: "text", label: "Link Tombol Utama" },
      secondaryCtaLabel: { type: "text", label: "Label Tombol Sekunder" },
      secondaryCtaHref: { type: "text", label: "Link Tombol Sekunder" },
      stat1Number: { type: "text", label: "Statistik 1 Angka" },
      stat1Label: { type: "text", label: "Statistik 1 Keterangan" },
      stat2Number: { type: "text", label: "Statistik 2 Angka" },
      stat2Label: { type: "text", label: "Statistik 2 Keterangan" },
      stat3Number: { type: "text", label: "Statistik 3 Angka" },
      stat3Label: { type: "text", label: "Statistik 3 Keterangan" },
      imageUrl: imageField("Foto Utama Hero / Fasilitas"),
      imageAlt: { type: "text", label: "Alt Foto" },
      doctorOnDutyName: { type: "text", label: "Nama Dokter On-Duty" },
      doctorOnDutySpecialty: { type: "text", label: "Spesialisasi Dokter On-Duty" },
    },
    defaultProps: {
      layoutAlignment: "right",
      badge: "Klinik Gigi Spesialis & Estetik Terakreditasi",
      heading: "Perawatan Gigi Modern & Nyaman",
      headingHighlight: "Untuk Senyum Sehat & Percaya Diri",
      subtitle:
        "Didukung teknologi 3D digital scanner, sterilisasi 4-tahap standar rumah sakit, dan tim dokter spesialis berpengalaman untuk pengalaman perawatan minim rasa sakit.",
      primaryCtaLabel: "Jadwalkan Konsultasi",
      primaryCtaHref: "#appointment",
      secondaryCtaLabel: "Lihat Layanan & Biaya",
      secondaryCtaHref: "#services",
      stat1Number: "12.000+",
      stat1Label: "Pasien Puas & Terverifikasi",
      stat2Number: "100%",
      stat2Label: "Sterilisasi Autoclave Kelas B",
      stat3Number: "6 Spesialis",
      stat3Label: "Tim Dokter Berpengalaman",
      imageUrl:
        "https://lh3.googleusercontent.com/aida-public/AB6AXuAOuOD0JANJfiw44yHqG-j4NH1NmLYSJ5ha35lOGl99_JodgNwbusxKzEED5dDM9lRrBUQsG9W3LHAB-XyxDdD8DJoEGyrZbfesLI8JqCNBAvFIRtGToJIfe8vupb0XA5bYYDOFqd0cXJS42m-Gbyp3trRKLMWr-A6-suShRekGkE7XsHa3pLsLGDXMcMQedVzj_QDAww9ugD2oOVrZYhQkVQcw_kSLG5E-XbyrlrXseA-5jSKuSXbn",
      imageAlt: "Ruang Tindakan SmileCare Dental Center",
      doctorOnDutyName: "drg. Amanda Putri, Sp.Ort",
      doctorOnDutySpecialty: "Dokter Spesialis Praktik Hari Ini",
    },
    render: ({
      layoutAlignment,
      imagePosition,
      badge = "",
      heading = "",
      headingHighlight = "",
      subtitle = "",
      primaryCtaLabel = "",
      primaryCtaHref = "",
      secondaryCtaLabel = "",
      secondaryCtaHref = "",
      stat1Number = "",
      stat1Label = "",
      stat2Number = "",
      stat2Label = "",
      stat3Number = "",
      stat3Label = "",
      imageUrl = "",
      imageAlt = "",
      doctorOnDutyName = "",
      doctorOnDutySpecialty = "",
      puck,
      id,
    }: Partial<SmilecareHeroProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      const effectiveAlignment = layoutAlignment || imagePosition || "right";
      const isLeft = effectiveAlignment === "left";
      const isCenter = effectiveAlignment === "center";

      return (
        <section
          id="home"
          className="sc-hero-bg relative py-12 md:py-18 overflow-hidden"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            paddingTop: "3.5rem",
            paddingBottom: "4.5rem",
            borderBottom: "1px solid var(--sc-border, #e2e8f0)",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
            <div
              className={
                isCenter
                  ? "grid grid-cols-1 gap-10 max-w-4xl mx-auto text-center"
                  : "sc-hero-grid"
              }
            >
              {/* Left Column: Text & Value Proposition */}
              <div
                className={`space-y-6 flex flex-col justify-center ${
                  isCenter
                    ? "items-center text-center"
                    : "text-left"
                }`}
                style={
                  isLeft
                    ? { order: 2 }
                    : isCenter
                    ? { order: 1 }
                    : { order: 1 }
                }
              >
                {/* Live Clinic Badge */}
                <div className={`flex flex-wrap items-center gap-2 ${isCenter ? "justify-center" : ""}`}>
                  <div className="sc-badge">
                    <ShieldCheck className="w-3.5 h-3.5" style={{ color: "var(--sc-primary, #00685f)" }} />
                    <InlineText id={componentId} propName="badge" value={badge} tag="span" />
                  </div>
                  <span className="sc-chip-live">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping inline-block" />
                    Slot Hari Ini Tersedia
                  </span>
                </div>

                {/* Main Heading */}
                <h1
                  className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.18]"
                  style={{
                    color: "var(--sc-text, #0f172a)",
                    fontWeight: 900,
                    margin: 0,
                  }}
                >
                  <InlineText id={componentId} propName="heading" value={heading} tag="span" />{" "}
                  <br className="hidden sm:inline" />
                  <span style={{ color: "var(--sc-primary, #00685f)" }}>
                    <InlineText
                      id={componentId}
                      propName="headingHighlight"
                      value={headingHighlight}
                      tag="span"
                    />
                  </span>
                </h1>

                {/* Subtitle */}
                <p
                  className="text-sm sm:text-base leading-relaxed max-w-xl"
                  style={{
                    color: "var(--sc-text-variant, #334155)",
                    margin: 0,
                    lineHeight: 1.65,
                  }}
                >
                  <InlineText
                    id={componentId}
                    propName="subtitle"
                    value={subtitle}
                    tag="span"
                    multiline
                  />
                </p>

                {/* Trust Points Mini List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold pt-1" style={{ color: "var(--sc-text-variant, #334155)" }}>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Konsultasi & Rontgen Digital 3D</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Transparansi Biaya Sebelum Tindakan</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Bisa Klaim Asuransi & Cicilan 0%</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Ruang Periksa Privat & Tenang</span>
                  </div>
                </div>

                {/* CTA Buttons */}
                <div className={`flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2 ${isCenter ? "justify-center" : ""}`}>
                  <a
                    href={primaryCtaHref || "#appointment"}
                    className="sc-btn-primary open-booking-modal"
                  >
                    <Calendar className="w-4 h-4" />
                    <InlineText
                      id={componentId}
                      propName="primaryCtaLabel"
                      value={primaryCtaLabel}
                      tag="span"
                    />
                  </a>

                  <a
                    href={secondaryCtaHref || "#services"}
                    className="sc-btn-secondary"
                  >
                    <InlineText
                      id={componentId}
                      propName="secondaryCtaLabel"
                      value={secondaryCtaLabel}
                      tag="span"
                    />
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>

                {/* Quantitative Metric Badges */}
                <div
                  className="pt-6 border-t grid grid-cols-3 gap-4"
                  style={{
                    borderColor: "var(--sc-border, #e2e8f0)",
                  }}
                >
                  <div>
                    <div
                      className="text-xl sm:text-2xl font-black"
                      style={{ color: "var(--sc-primary, #00685f)", fontWeight: 900 }}
                    >
                      <InlineText id={componentId} propName="stat1Number" value={stat1Number} tag="span" />
                    </div>
                    <div className="text-[11px] font-medium leading-tight" style={{ color: "var(--sc-text-muted, #64748b)" }}>
                      <InlineText id={componentId} propName="stat1Label" value={stat1Label} tag="span" />
                    </div>
                  </div>

                  <div className="border-l pl-4" style={{ borderColor: "var(--sc-border, #e2e8f0)" }}>
                    <div
                      className="text-xl sm:text-2xl font-black"
                      style={{ color: "var(--sc-primary, #00685f)", fontWeight: 900 }}
                    >
                      <InlineText id={componentId} propName="stat2Number" value={stat2Number} tag="span" />
                    </div>
                    <div className="text-[11px] font-medium leading-tight" style={{ color: "var(--sc-text-muted, #64748b)" }}>
                      <InlineText id={componentId} propName="stat2Label" value={stat2Label} tag="span" />
                    </div>
                  </div>

                  <div className="border-l pl-4" style={{ borderColor: "var(--sc-border, #e2e8f0)" }}>
                    <div
                      className="text-xl sm:text-2xl font-black"
                      style={{ color: "var(--sc-primary, #00685f)", fontWeight: 900 }}
                    >
                      <InlineText id={componentId} propName="stat3Number" value={stat3Number} tag="span" />
                    </div>
                    <div className="text-[11px] font-medium leading-tight" style={{ color: "var(--sc-text-muted, #64748b)" }}>
                      <InlineText id={componentId} propName="stat3Label" value={stat3Label} tag="span" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Imagery & Live On-Duty Badge */}
              <div
                className={`relative ${isCenter ? "max-w-xl mx-auto w-full" : ""}`}
                style={isLeft ? { order: 1 } : { order: 2 }}
              >
                <div
                  className="relative rounded-2xl overflow-hidden shadow-card border-4"
                  style={{
                    borderColor: "var(--sc-card-bg, #ffffff)",
                    backgroundColor: "var(--sc-bg-alt, #f1f5f9)",
                  }}
                >
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    src={imageUrl}
                    alt={imageAlt || "SmileCare Clinic Room"}
                    className="w-full h-full object-cover object-center aspect-4/3 sm:aspect-5/4 max-h-[460px]"
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Doctor On-Duty Interactive Micro-Card */}
                <div
                  className="absolute -bottom-4 -left-2 sm:-left-4 p-3 sm:p-3.5 rounded-xl shadow-lg flex items-center gap-3 backdrop-blur-md border max-w-[280px]"
                  style={{
                    backgroundColor: "var(--sc-card-bg, rgba(255, 255, 255, 0.95))",
                    borderColor: "var(--sc-border, #e2e8f0)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: "var(--sc-primary-light, #e6f6f4)",
                      color: "var(--sc-primary, #00685f)",
                    }}
                  >
                    <UserCheck className="w-5 h-5" />
                  </div>
                  <div className="text-left min-w-0">
                    <div className="text-xs font-bold truncate" style={{ color: "var(--sc-text, #0f172a)" }}>
                      <InlineText
                        id={componentId}
                        propName="doctorOnDutyName"
                        value={doctorOnDutyName}
                        tag="span"
                      />
                    </div>
                    <div className="text-[11px] text-emerald-700 font-semibold truncate flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                      <InlineText
                        id={componentId}
                        propName="doctorOnDutySpecialty"
                        value={doctorOnDutySpecialty}
                        tag="span"
                      />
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
