import type { Config } from "@puckeditor/core";

export const modeCategories: Config["categories"] = {
  "mode-layout": {
    title: "👗 MODE — Navigasi & Footer",
    components: ["Mode_Navbar", "Mode_Footer", "Mode_FloatingWhatsApp"],
  },
  "mode-hero": {
    title: "👗 MODE — Hero & Marquee Ticker",
    components: ["Mode_Hero", "Mode_Marquee"],
  },
  "mode-catalog": {
    title: "👗 MODE — Kategori & New Drops",
    components: ["Mode_Categories", "Mode_Products"],
  },
  "mode-editorial": {
    title: "👗 MODE — Lookbook & Brand Story",
    components: ["Mode_Lookbook", "Mode_BrandStory", "Mode_PromoBanner"],
  },
  "mode-social": {
    title: "👗 MODE — Liputan Media & Ulasan",
    components: ["Mode_Reviews"],
  },
};
