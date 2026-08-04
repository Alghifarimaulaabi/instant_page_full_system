import type { Config } from "@puckeditor/core";

import { headerComponents } from "./components/Header";
import { heroComponents } from "./components/Hero";
import { servicesComponents } from "./components/Services";
import { whyUsComponents } from "./components/WhyUs";
import { reviewsComponents } from "./components/Reviews";
import { doctorsComponents } from "./components/Doctors";
import { contactComponents } from "./components/Contact";
import { footerComponents } from "./components/Footer";

// ==========================================================================
// PetCare Puck Config
// Import this file's `config` wherever you mount <Puck config={config} ... />
// or merge `petCareComponents` / `petCareCategories` into your existing
// site-wide Puck config if you already register other components.
// ==========================================================================

export const petCareComponents: Config["components"] = {
  ...headerComponents,
  ...heroComponents,
  ...servicesComponents,
  ...whyUsComponents,
  ...reviewsComponents,
  ...doctorsComponents,
  ...contactComponents,
  ...footerComponents,
};

export const petCareCategories: Config["categories"] = {
  layout: {
    title: "Header & Footer",
    components: ["HeaderNav", "FooterBar"],
  },
  hero: {
    title: "Hero & Banners",
    components: ["HeroSplit"],
  },
  content: {
    title: "Content Sections",
    components: ["ServicesGrid", "WhyUsList", "DoctorsSlider"],
  },
  social_proof: {
    title: "Social Proof",
    components: ["ReviewsSection"],
  },
  contact: {
    title: "Contact & Location",
    components: ["AreasWeServe"],
  },
};

export const config: Config = {
  root: {
    fields: {
      title: { type: "text", label: "Page Title" },
    },
    defaultProps: {
      title: "PetCare - Professional Pet Care Services",
    },
  },
  categories: petCareCategories,
  components: petCareComponents,
};

export default config;
