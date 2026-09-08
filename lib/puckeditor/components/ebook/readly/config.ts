import type { Config } from "@puckeditor/core";

export const readlyCategories: Config["categories"] = {
  "rd-layout": {
    title: "📖 Readly — Navigasi & Footer",
    components: ["Readly_Navbar", "Readly_Footer", "Readly_FloatingWhatsApp"],
  },
  "rd-hero": {
    title: "📖 Readly — Hero & Social Proof",
    components: ["Readly_Hero", "Readly_TrustSocialProof"],
  },
  "rd-content": {
    title: "📖 Readly — Masalah, Bab & Preview",
    components: [
      "Readly_ProblemSolution",
      "Readly_WhatsInside",
      "Readly_ProductPreview",
      "Readly_KeyBenefits",
    ],
  },
  "rd-conversion": {
    title: "📖 Readly — Penulis, Testimoni & Penawaran",
    components: [
      "Readly_Author",
      "Readly_Testimonials",
      "Readly_Pricing",
      "Readly_Faq",
      "Readly_FinalCta",
    ],
  },
};
