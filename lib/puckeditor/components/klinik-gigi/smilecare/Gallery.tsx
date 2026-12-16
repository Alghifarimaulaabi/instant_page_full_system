"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { InlineImage } from "@/lib/puckeditor/InlineImage";
import { imageField } from "@/lib/puckeditor/fields";
import { Camera } from "lucide-react";

type GalleryItem = {
  title: string;
  category: string;
  imageUrl: string;
};

export type SmilecareGalleryProps = {
  badge: string;
  heading: string;
  subheading: string;
  images: GalleryItem[];
};

export const galleryComponents: Config["components"] = {
  Smilecare_Gallery: {
    label: "🦷 Galeri Fasilitas & Sterilisasi (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      images: {
        type: "array",
        label: "Daftar Foto Fasilitas",
        arrayFields: {
          title: { type: "text", label: "Nama / Keterangan Ruangan" },
          category: { type: "text", label: "Kategori (contoh: Ruang Tindakan / Sterilisasi)" },
          imageUrl: imageField("Foto Ruangan / Alat"),
        },
        getItemSummary: (item: GalleryItem) => item.title || "Foto Fasilitas",
        defaultItemProps: {
          title: "Ruang Tindakan Medis",
          category: "Fasilitas Medis",
          imageUrl: "https://placehold.co/600x400/00685f/ffffff?text=Fasilitas+Klinik",
        },
      },
    },
    defaultProps: {
      badge: "Tur Fasilitas Medis",
      heading: "Kenyamanan & Kebersihan Berstandar Tinggi",
      subheading: "Setiap sudut klinik dirancang higienis, privat, dan menenangkan untuk pengalaman perawatan gigi tanpa rasa cemas.",
      images: [
        {
          title: "Ruang Tindakan Privat dengan HEPA Filter H14",
          category: "Ruang Periksa",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBtp_sMauRkqP4XLzwX0bVLi5OUUU4Q49XZjetHWp2kYDkINIrCRwLMmhM59R1yRYkkHJ6d3qbIJcQ-kCuhOwUXZOsJ_CnY2UnWGpghkWg8du86NMYKdXoAte6ARVFglQTrN_L1-eY6965nEeINlNVypbM7-wwlZ72Ml3zY59MGrVh9k60REIYeiHgkInzhv53zus_D7k7oXDi6hSPD5AJ-1BA0Erct6fxXyqKc8MWJ_H43sW7vMho0",
        },
        {
          title: "Dental Unit Ergonomis & 3D Intraoral Scanner",
          category: "Teknologi Medis",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAhiw9gUylOg2zdDRk1tWKIq9p1RsvMa1w1ntk7NjWUkQMZKIpFmMsZKN506yCzgbDlch7gZv4nprrbFTiZg6V1yC1lzssAM56PmI-DKaVisEiW4uyXWbHfkW0BkXRFDEitQ6W0TXRbTJF1yVoYtTVvUJ_x0_x75rs3i-Oa9s37syvfSXCnLDVYoWa_2xmHyd93gw2kkhDHLRWbvP3kfL2pKD2_sY3_gawVc0-zO2bDcb-00d-RS0Cl",
        },
        {
          title: "Executive Waiting Lounge & Kids Corner",
          category: "Area Tunggu",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAWHw0GmhMUGtqIskNlwwkH7Lwa_r5A_sFs7Ngs22tXaPMGPYgVKsQdry_HEVeZ0IcqRt4DykOdvCzplBaCa4E16BI0OzvcANlnrkCbsmdMpGoH5AzFY0H9KEg6nvt3-3npqu5G-j9OmMjaas3D3N87LTD-6GjZPFmAnb0p0fiE2gY2uCJNWg9Y23o22IFdB6Z0I8sBQ2cvXnP_6LSghAA3Kqi-Xl4HpKe7A3FUKXTa_h970OibIVlq",
        },
        {
          title: "Pusat Sterilisasi Autoclave Vakum Kelas B",
          category: "Standar Sterilisasi",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBv-dInx3ZVkNMGvWQwxY6z9k92GmyE9l5-UMF5JFqqLrq5g5qZV2LU3dea6ZDFdZcUcn-T-fnnAmMQvq85JwmhHM7jt3jtFlvyh7encFMjdwT5LAn3bC3xhKULZa4-rHHbeCFzOORXBZZe-fK0veUxYKUwSzUdPvo0OodoJMiM1blncBmdcfJi797KtaGxtfMClXxQssMNOJldGH42lVeeEszMn7lUdPDx-rvn_3Tg_E0qaySdHXW2",
        },
      ],
    },
    render: ({
      badge = "",
      heading = "",
      subheading = "",
      images = [],
      puck,
      id,
    }: Partial<SmilecareGalleryProps> & { puck?: { id?: string; isEditing?: boolean }; id?: string }) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="gallery"
          className="py-14 md:py-20"
          style={{
            fontFamily: "'Plus Jakarta Sans', sans-serif",
            backgroundColor: "var(--sc-card-bg, #ffffff)",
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
                <Camera className="w-3.5 h-3.5" style={{ color: "var(--sc-primary, #00685f)" }} />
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

            {/* Gallery Grid */}
            <div className="sc-gallery-grid">
              {images.map((item: GalleryItem, idx: number) => (
                <div
                  key={idx}
                  className="group relative rounded-2xl overflow-hidden shadow-card border aspect-4/3 sm:aspect-1/1 min-h-[220px] bg-slate-900"
                  style={{ borderColor: "var(--sc-border, #e2e8f0)" }}
                >
                  <InlineImage
                    id={componentId}
                    propName="imageUrl"
                    arrayPropName="images"
                    arrayIndex={idx}
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    style={{ width: "100%", height: "100%" }}
                  />
                  <div
                    className="absolute inset-0 flex flex-col justify-end p-3.5 sm:p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent pointer-events-none"
                  >
                    <span className="inline-block text-[9px] font-extrabold text-emerald-300 uppercase tracking-wider mb-1">
                      {item.category}
                    </span>
                    <p className="text-white text-xs sm:text-sm font-bold leading-snug line-clamp-2" style={{ margin: 0 }}>
                      {item.title}
                    </p>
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
