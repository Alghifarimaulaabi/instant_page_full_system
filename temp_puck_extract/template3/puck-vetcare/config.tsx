import type { Config } from "@puckeditor/core";

import { navbarComponents } from "./components/Navbar";
import { heroComponents } from "./components/Hero";
import { aboutComponents } from "./components/About";
import { galleryComponents } from "./components/Gallery";
import { doctorsComponents } from "./components/Doctors";
import { footerComponents } from "./components/Footer";

// ==========================================================================
// VetCare Puck Config
// Import this file's `config` wherever you mount <Puck config={config} ... />
// or merge `vetCareComponents` / `vetCareCategories` into your existing
// site-wide Puck config if you already register other components.
// ==========================================================================

export const vetCareComponents: Config["components"] = {
  ...navbarComponents,
  ...heroComponents,
  ...aboutComponents,
  ...galleryComponents,
  ...doctorsComponents,
  ...footerComponents,
};

export const vetCareCategories: Config["categories"] = {
  layout: {
    title: "Header & Footer",
    components: ["Navbar", "FooterBar"],
  },
  hero: {
    title: "Hero & Banners",
    components: ["HeroSlider", "GalleryCarousel"],
  },
  content: {
    title: "Content Sections",
    components: ["AboutSection", "DoctorsGrid"],
  },
};

export const config: Config = {
  root: {
    fields: {
      title: { type: "text", label: "Page Title" },
    },
    defaultProps: {
      title: "VetCare - Premium Pet Health & Clinic",
    },
  },
  categories: vetCareCategories,
  components: vetCareComponents,
};

export default config;
