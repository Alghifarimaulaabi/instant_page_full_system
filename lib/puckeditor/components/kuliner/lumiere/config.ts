import type { Config } from "@puckeditor/core";

export const lumiereCategories: Config["categories"] = {
  "lm-layout": {
    title: "☕ Lumière — Navigasi & Footer",
    components: ["Lumiere_Navbar", "Lumiere_Footer", "Lumiere_FloatingWhatsApp"],
  },
  "lm-hero": {
    title: "☕ Lumière — Hero & Reservasi",
    components: ["Lumiere_Hero", "Lumiere_Reservation"],
  },
  "lm-content": {
    title: "☕ Lumière — Cerita, Menu & Galeri",
    components: ["Lumiere_About", "Lumiere_Menu", "Lumiere_Gallery"],
  },
  "lm-social": {
    title: "☕ Lumière — Testimoni Tamu",
    components: ["Lumiere_Testimonials"],
  },
};