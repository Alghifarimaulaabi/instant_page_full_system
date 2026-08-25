import { klinikHewanKeys } from "./index";
import type { Config } from "@puckeditor/core";

export const klinikHewanCategories: Config["categories"] = {
  "kh-layout": {
    title: "🐾 Klinik Hewan — Header & Footer",
    components: ["KlinikHewan_HeaderNav", "KlinikHewan_FooterBar"],
  },
  "kh-hero": {
    title: "🐾 Klinik Hewan — Hero & Banner",
    components: ["KlinikHewan_HeroSplit"],
  },
  "kh-content": {
    title: "🐾 Klinik Hewan — Konten Utama",
    components: [
      "KlinikHewan_ServicesGrid",
      "KlinikHewan_WhyUsList",
      "KlinikHewan_DoctorsSlider",
    ],
  },
  "kh-social": {
    title: "🐾 Klinik Hewan — Ulasan & Testimoni",
    components: ["KlinikHewan_ReviewsSection"],
  },
  "kh-contact": {
    title: "🐾 Klinik Hewan — Kontak & Lokasi",
    components: ["KlinikHewan_AreasWeServe"],
  },
};
