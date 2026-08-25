import type { Config } from "@puckeditor/core";

// ── Shared / Generic sections ─────────────────────────────────────────────────
import { sharedComponents } from "./components/shared";

// ── Template: Klinik Hewan 🐾 ─────────────────────────────────────────────────
import { klinikHewanComponents } from "./components/klinik-hewan";
import { klinikHewanCategories } from "./components/klinik-hewan/config";

// ── Template: Klinik Gigi 🦷 ──────────────────────────────────────────────────
import { klinikGigiComponents } from "./components/klinik-gigi";
import { klinikGigiCategories } from "./components/klinik-gigi/config";

// ── Template: VetCare 🩺 ──────────────────────────────────────────────────────
import { vetcareComponents } from "./components/vetcare";
import { vetcareCategories } from "./components/vetcare/config";

// =============================================================================
// Kategori Shared (section generik tanpa prefix)
// =============================================================================
const sharedCategories: Config["categories"] = {
  layout: {
    title: "⚙️ Layout & Navigasi",
    components: ["Header", "HeaderCentered", "FooterSection", "FooterMinimal"],
  },
  hero: {
    title: "🖼️ Hero & Banner",
    components: ["HeroSection", "HeroCentered", "HeroSplit", "CTASection"],
  },
  about: {
    title: "📖 Tentang & Cerita",
    components: ["PassionSection", "AboutMinimal"],
  },
  services: {
    title: "🛠️ Layanan & Harga",
    components: ["ServicesSection", "ServicesList", "ServicesCardsExpanded"],
  },
  why: {
    title: "⭐ Fitur & Keunggulan",
    components: ["WhySection", "WhyBoxesGrid"],
  },
  doctors: {
    title: "👨‍⚕️ Dokter & Tim",
    components: ["DoctorsSection", "DoctorsGrid"],
  },
  social: {
    title: "💬 Ulasan, FAQ & Lainnya",
    components: ["TestimonialsSection", "FAQSection", "TickerRibbon"],
  },
  atomic: {
    title: "🧩 Custom Layout Bebas",
    components: ["CustomColumns", "CustomHeading", "CustomText", "CustomImage", "CustomButton"],
  },
  forms: {
    title: "📋 Lead Generation",
    components: ["LeadForm"],
  },
};

// =============================================================================
// Master Puck Config  —  Satu config untuk semua template
// =============================================================================
export const config: Config = {
  root: {
    fields: {
      title: { type: "text", label: "Page Title" },
    },
    defaultProps: {
      title: "Instant Page",
    },
  },
  categories: {
    // Section generik (tidak spesifik template)
    ...sharedCategories,
    // Template per kategori bisnis
    ...klinikHewanCategories,
    ...klinikGigiCategories,
    ...vetcareCategories,
  },
  components: {
    // Semua section generik
    ...sharedComponents,
    // Semua komponen template (sudah di-prefix masing-masing)
    ...klinikHewanComponents,
    ...klinikGigiComponents,
    ...vetcareComponents,
  },
};

export default config;
