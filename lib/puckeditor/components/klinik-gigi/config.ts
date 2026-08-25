import type { Config } from "@puckeditor/core";

export const klinikGigiCategories: Config["categories"] = {
  "kg-layout": {
    title: "🦷 Klinik Gigi — Hero",
    components: ["KlinikGigiHero"],
  },
  "kg-services": {
    title: "🦷 Klinik Gigi — Layanan",
    components: ["KlinikGigiServices"],
  },
  "kg-team": {
    title: "🦷 Klinik Gigi — Dokter",
    components: ["KlinikGigiDoctors"],
  },
  "kg-footer": {
    title: "🦷 Klinik Gigi — Footer",
    components: ["KlinikGigiFooter"],
  },
};
