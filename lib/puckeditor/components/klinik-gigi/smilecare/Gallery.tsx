// @ts-nocheck
"use client";
import React from "react";
import type { Config } from "@puckeditor/core";
import { InlineText } from "@/lib/puckeditor/InlineText";
import { Sparkles, Image as ImageIcon } from "lucide-react";

type GalleryItem = {
  title: string;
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
    label: "🦷 Galeri Klinik (SmileCare)",
    fields: {
      badge: { type: "text", label: "Badge Tag" },
      heading: { type: "text", label: "Judul Utama" },
      subheading: { type: "textarea", label: "Deskripsi Subheading" },
      images: {
        type: "array",
        label: "Daftar Foto Galeri",
        arrayFields: {
          title: { type: "text", label: "Judul / Keterangan Foto" },
          imageUrl: { type: "text", label: "URL Foto" },
        },
        getItemSummary: (item: GalleryItem) => item.title || "Foto Galeri",
        defaultItemProps: {
          title: "Fasilitas Klinik",
          imageUrl: "https://placehold.co/600x400/00685f/ffffff?text=Fasilitas+Klinik",
        },
      },
    },
    defaultProps: {
      badge: "Facility Tour",
      heading: "Clinic Gallery",
      subheading: "Take a look inside our state-of-the-art dental facility and cozy clinic atmosphere.",
      images: [
        {
          title: "Clinic Interior & Reception",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBtp_sMauRkqP4XLzwX0bVLi5OUUU4Q49XZjetHWp2kYDkINIrCRwLMmhM59R1yRYkkHJ6d3qbIJcQ-kCuhOwUXZOsJ_CnY2UnWGpghkWg8du86NMYKdXoAte6ARVFglQTrN_L1-eY6965nEeINlNVypbM7-wwlZ72Ml3zY59MGrVh9k60REIYeiHgkInzhv53zus_D7k7oXDi6hSPD5AJ-1BA0Erct6fxXyqKc8MWJ_H43sW7vMho0",
        },
        {
          title: "Ergonomic Dental Chair",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAhiw9gUylOg2zdDRk1tWKIq9p1RsvMa1w1ntk7NjWUkQMZKIpFmMsZKN506yCzgbDlch7gZv4nprrbFTiZg6V1yC1lzssAM56PmI-DKaVisEiW4uyXWbHfkW0BkXRFDEitQ6W0TXRbTJF1yVoYtTVvUJ_x0_x75rs3i-Oa9s37syvfSXCnLDVYoWa_2xmHyd93gw2kkhDHLRWbvP3kfL2pKD2_sY3_gawVc0-zO2bDcb-00d-RS0Cl",
        },
        {
          title: "Comfortable Waiting Lounge",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuAWHw0GmhMUGtqIskNlwwkH7Lwa_r5A_sFs7Ngs22tXaPMGPYgVKsQdry_HEVeZ0IcqRt4DykOdvCzplBaCa4E16BI0OzvcANlnrkCbsmdMpGoH5AzFY0H9KEg6nvt3-3npqu5G-j9OmMjaas3D3N87LTD-6GjZPFmAnb0p0fiE2gY2uCJNWg9Y23o22IFdB6Z0I8sBQ2cvXnP_6LSghAA3Kqi-Xl4HpKe7A3FUKXTa_h970OibIVlq",
        },
        {
          title: "Modern Sterilization Equipment",
          imageUrl:
            "https://lh3.googleusercontent.com/aida-public/AB6AXuBv-dInx3ZVkNMGvWQwxY6z9k92GmyE9l5-UMF5JFqqLrq5g5qZV2LU3dea6ZDFdZcUcn-T-fnnAmMQvq85JwmhHM7jt3jtFlvyh7encFMjdwT5LAn3bC3xhKULZa4-rHHbeCFzOORXBZZe-fK0veUxYKUwSzUdPvo0OodoJMiM1blncBmdcfJi797KtaGxtfMClXxQssMNOJldGH42lVeeEszMn7lUdPDx-rvn_3Tg_E0qaySdHXW2",
        },
      ],
    },
    render: ({
      badge,
      heading,
      subheading,
      images = [],
      puck,
      id,
    }: any) => {
      const componentId = id || puck?.id;

      return (
        <section
          id="gallery"
          className="py-16 md:py-24 bg-[#eff4ff]"
          style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6">
            {/* Heading */}
            <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00685f]/10 text-[#00685f] text-xs font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                <InlineText id={componentId} propName="badge" value={badge} tag="span" />
              </div>
              <h2 className="text-2xl sm:text-4xl font-black text-[#0b1c30] tracking-tight">
                <InlineText id={componentId} propName="heading" value={heading} tag="span" />
              </h2>
              <p className="text-sm sm:text-base text-[#3d4947] leading-relaxed">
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
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {images.map((item: GalleryItem, idx: number) => (
                <div
                  key={idx}
                  className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 aspect-4/3 sm:aspect-1/1 bg-slate-900"
                >
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                    <p className="text-white text-xs font-bold">{item.title}</p>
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
