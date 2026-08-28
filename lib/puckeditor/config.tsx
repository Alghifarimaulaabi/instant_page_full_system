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
// Backward Compatibility Aliases
// Site lama di DB mungkin masih menyimpan type "Petcare_HeaderNav" (prefix lama).
// Alias ini memastikan komponen tersebut tetap bisa dirender tanpa migrasi DB.
// =============================================================================
const petcareAliases: Config["components"] = {
  Petcare_HeaderNav:      klinikHewanComponents["KlinikHewan_HeaderNav"],
  Petcare_HeroSplit:      klinikHewanComponents["KlinikHewan_HeroSplit"],
  Petcare_ServicesGrid:   klinikHewanComponents["KlinikHewan_ServicesGrid"],
  Petcare_WhyUsList:      klinikHewanComponents["KlinikHewan_WhyUsList"],
  Petcare_DoctorsSlider:  klinikHewanComponents["KlinikHewan_DoctorsSlider"],
  Petcare_ReviewsSection: klinikHewanComponents["KlinikHewan_ReviewsSection"],
  Petcare_AreasWeServe:   klinikHewanComponents["KlinikHewan_AreasWeServe"],
  Petcare_Contact:        klinikHewanComponents["KlinikHewan_AreasWeServe"],
  Petcare_FooterBar:      klinikHewanComponents["KlinikHewan_FooterBar"],
};

const vetcareAliases: Config["components"] = {
  Vetcare_AboutUs: vetcareComponents["Vetcare_AboutSection"],
};

// =============================================================================
// Template → Components/Categories mapping
// =============================================================================
// Peta layoutId (disimpan di Site.layoutId) ke komponen template spesifik.
// Hanya komponen dari template aktif yang akan muncul di panel Blocks editor.
// =============================================================================
type TemplateBundle = {
  components: Config["components"];
  categories: Config["categories"];
  aliases?: Config["components"];
};

const TEMPLATE_MAP: Record<string, TemplateBundle> = {
  petcare: {
    components: klinikHewanComponents,
    categories: klinikHewanCategories,
    aliases: petcareAliases,
  },
  vetcare: {
    components: vetcareComponents,
    categories: vetcareCategories,
    aliases: vetcareAliases,
  },
  classic: {
    components: klinikGigiComponents,
    categories: klinikGigiCategories,
  },
};

const baseRoot: Config["root"] = {
  fields: {
    title: { type: "text", label: "Page Title" },
  },
  defaultProps: {
    title: "Instant Page",
  },
};

const baseConfig: Config = {
  root: baseRoot,
  categories: {
    ...sharedCategories,
  },
  components: {
    ...sharedComponents,
  },
};

export const config: Config = baseConfig;

export default config;

export function getConfig(layoutId?: string | null): Config {
  const bundle = layoutId ? TEMPLATE_MAP[layoutId] : undefined;

  if (!bundle) {
    return baseConfig;
  }

  // Definisikan kategori dasar yang selalu muncul
  const layoutCategory = sharedCategories?.layout;
  const atomicCategory = sharedCategories?.atomic;

  const configCategories: Config["categories"] = {
    ...(layoutCategory ? { layout: layoutCategory } : {}),
    ...(atomicCategory ? { atomic: atomicCategory } : {}),
    ...bundle.categories,
  };

  return {
    root: baseRoot,
    categories: configCategories,
    components: {
      ...sharedComponents,
      ...bundle.components,
      ...(bundle.aliases ?? {}),
    },
  };
}
