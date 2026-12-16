"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";

type ServiceItem = {
  icon: string;
  title: string;
  description: string;
};

export type KlinikGigiServicesProps = {
  heading: string;
  headingHighlight: string;
  services: ServiceItem[];
};

const defaultServices: ServiceItem[] = [
  { icon: "🦷", title: "Cabut Gigi", description: "Prosedur pencabutan gigi susu maupun gigi dewasa yang aman dan nyaman." },
  { icon: "🪥", title: "Tambal Gigi", description: "Penambalan gigi berlubang dengan bahan komposit berkualitas tinggi." },
  { icon: "😁", title: "Behel / Orthodonti", description: "Pemasangan kawat gigi untuk merapikan susunan gigi dan gigitan." },
  { icon: "✨", title: "Scaling & Bleaching", description: "Pembersihan karang gigi dan pemutihan untuk senyum yang cerah." },
  { icon: "🦷", title: "Implan Gigi", description: "Penggantian gigi yang hilang dengan implan titanium tahan lama." },
  { icon: "👶", title: "Gigi Anak", description: "Perawatan khusus gigi anak dengan pendekatan ramah dan menyenangkan." },
];

export const servicesComponents: Config["components"] = {
  KlinikGigiServices: {
    label: "🦷 Layanan — Klinik Gigi",
    fields: {
      heading:          { type: "text", label: "Judul Section" },
      headingHighlight: { type: "text", label: "Judul (Highlighted)" },
      services: {
        type: "array",
        label: "Daftar Layanan",
        arrayFields: {
          icon:        { type: "text", label: "Ikon (Emoji)" },
          title:       { type: "text", label: "Nama Layanan" },
          description: { type: "textarea", label: "Deskripsi" },
        },
      },
    },
    defaultProps: {
      heading:          "Layanan Gigi",
      headingHighlight: "Profesional & Terpercaya",
      services: defaultServices,
    },
    render: ({ heading = "Layanan Gigi", headingHighlight = "", services = [], puck, id }: Partial<KlinikGigiServicesProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;
      return (
        <section style={{
          padding: "80px 60px", backgroundColor: "var(--theme-surface, #ffffff)",
          fontFamily: "'Plus Jakarta Sans', sans-serif",
        }}>
          <div style={{ textAlign: "center", marginBottom: "60px" }}>
            <h2 style={{ fontSize: "40px", fontWeight: 800, color: "var(--theme-heading, var(--theme-text, #1f2937))", margin: 0 }}>
              <InlineText id={componentId} propName="heading" value={heading} tag="span" />{" "}
              <InlineText id={componentId} propName="headingHighlight" value={headingHighlight} tag="span" style={{ color: "var(--theme-primary, #10b981)" }} />
            </h2>
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "28px",
          }}>
            {services.map((s, i) => (
              <div key={i} style={{
                border: "1px solid var(--theme-border, #e5e7eb)", borderRadius: "16px",
                padding: "32px 28px", backgroundColor: "var(--theme-background, #f9fafb)",
                transition: "box-shadow .2s",
              }}>
                <div style={{ fontSize: "40px", marginBottom: "16px" }}>{s.icon}</div>
                <h3 style={{ fontSize: "18px", fontWeight: 700, color: "var(--theme-heading, var(--theme-text, #1f2937))", margin: "0 0 10px" }}>{s.title}</h3>
                <p style={{ fontSize: "14px", color: "var(--theme-text-muted, #6b7280)", lineHeight: 1.65, margin: 0 }}>{s.description}</p>
              </div>
            ))}
          </div>
        </section>
      );
    },
  },
};
