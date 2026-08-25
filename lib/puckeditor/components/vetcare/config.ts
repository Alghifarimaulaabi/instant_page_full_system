import type { Config } from "@puckeditor/core";

export const vetcareCategories: Config["categories"] = {
  "vc-layout": {
    title: "🩺 VetCare — Navbar & Footer",
    components: ["Vetcare_Navbar", "Vetcare_FooterBar"],
  },
  "vc-hero": {
    title: "🩺 VetCare — Hero & Galeri",
    components: ["Vetcare_HeroSlider", "Vetcare_GalleryCarousel"],
  },
  "vc-content": {
    title: "🩺 VetCare — Konten Utama",
    components: ["Vetcare_AboutSection", "Vetcare_DoctorsGrid"],
  },
};
