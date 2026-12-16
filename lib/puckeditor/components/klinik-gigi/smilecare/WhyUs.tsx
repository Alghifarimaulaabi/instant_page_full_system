"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { ShieldCheck, Cpu, FileCheck, Stethoscope } from "lucide-react";

export type SmilecareWhyUsProps = {
  badge: string;
  heading: string;
  subheading: string;
  card1Tag: string;
  card1Title: string;
  card1Desc: string;
  card2Tag: string;
  card2Title: string;
  card2Desc: string;
  card3Tag: string;
  card3Title: string;
  card3Desc: string;
  card4Tag: string;
  card4Title: string;
  card4Desc: string;
};

export const whyUsComponents: Config["components"] = {
  Smilecare_WhyUs: {
    label: "🦷 Keunggulan & Standar Medis (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      card1Tag: { type: "text", label: "Kartu 1 — Tag Kategori" },
      card1Title: { type: "text", label: "Kartu 1 (Besar) — Judul" },
      card1Desc: { type: "textarea", label: "Kartu 1 (Besar) — Deskripsi" },
      card2Tag: { type: "text", label: "Kartu 2 — Tag Kategori" },
      card2Title: { type: "text", label: "Kartu 2 — Judul" },
      card2Desc: { type: "textarea", label: "Kartu 2 — Deskripsi" },
      card3Tag: { type: "text", label: "Kartu 3 — Tag Kategori" },
      card3Title: { type: "text", label: "Kartu 3 — Judul" },
      card3Desc: { type: "textarea", label: "Kartu 3 — Deskripsi" },
      card4Tag: { type: "text", label: "Kartu 4 — Tag Kategori" },
      card4Title: { type: "text", label: "Kartu 4 (Besar) — Judul" },
      card4Desc: { type: "textarea", label: "Kartu 4 (Besar) — Deskripsi" },
    },
    defaultProps: {
      badge: "Standar Layanan & Fasilitas",
      heading: "Mengapa Pasien Memilih SmileCare?",
      subheading:
        "Kami memadukan keahlian dokter spesialis, presisi teknologi diagnostik 3D, dan protokol kenyamanan pasien untuk hasil perawatan optimal.",
      card1Tag: "Teknologi Digital & Minim Rasa Sakit",
      card1Title: "Diagnostik Digital 3D & Painless Treatment",
      card1Desc:
        "Didukung 3D Intraoral Scanner (tanpa cetak pasta yang memicu mual), Rontgen Panoramik digital rendah radiasi, serta EMS Swiss Piezon Airflow untuk pembersihan karang gigi tanpa ngilu.",
      card2Tag: "Kredensial Dokter",
      card2Title: "Tim Dokter Spesialis Lengkap",
      card2Desc:
        "Ditangani langsung oleh dokter spesialis (Sp.Ort, Sp.KG, Sp.KGA, Sp.Perio) lulusan universitas terkemuka dengan jam terbang tinggi.",
      card3Tag: "Protokol Kebersihan",
      card3Title: "Sterilisasi 4-Tahap Standar RS",
      card3Desc:
        "Autoclave Vakum Kelas B berstandar internasional, instrumen pouch sekali pakai, dan HEPA Filter H14 di setiap ruang tindakan.",
      card4Tag: "Transparansi Biaya",
      card4Title: "Rencana Perawatan Jelas & Tanpa Biaya Tersembunyi",
      card4Desc:
        "Konsultasi komprehensif disertai rincian estimasi biaya transparan sebelum tindakan dimulai. Didukung fasilitas cicilan 0% dan kerja sama asuransi kesehatan terkemuka.",
    },
    render: ({
      badge = "",
      heading = "",
      subheading = "",
      card1Tag = "",
      card1Title = "",
      card1Desc = "",
      card2Tag = "",
      card2Title = "",
      card2Desc = "",
      card3Tag = "",
      card3Title = "",
      card3Desc = "",
      card4Tag = "",
      card4Title = "",
      card4Desc = "",
      puck,
      id,
    }: Partial<SmilecareWhyUsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="about"
          className="py-14 md:py-20"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-bg-low, #f1f5f9)",
            borderBottom: "1px solid var(--sc-border, #e2e8f0)",
          }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Section Heading */}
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
                <ShieldCheck className="w-3.5 h-3.5" style={{ color: "var(--sc-primary, #00685f)" }} />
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

            {/* Bento Grid Layout without AI Watermark Clutter */}
            <div className="sc-bento-grid">
              {/* Card 1: Large Tech Card */}
              <div className="sc-bento-card sc-bento-card-large flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: "var(--sc-primary-light, #e6f6f4)",
                        color: "var(--sc-primary, #00685f)",
                      }}
                    >
                      <Cpu className="w-5 h-5" />
                    </div>
                    <span
                      className="text-[11px] font-bold px-2.5 py-1 rounded-md border"
                      style={{
                        backgroundColor: "var(--sc-bg-alt, #f1f5f9)",
                        color: "var(--sc-text-variant, #334155)",
                        borderColor: "var(--sc-border, #e2e8f0)",
                      }}
                    >
                      <InlineText id={componentId} propName="card1Tag" value={card1Tag} tag="span" />
                    </span>
                  </div>
                  <h3
                    className="text-lg sm:text-xl font-bold"
                    style={{ color: "var(--sc-text, #0f172a)", margin: 0 }}
                  >
                    <InlineText id={componentId} propName="card1Title" value={card1Title} tag="span" />
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--sc-text-variant, #334155)", margin: 0 }}
                  >
                    <InlineText
                      id={componentId}
                      propName="card1Desc"
                      value={card1Desc}
                      tag="span"
                      multiline
                    />
                  </p>
                </div>
              </div>

              {/* Card 2: Doctors Specialist Card */}
              <div className="sc-bento-card flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: "var(--sc-primary-light, #e6f6f4)",
                        color: "var(--sc-primary, #00685f)",
                      }}
                    >
                      <Stethoscope className="w-5 h-5" />
                    </div>
                    <span
                      className="text-[11px] font-bold px-2.5 py-1 rounded-md border"
                      style={{
                        backgroundColor: "var(--sc-bg-alt, #f1f5f9)",
                        color: "var(--sc-text-variant, #334155)",
                        borderColor: "var(--sc-border, #e2e8f0)",
                      }}
                    >
                      <InlineText id={componentId} propName="card2Tag" value={card2Tag} tag="span" />
                    </span>
                  </div>
                  <h3
                    className="text-base sm:text-lg font-bold"
                    style={{ color: "var(--sc-text, #0f172a)", margin: 0 }}
                  >
                    <InlineText id={componentId} propName="card2Title" value={card2Title} tag="span" />
                  </h3>
                  <p
                    className="text-xs sm:text-sm leading-relaxed"
                    style={{ color: "var(--sc-text-variant, #334155)", margin: 0 }}
                  >
                    <InlineText
                      id={componentId}
                      propName="card2Desc"
                      value={card2Desc}
                      tag="span"
                      multiline
                    />
                  </p>
                </div>
              </div>

              {/* Card 3: Sterilization Card */}
              <div className="sc-bento-card flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: "var(--sc-primary-light, #e6f6f4)",
                        color: "var(--sc-primary, #00685f)",
                      }}
                    >
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <span
                      className="text-[11px] font-bold px-2.5 py-1 rounded-md border"
                      style={{
                        backgroundColor: "var(--sc-bg-alt, #f1f5f9)",
                        color: "var(--sc-text-variant, #334155)",
                        borderColor: "var(--sc-border, #e2e8f0)",
                      }}
                    >
                      <InlineText id={componentId} propName="card3Tag" value={card3Tag} tag="span" />
                    </span>
                  </div>
                  <h3
                    className="text-base sm:text-lg font-bold"
                    style={{ color: "var(--sc-text, #0f172a)", margin: 0 }}
                  >
                    <InlineText id={componentId} propName="card3Title" value={card3Title} tag="span" />
                  </h3>
                  <p
                    className="text-xs sm:text-sm leading-relaxed"
                    style={{ color: "var(--sc-text-variant, #334155)", margin: 0 }}
                  >
                    <InlineText
                      id={componentId}
                      propName="card3Desc"
                      value={card3Desc}
                      tag="span"
                      multiline
                    />
                  </p>
                </div>
              </div>

              {/* Card 4: Large Transparency & Billing Card */}
              <div className="sc-bento-card sc-bento-card-large flex flex-col justify-between">
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{
                        backgroundColor: "var(--sc-primary-light, #e6f6f4)",
                        color: "var(--sc-primary, #00685f)",
                      }}
                    >
                      <FileCheck className="w-5 h-5" />
                    </div>
                    <span
                      className="text-[11px] font-bold px-2.5 py-1 rounded-md border"
                      style={{
                        backgroundColor: "var(--sc-bg-alt, #f1f5f9)",
                        color: "var(--sc-text-variant, #334155)",
                        borderColor: "var(--sc-border, #e2e8f0)",
                      }}
                    >
                      <InlineText id={componentId} propName="card4Tag" value={card4Tag} tag="span" />
                    </span>
                  </div>
                  <h3
                    className="text-lg sm:text-xl font-bold"
                    style={{ color: "var(--sc-text, #0f172a)", margin: 0 }}
                  >
                    <InlineText id={componentId} propName="card4Title" value={card4Title} tag="span" />
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--sc-text-variant, #334155)", margin: 0 }}
                  >
                    <InlineText
                      id={componentId}
                      propName="card4Desc"
                      value={card4Desc}
                      tag="span"
                      multiline
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      );
    },
  },
};
