"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";

type Doctor = {
  name: string;
  specialty: string;
  imageUrl: string;
};

export type KlinikGigiDoctorsProps = {
  heading: string;
  subheading: string;
  doctors: Doctor[];
};

const defaultDoctors: Doctor[] = [
  { name: "drg. Anisa Putri", specialty: "Spesialis Orthodonti", imageUrl: "https://placehold.co/320x360/10b981/ffffff?text=drg.+Anisa" },
  { name: "drg. Budi Santoso", specialty: "Bedah Mulut & Implantologi", imageUrl: "https://placehold.co/320x360/10b981/ffffff?text=drg.+Budi" },
  { name: "drg. Clara Wati", specialty: "Dokter Gigi Anak", imageUrl: "https://placehold.co/320x360/10b981/ffffff?text=drg.+Clara" },
];

export const doctorsComponents: Config["components"] = {
  KlinikGigiDoctors: {
    label: "🦷 Dokter Gigi — Klinik Gigi",
    fields: {
      heading:    { type: "text", label: "Judul" },
      subheading: { type: "text", label: "Sub-judul" },
      doctors: {
        type: "array",
        label: "Daftar Dokter",
        arrayFields: {
          name:      { type: "text", label: "Nama Dokter" },
          specialty: { type: "text", label: "Spesialisasi" },
          imageUrl:  imageField("Foto Dokter"),
        },
      },
    },
    defaultProps: {
      heading:    "Tim Dokter Gigi Kami",
      subheading: "Berpengalaman, bersertifikat, dan berdedikasi untuk kesehatan gigi Anda.",
      doctors:    defaultDoctors,
    },
    render: ({ heading = "Tim Dokter Gigi Kami", subheading = "", doctors = [], puck, id }: Partial<KlinikGigiDoctorsProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      return (
      <section style={{
        padding: "80px 60px", backgroundColor: "var(--theme-background, #f0fdf4)",
        fontFamily: "'Plus Jakarta Sans', sans-serif",
      }}>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <h2 style={{ fontSize: "40px", fontWeight: 800, color: "var(--theme-heading, var(--theme-text, #1f2937))", margin: "0 0 12px" }}><InlineText id={componentId} propName="heading" value={heading} tag="span" /></h2>
          <p style={{ fontSize: "16px", color: "var(--theme-text-muted, #6b7280)", maxWidth: "560px", margin: "0 auto" }}><InlineText id={componentId} propName="subheading" value={subheading} tag="span" multiline /></p>
        </div>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
          gap: "32px",
          maxWidth: "1000px", margin: "0 auto",
        }}>
          {doctors.map((d, i) => (
            <div key={i} style={{ textAlign: "center" }}>
              <InlineImage
                id={componentId}
                propName="imageUrl"
                src={d.imageUrl}
                alt={d.name}
                arrayPropName="doctors"
                arrayIndex={i}
                style={{
                  width: "180px", height: "180px", borderRadius: "50%",
                  objectFit: "cover", border: "4px solid var(--theme-primary, #10b981)",
                  marginBottom: "20px", display: "block",
                }}
              />
              <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--theme-heading, var(--theme-text, #1f2937))", margin: "0 0 6px" }}>{d.name}</h3>
              <p style={{ fontSize: "14px", color: "var(--theme-primary, #10b981)", fontWeight: 600, margin: 0 }}>{d.specialty}</p>
            </div>
          ))}
        </div>
      </section>
      );
    },
  },
};
