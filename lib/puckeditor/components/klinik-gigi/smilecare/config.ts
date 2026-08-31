import type { Config } from "@puckeditor/core";

export const smilecareCategories: Config["categories"] = {
  "sc-layout": {
    title: "🦷 SmileCare — Navigasi & Footer",
    components: ["Smilecare_Navbar", "Smilecare_Footer", "Smilecare_FloatingWhatsApp"],
  },
  "sc-hero": {
    title: "🦷 SmileCare — Hero & Banner",
    components: ["Smilecare_Hero", "Smilecare_CtaBanner"],
  },
  "sc-features": {
    title: "🦷 SmileCare — Keunggulan & Layanan",
    components: ["Smilecare_WhyUs", "Smilecare_Services"],
  },
  "sc-content": {
    title: "🦷 SmileCare — Tim Dokter & Galeri",
    components: ["Smilecare_Doctors", "Smilecare_Gallery"],
  },
  "sc-social": {
    title: "🦷 SmileCare — Testimoni & FAQ",
    components: ["Smilecare_Testimonials", "Smilecare_Faq"],
  },
};
