import type { Config } from "@puckeditor/core";

// ── Shared / Generic sections ─────────────────────────────────────────────────
import { sharedComponents } from "./components/shared";

// ── Template: Klinik Hewan 🐾 ─────────────────────────────────────────────────
import { klinikHewanComponents } from "./components/klinik-hewan";
import { klinikHewanCategories } from "./components/klinik-hewan/config";

// ── Template: Klinik Gigi 🦷 ──────────────────────────────────────────────────
import { klinikGigiComponents } from "./components/klinik-gigi";
import { klinikGigiCategories } from "./components/klinik-gigi/config";
import { smilecareComponents } from "./components/klinik-gigi/smilecare";
import { smilecareCategories } from "./components/klinik-gigi/smilecare/config";

// ── Template: VetCare 🩺 ──────────────────────────────────────────────────────
import { vetcareComponents } from "./components/vetcare";
import { vetcareCategories } from "./components/vetcare/config";

// ── Template: Lumière Café & Resto ☕ ─────────────────────────────────────────
import { lumiereComponents } from "./components/kuliner/lumiere";
import { lumiereCategories } from "./components/kuliner/lumiere/config";

// ── Template: MODE. Fashion & Atelier 👗 ──────────────────────────────────────
import { modeComponents } from "./components/fashion/mode";
import { modeCategories } from "./components/fashion/mode/config";

// ── Template: Readly Ebook & Digital Promo 📖 ──────────────────────────────────
import { readlyComponents } from "./components/ebook/readly";
import { readlyCategories } from "./components/ebook/readly/config";

// ── Template: WebiTalk Webinar & Kelas Online 🎓 ──────────────────────────────
import { webitalkComponents } from "./components/webinar/webitalk";
import { webitalkCategories } from "./components/webinar/webitalk/config";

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
  anabul: {
    components: {
      ...klinikHewanComponents,
      CTASection: sharedComponents.CTASection,
    },
    categories: {
      ...klinikHewanCategories,
      "kh-cta": {
        title: "🐾 Klinik Hewan — CTA",
        components: ["CTASection"],
      },
    },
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
  "klinik-gigi": {
    components: klinikGigiComponents,
    categories: klinikGigiCategories,
  },
  smilecare: {
    components: smilecareComponents,
    categories: smilecareCategories,
  },
  lumiere: {
    components: lumiereComponents,
    categories: lumiereCategories,
  },
  mode: {
    components: modeComponents,
    categories: modeCategories,
  },
  fashion: {
    components: modeComponents,
    categories: modeCategories,
  },
  readly: {
    components: readlyComponents,
    categories: readlyCategories,
  },
  ebook: {
    components: readlyComponents,
    categories: readlyCategories,
  },
  "ebook-promo": {
    components: readlyComponents,
    categories: readlyCategories,
  },
  webitalk: {
    components: webitalkComponents,
    categories: webitalkCategories,
  },
  webinar: {
    components: webitalkComponents,
    categories: webitalkCategories,
  },
  "webinar-v1": {
    components: webitalkComponents,
    categories: webitalkCategories,
  },
  "webinar-conversion": {
    components: webitalkComponents,
    categories: webitalkCategories,
  },
};

import { colorField } from "./fields";

export interface LayoutColors {
  primary: string;
  secondary: string;
  background: string;
  text: string;
  bodyText: string;
}

export function getDefaultColors(layoutId?: string | null): LayoutColors {
  switch (layoutId) {
    case "webitalk":
    case "webinar":
    case "webinar-v1":
    case "webinar-conversion":
      return {
        primary: "#0B4FD8",
        secondary: "#38BDF8",
        background: "#FFFFFF",
        text: "#0A1128",
        bodyText: "#475569",
      };
    case "readly":
    case "ebook":
    case "ebook-promo":
      return {
        primary: "#4F46E5",
        secondary: "#6366F1",
        background: "#FFFFFF",
        text: "#0F172A",
        bodyText: "#64748B",
      };
    case "mode":
    case "fashion":
      return {
        primary: "#B38B6D",
        secondary: "#1A1918",
        background: "#F6F4F0",
        text: "#1A1918",
        bodyText: "#5C5854",
      };
    case "lumiere":
      return {
        primary: "#C9A876",
        secondary: "#E8DCC8",
        background: "#0B1424",
        text: "#F2EBDD",
        bodyText: "#9CA3AF",
      };
    case "smilecare":
      return {
        primary: "#00685F",
        secondary: "#0D9488",
        background: "#F8FAFC",
        text: "#0F172A",
        bodyText: "#475569",
      };
    case "klinik-gigi":
      return {
        primary: "#10B981",
        secondary: "#065F46",
        background: "#F0FDF4",
        text: "#1F2937",
        bodyText: "#6B7280",
      };
    case "classic":
      return {
        primary: "#DF9B2D",
        secondary: "#3D2A24",
        background: "#FAF7F2",
        text: "#3D2A24",
        bodyText: "#7E6E67",
      };
    case "vetcare":
      return {
        primary: "#E5983B",
        secondary: "#2C1A0E",
        background: "#FBF9F6",
        text: "#1E120A",
        bodyText: "#6B7280",
      };
    case "petcare":
    case "anabul":
    default:
      return {
        primary: "#8BA88E",
        secondary: "#CD8560",
        background: "#FAF8F5",
        text: "#2C2C2C",
        bodyText: "#666666",
      };
  }
}

export function getRootConfig(layoutId?: string | null): Config["root"] {
  const defaults = getDefaultColors(layoutId);

  return {
    fields: {
      title: { type: "text", label: "Page Title" },
      primaryColor: colorField({
        label: "🎨 Warna Utama (Primary)",
        description: "Warna tombol utama, ikon brand, dan elemen penekanan",
        defaultValue: defaults.primary,
        category: "primary",
      }),
      secondaryColor: colorField({
        label: "✨ Warna Sekunder (Secondary)",
        description: "Warna aksen, badge, elemen pendukung, dan tombol sekunder",
        defaultValue: defaults.secondary,
        category: "secondary",
      }),
      bgColor: colorField({
        label: "🏞️ Warna Background (BG)",
        description: "Warna latar belakang utama seluruh halaman landing page",
        defaultValue: defaults.background,
        category: "background",
      }),
      textColor: colorField({
        label: "🖋️ Warna Judul / Heading",
        description: "Warna teks untuk semua judul utama (H1, H2, H3, H4) dan headline bagian",
        defaultValue: defaults.text,
        category: "text",
      }),
      bodyTextColor: colorField({
        label: "📝 Warna Sub-Judul / Paragraf",
        description: "Warna teks untuk sub-judul, deskripsi, paragraf, dan teks pendukung",
        defaultValue: defaults.bodyText,
        category: "text",
      }),
    },
    defaultProps: {
      title: "Instant Page",
      primaryColor: defaults.primary,
      secondaryColor: defaults.secondary,
      bgColor: defaults.background,
      textColor: defaults.text,
      bodyTextColor: defaults.bodyText,
    },
  };
}

const baseRoot = getRootConfig();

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
  const rootConfig = getRootConfig(layoutId);

  if (!bundle) {
    return {
      ...baseConfig,
      root: rootConfig,
    };
  }

  return {
    root: rootConfig,
    categories: bundle.categories,
    components: {
      ...bundle.components,
      ...(bundle.aliases ?? {}),
    },
  };
}

