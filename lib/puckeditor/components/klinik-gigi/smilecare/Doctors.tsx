"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Calendar, GraduationCap, Clock, Stethoscope } from "lucide-react";

type DoctorItem = {
  name: string;
  role: string;
  alumni: string;
  schedule: string;
  imageUrl: string;
  badge?: string;
};

export type SmilecareDoctorsProps = {
  badge: string;
  heading: string;
  subheading: string;
  doctors: DoctorItem[];
};

export const doctorsComponents: Config["components"] = {
  Smilecare_Doctors: {
    label: "🦷 Tim Dokter Spesialis (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      doctors: {
        type: "array",
        label: "Daftar Dokter Spesialis",
        arrayFields: {
          name: { type: "text", label: "Nama & Gelar Lengkap Dokter" },
          role: { type: "text", label: "Spesialisasi Utama" },
          alumni: { type: "text", label: "Almamater / Pengalaman (contoh: Alumni FKG UI • 12+ Thn)" },
          schedule: { type: "text", label: "Jadwal Praktik (contoh: Sen, Rab, Jum (14:00 - 20:00))" },
          imageUrl: imageField("Foto Portret Dokter"),
          badge: { type: "text", label: "Tag / Kredensial Khusus (Opsional)" },
        },
        getItemSummary: (item: DoctorItem) => item.name || "Dokter Gigi",
        defaultItemProps: {
          name: "drg. Nama Dokter, Sp.Ort",
          role: "Dokter Gigi Spesialis Ortodonti",
          alumni: "Alumni FKG UI • 10+ Tahun Pengalaman",
          schedule: "Senin - Kamis (13:00 - 19:00 WIB)",
          imageUrl: "https://placehold.co/400x500/00685f/ffffff?text=Dokter+Gigi",
        },
      },
    },
    defaultProps: {
      badge: "Tim Medis & Spesialis",
      heading: "Temui Dokter Spesialis Kami",
      subheading: "Dokter gigi spesialis berpengalaman yang tersertifikasi dan berdedikasi memberikan perawatan terbaik.",
      doctors: [
        {
          name: "drg. Amanda Putri, Sp.Ort",
          role: "Spesialis Ortodonti & Certified Invisalign Provider",
          alumni: "Alumni Spesialis FKG UI • 12+ Thn Pengalaman",
          schedule: "Senin, Rabu, Jumat (14:00 - 20:00 WIB)",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAn3NKZy1IF45wikkBtHy1STdwZtVrbHr42j_Ys5hhF10z0lcpF7w_cjtXDFMjqFpv8XxSEh1WZHFwv138W2eLbqDQA10EVMH-PJYy-vb1X8NOrfBI4r_PK6CRCtqOBaYoaTVZRJVww0jvm_Wl1IqkX45oujY0tgCQ8PvJ9bPw1UVrMf7u1A4raWID24pU7cE9tLTlj3BAEvXJ-2E9_V4pqIFMs9uibF1nOxKDErcoXXjExZcKtZP79",
          badge: "Lead Orthodontist",
        },
        {
          name: "drg. Budi Wicaksono, Sp.KG",
          role: "Spesialis Konservasi Gigi & Estetik Restorasi",
          alumni: "Alumni Spesialis FKG Unair • 10+ Thn Pengalaman",
          schedule: "Selasa, Kamis, Sabtu (10:00 - 18:00 WIB)",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuC-MCR6IE2ZyhKfPYxxeHKyQ2DEAsTx5ugKhQQObcH4c7GXoFtMNGy9754W-0SuUNgPr88E0E_g5hwqeARN-VCDlXoFHTACiVesfAWUZ26HvKLEHe0yRN6ExIocf8DOE2_9vD1Ty3O2Xrroc9vPnVCtjlWMx4oAUzW5Ux7HPAzRSuCztTf1dmUWw-LZYy2r-rjeDEXe04CDY5R6_asjltVw2RgUQol04QFdzOqaPu-8hqlg9za7ITtP",
          badge: "Endodontic & Veneer Pro",
        },
        {
          name: "drg. Felicia Gunawan, Sp.KGA",
          role: "Spesialis Kedokteran Gigi Anak",
          alumni: "Alumni Spesialis FKG UGM • 8+ Thn Pengalaman",
          schedule: "Rabu, Sabtu, Minggu (09:00 - 15:00 WIB)",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuB6A2y33fO_36xXlLeoQqKoVmjC9KGJMc4S0Sv6ZgPaQ8wolD_alA9G3Z_gb9swtaN72iATGT0FnajQ2PUyy_4byIfI6vebfv4LERInYKeWFj6WcEF-lp5YTHQ1yGY2V8MDGgBv8jfr3JE0lIu4_BbJ5-lG6Gbgcgq7LtA6sxek66_PUAG4QQS6eEiF-hjng4tnVuQJu2nEVYTOe-D2YsMPWX8Pn24bX6BN2FLl7BsODH58nbDTZT8y",
          badge: "Pediatric Expert",
        },
      ],
    },
    render: ({
      badge = "",
      heading = "",
      subheading = "",
      doctors = [],
      puck,
      id,
    }: Partial<SmilecareDoctorsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="doctors"
          className="py-14 md:py-20"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-bg-low, #f1f5f9)",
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
                <Stethoscope className="w-3.5 h-3.5" style={{ color: "var(--sc-primary, #00685f)" }} />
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

            {/* Doctors Cards Grid */}
            <div className="sc-doctors-grid">
              {doctors.map((doc: DoctorItem, idx: number) => (
                <div
                  key={idx}
                  className="sc-doctor-card flex flex-col justify-between"
                >
                  <div className="aspect-4/3 sm:aspect-1/1 overflow-hidden relative" style={{ height: "250px", backgroundColor: "var(--sc-bg-alt, #f1f5f9)" }}>
                    <InlineImage
                      id={componentId}
                      propName="imageUrl"
                      arrayPropName="doctors"
                      arrayIndex={idx}
                      src={doc.imageUrl}
                      alt={doc.name}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                      style={{ width: "100%", height: "100%" }}
                    />
                    {doc.badge && (
                      <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-slate-900/85 text-white shadow-xs pointer-events-none">
                        {doc.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-5 text-center space-y-3" style={{ textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
                    <div style={{ textAlign: "center", width: "100%" }}>
                      <h3
                        className="text-base sm:text-lg font-bold"
                        style={{ color: "var(--sc-text, #0f172a)", margin: 0, textAlign: "center" }}
                      >
                        {doc.name}
                      </h3>
                      <p
                        className="text-xs font-semibold mt-0.5"
                        style={{ color: "var(--sc-primary, #00685f)", margin: 0, textAlign: "center" }}
                      >
                        {doc.role}
                      </p>
                    </div>

                    <div
                      className="space-y-1.5 text-[11px] border-t pt-3 w-full flex flex-col items-center justify-center"
                      style={{
                        color: "var(--sc-text-variant, #334155)",
                        borderColor: "var(--sc-border, #e2e8f0)",
                        textAlign: "center",
                      }}
                    >
                      <div className="flex items-center justify-center gap-1.5">
                        <GraduationCap className="w-3.5 h-3.5 shrink-0" style={{ color: "var(--sc-text-muted, #64748b)" }} />
                        <span>{doc.alumni}</span>
                      </div>
                      <div className="flex items-center justify-center gap-1.5 font-medium" style={{ color: "var(--sc-primary, #00685f)" }}>
                        <Clock className="w-3.5 h-3.5 shrink-0" />
                        <span>{doc.schedule}</span>
                      </div>
                    </div>

                    <div className="pt-2">
                      <a
                        href="#appointment"
                        className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-bold transition"
                        style={{
                          backgroundColor: "var(--sc-primary-light, #e6f6f4)",
                          color: "var(--sc-primary, #00685f)",
                          textDecoration: "none",
                        }}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        <span>Pilih Jadwal Dokter Ini</span>
                      </a>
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
