/**
 * Theme & Layout Utilities for Puck Editor and Public Website Rendering
 * Ensures 100% parity between editor canvas and published site across all templates.
 */

export const THEME_GOOGLE_FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Fredoka:wght@300..700&family=Jost:ital,wght@0,300..700;1,400&family=Playfair+Display:ital,wght@0,400..800;1,400..700&family=Plus+Jakarta+Sans:ital,wght@0,300..800;1,300..800&display=swap";

export const FONT_AWESOME_CSS_URL =
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css";

/**
 * Standard Viewports for Puck Editor Canvas:
 * - Desktop defaults to 1280px to render full-width desktop layouts identical to public desktop view.
 * - Tablet provides 768px view.
 * - Mobile provides 375px view.
 */
export const PUCK_VIEWPORTS = [
  { width: 1280, height: "auto" as const, icon: "Monitor" as const, label: "Desktop (1280px)" },
  { width: 768, height: "auto" as const, icon: "Tablet" as const, label: "Tablet (768px)" },
  { width: 375, height: "auto" as const, icon: "Smartphone" as const, label: "Mobile (375px)" },
];

/**
 * Maps a site's layoutId to its canonical theme identifier:
 * - "fashion" -> "mode"
 * - "anabul" -> "petcare"
 * - etc.
 */
export function getCanonicalTheme(layoutId?: string | null): string {
  if (!layoutId) return "smilecare";

  switch (layoutId.toLowerCase()) {
    case "fashion":
    case "mode":
      return "mode";
    case "lumiere":
      return "lumiere";
    case "classic":
    case "klinik-gigi":
      return "classic";
    case "vetcare":
      return "vetcare";
    case "smilecare":
      return "smilecare";
    case "readly":
    case "ebook":
    case "ebook-promo":
      return "readly";
    case "webitalk":
    case "webinar":
    case "webinar-v1":
    case "webinar-conversion":
      return "webitalk";
    case "anabul":
    case "petcare":
    default:
      return "petcare";
  }
}

/**
 * Returns the correct public stylesheet path for a given layoutId.
 * Guarantees zero 404s for alias layouts like 'anabul' and 'fashion'.
 */
export function getThemeHref(layoutId?: string | null): string {
  const canonical = getCanonicalTheme(layoutId);
  return `/themes/${canonical}-theme.css`;
}

/**
 * Returns combined CSS classes for the root wrapper element to satisfy
 * both canonical theme selectors and layoutId-specific selectors.
 */
export function getThemeWrapperClasses(layoutId?: string | null): string {
  const canonical = getCanonicalTheme(layoutId);
  const layoutClass = layoutId ? `${layoutId}-theme` : "";
  const canonicalClass = `${canonical}-theme`;

  if (layoutClass === canonicalClass || !layoutClass) {
    return canonicalClass;
  }
  return `${canonicalClass} ${layoutClass}`;
}

export interface ThemeOverridesInput {
  primary?: string | null;
  primaryColor?: string | null;
  secondary?: string | null;
  secondaryColor?: string | null;
  background?: string | null;
  bgColor?: string | null;
  backgroundColor?: string | null;
  text?: string | null;
  textColor?: string | null;
  heading?: string | null;
  headingColor?: string | null;
  bodyText?: string | null;
  bodyTextColor?: string | null;
  paragraphColor?: string | null;
  subTextColor?: string | null;
  subText?: string | null;
  [key: string]: unknown;
}

/**
 * Generates dynamic CSS rules based on themeOverrides.
 * Shared across both Puck Editor Canvas iframe and Public Published Page.
 * Ensures consistent CSS variables for all 8 templates (Petcare, Classic, Vetcare,
 * Smilecare, Lumiere, Mode, Readly, Webitalk) plus shared theme tokens.
 */
export function generateCustomThemeCss(
  themeOverrides?: ThemeOverridesInput | null,
  layoutId?: string | null
): string {
  void layoutId;
  if (!themeOverrides) return "";

  const primary = themeOverrides.primary || themeOverrides.primaryColor;
  const secondary = themeOverrides.secondary || themeOverrides.secondaryColor;
  const background =
    themeOverrides.background ||
    themeOverrides.bgColor ||
    themeOverrides.backgroundColor;
  const headingColor =
    themeOverrides.heading ||
    themeOverrides.headingColor ||
    themeOverrides.text ||
    themeOverrides.textColor;
  const bodyColor =
    themeOverrides.bodyText ||
    themeOverrides.bodyTextColor ||
    themeOverrides.paragraphColor ||
    themeOverrides.subTextColor ||
    themeOverrides.subText;

  if (!primary && !secondary && !background && !headingColor && !bodyColor) return "";

  const themeSelectors = [
    ":root",
    "html",
    "body",
    ".puck-site-render",
    ".public-page",
    ".petcare-theme",
    ".anabul-theme",
    ".classic-theme",
    ".klinik-gigi-theme",
    ".vetcare-theme",
    ".smilecare-theme",
    ".lumiere-theme",
    ".mode-theme",
    ".fashion-theme",
    ".readly-theme",
    ".ebook-theme",
    ".webitalk-theme",
    ".webinar-theme",
    ".puck-site-render.petcare-theme",
    ".public-page.petcare-theme",
    ".puck-site-render.anabul-theme",
    ".public-page.anabul-theme",
    ".puck-site-render.classic-theme",
    ".public-page.classic-theme",
    ".puck-site-render.klinik-gigi-theme",
    ".public-page.klinik-gigi-theme",
    ".puck-site-render.vetcare-theme",
    ".public-page.vetcare-theme",
    ".puck-site-render.smilecare-theme",
    ".public-page.smilecare-theme",
    ".puck-site-render.lumiere-theme",
    ".public-page.lumiere-theme",
    ".puck-site-render.mode-theme",
    ".public-page.mode-theme",
    ".puck-site-render.fashion-theme",
    ".public-page.fashion-theme",
    ".puck-site-render.readly-theme",
    ".public-page.readly-theme",
    ".puck-site-render.ebook-theme",
    ".public-page.ebook-theme",
    ".puck-site-render.webitalk-theme",
    ".public-page.webitalk-theme",
    ".puck-site-render.webinar-theme",
    ".public-page.webinar-theme",
  ].join(", ");

  let css = "";

  if (primary) {
    css += `
      ${themeSelectors} {
        --theme-primary: ${primary};
        --theme-primary-hover: color-mix(in srgb, ${primary} 85%, #000);
        --theme-primary-active: color-mix(in srgb, ${primary} 70%, #000);
        --theme-primary-light: color-mix(in srgb, ${primary} 12%, transparent);
        --theme-primary-tint: color-mix(in srgb, ${primary} 8%, transparent);
        --theme-primary-glow: color-mix(in srgb, ${primary} 25%, transparent);
        --color-primary: ${primary};
        --ip-primary: ${primary};

        /* PetCare & Anabul */
        --color-sage: ${primary};
        --color-sage-light: color-mix(in srgb, ${primary} 30%, #fff);

        /* Classic / VetPet */
        --primary-gold: ${primary};
        --primary-gold-hover: color-mix(in srgb, ${primary} 85%, #000);
        --primary-gold-light: color-mix(in srgb, ${primary} 20%, #fff);

        /* VetCare */
        --primary-orange: ${primary};
        --primary-orange-dark: color-mix(in srgb, ${primary} 85%, #000);
        --primary-orange-light: color-mix(in srgb, ${primary} 25%, #fff);

        /* SmileCare */
        --sc-primary: ${primary};
        --sc-primary-hover: color-mix(in srgb, ${primary} 85%, #000);
        --sc-primary-active: color-mix(in srgb, ${primary} 70%, #000);
        --sc-primary-light: color-mix(in srgb, ${primary} 12%, transparent);
        --sc-primary-tint: color-mix(in srgb, ${primary} 8%, transparent);
        --sc-border-brand: color-mix(in srgb, ${primary} 20%, transparent);

        /* Lumière */
        --lm-primary: ${primary};
        --lm-gold: ${primary};
        --lm-gold-dark: color-mix(in srgb, ${primary} 85%, #000);
        --lm-gold-12: color-mix(in srgb, ${primary} 12%, transparent);
        --lm-gold-22: color-mix(in srgb, ${primary} 22%, transparent);
        --lm-gold-32: color-mix(in srgb, ${primary} 32%, transparent);
        --lm-gold-50: color-mix(in srgb, ${primary} 50%, transparent);

        /* Mode / Fashion */
        --mode-primary: ${primary};
        --mode-accent: ${primary};
        --mode-accent-dark: color-mix(in srgb, ${primary} 80%, #000);
        --mode-accent-light: color-mix(in srgb, ${primary} 30%, #fff);
        --mode-accent-15: color-mix(in srgb, ${primary} 15%, transparent);
        --mode-accent-25: color-mix(in srgb, ${primary} 25%, transparent);

        /* Readly */
        --rd-primary: ${primary};
        --rd-primary-hover: color-mix(in srgb, ${primary} 85%, #000);
        --rd-primary-active: color-mix(in srgb, ${primary} 70%, #000);
        --rd-primary-light: color-mix(in srgb, ${primary} 8%, transparent);
        --rd-primary-glow: color-mix(in srgb, ${primary} 22%, transparent);
        --rd-primary-border: color-mix(in srgb, ${primary} 20%, transparent);
        --rd-lavender-text: ${primary};

        /* WebiTalk */
        --wb-primary: ${primary};
        --wb-primary-hover: color-mix(in srgb, ${primary} 85%, #000);
        --wb-primary-active: color-mix(in srgb, ${primary} 70%, #000);
        --wb-primary-light: color-mix(in srgb, ${primary} 12%, #fff);
        --wb-primary-glow: color-mix(in srgb, ${primary} 25%, transparent);
        --wb-primary-border: color-mix(in srgb, ${primary} 20%, transparent);
        --wb-electric: ${primary};
        --wb-hero-gradient: linear-gradient(145deg, color-mix(in srgb, ${primary} 80%, #000) 0%, ${primary} 45%, color-mix(in srgb, ${primary} 80%, #fff) 85%, var(--wb-cyan, #38bdf8) 100%);
      }

      .btn-primary, .btn-hero-cta, .btn-book-consult, .btn-contact-us, .btn-hero-primary,
      .btn-view-all, .sc-btn-primary, .lm-btn-gold, .mode-btn-primary, .rd-btn-primary,
      .wb-btn-blue, .btn-terracotta, .btn-primary-orange, .zip-submit-btn, .experience-badge, .logo-paw {
        background-color: ${primary};
        border-color: ${primary};
      }
      .sc-badge, .section-badge, .section-subtitle, .logo-highlight, .lm-eyebrow, .phone-link:hover, .stars {
        color: ${primary};
      }
      .sc-badge {
        background-color: color-mix(in srgb, ${primary} 12%, transparent);
      }
      .puck-site-render .sc-cta-box,
      .public-page .sc-cta-box,
      .sc-cta-box {
        background-color: ${primary};
      }
      .sc-cta-box h2, .sc-cta-box p, .sc-cta-box span:not(.sc-cta-btn-white *) {
        color: #ffffff;
      }
      .puck-site-render .sc-cta-box a.sc-cta-btn-white,
      .public-page .sc-cta-box a.sc-cta-btn-white,
      .puck-site-render .sc-cta-box a.sc-cta-btn-white *,
      .public-page .sc-cta-box a.sc-cta-btn-white *,
      .sc-cta-btn-white, .sc-cta-btn-white *, .sc-cta-btn-white span {
        background-color: #ffffff !important;
        color: ${primary} !important;
      }
      .puck-site-render a.wb-btn-primary,
      .public-page a.wb-btn-primary,
      .puck-site-render a.wb-btn-primary *,
      .public-page a.wb-btn-primary *,
      .wb-btn-primary,
      .wb-btn-primary * {
        background-color: #ffffff !important;
        color: ${primary} !important;
      }
      .puck-site-render a.rd-btn-white svg,
      .public-page a.rd-btn-white svg,
      .rd-btn-white svg {
        color: ${primary} !important;
      }

      .webitalk-theme .text-blue-600, .webinar-theme .text-blue-600,
      .readly-theme .text-indigo-600, .ebook-theme .text-indigo-600 {
        color: ${primary} !important;
      }
      .webitalk-theme .bg-blue-600, .webinar-theme .bg-blue-600,
      .readly-theme .bg-indigo-600, .ebook-theme .bg-indigo-600 {
        background-color: ${primary} !important;
      }
      .webitalk-theme .border-blue-600, .webinar-theme .border-blue-600,
      .readly-theme .border-indigo-600, .ebook-theme .border-indigo-600 {
        border-color: ${primary} !important;
      }
      .webitalk-theme .bg-blue-50, .webinar-theme .bg-blue-50,
      .webitalk-theme .bg-blue-100, .webinar-theme .bg-blue-100,
      .readly-theme .bg-indigo-50, .ebook-theme .bg-indigo-50,
      .readly-theme .bg-indigo-100, .ebook-theme .bg-indigo-100 {
        background-color: color-mix(in srgb, ${primary} 12%, #fff) !important;
      }
    `;
  }

  if (secondary) {
    css += `
      ${themeSelectors} {
        --theme-secondary: ${secondary};
        --theme-secondary-hover: color-mix(in srgb, ${secondary} 85%, #000);
        --theme-secondary-light: color-mix(in srgb, ${secondary} 15%, #fff);
        --theme-accent: ${secondary};
        --color-secondary: ${secondary};
        --color-accent: ${secondary};
        --ip-secondary: ${secondary};
        --ip-accent: ${secondary};

        /* PetCare & Anabul */
        --color-terracotta: ${secondary};
        --color-terracotta-dark: color-mix(in srgb, ${secondary} 85%, #000);

        /* Classic / VetPet */
        --dark-brown: ${secondary};
        --dark-brown-hover: color-mix(in srgb, ${secondary} 85%, #000);

        /* VetCare */
        --deep-espresso: ${secondary};
        --deep-espresso-dark: color-mix(in srgb, ${secondary} 85%, #000);

        /* SmileCare */
        --sc-secondary: ${secondary};
        --sc-secondary-light: color-mix(in srgb, ${secondary} 15%, #fff);

        /* Lumière */
        --lm-secondary: ${secondary};

        /* Mode / Fashion */
        --mode-secondary: ${secondary};

        /* Readly */
        --rd-secondary: ${secondary};
        --rd-secondary-light: color-mix(in srgb, ${secondary} 12%, #fff);
        --rd-lavender-badge: color-mix(in srgb, ${secondary} 12%, #fff);

        /* WebiTalk */
        --wb-secondary: ${secondary};
        --wb-cyan: ${secondary};
        --wb-cyan-light: color-mix(in srgb, ${secondary} 15%, #fff);
      }

      .btn-secondary, .btn-hero-secondary, .sc-btn-secondary, .lm-btn-outline,
      .mode-btn-outline, .rd-btn-secondary, .wb-btn-secondary, .btn-outline {
        border-color: ${secondary};
        color: ${secondary};
      }
    `;
  }

  if (background) {
    css += `
      ${themeSelectors}, body {
        --theme-background: ${background};
        --theme-surface: color-mix(in srgb, ${background} 94%, #fff);
        --color-bg: ${background};
        --color-background: ${background};
        --color-surface: color-mix(in srgb, ${background} 94%, #fff);
        --color-card-bg: color-mix(in srgb, ${background} 94%, #fff);
        --ip-background: ${background};
        --ip-surface: color-mix(in srgb, ${background} 94%, #fff);

        /* PetCare */
        --color-bg: ${background};

        /* Classic */
        --bg-cream: ${background};
        --bg-cream-darker: color-mix(in srgb, ${background} 92%, #000);

        /* VetCare */
        --gray-bg: ${background};

        /* SmileCare */
        --sc-bg: ${background};
        --sc-bg-alt: color-mix(in srgb, ${background} 94%, #000);
        --sc-bg-low: color-mix(in srgb, ${background} 94%, #000);
        --sc-bg-high: color-mix(in srgb, ${background} 88%, #000);
        --sc-card-bg: color-mix(in srgb, ${background} 98%, #fff);

        /* Lumière */
        --lm-bg: ${background};
        --lm-surface: color-mix(in srgb, ${background} 88%, #fff);
        --lm-card: color-mix(in srgb, ${background} 78%, #fff);

        /* Mode */
        --mode-bg: ${background};
        --mode-surface-soft: color-mix(in srgb, ${background} 94%, #1A1918);
        --mode-surface-muted: color-mix(in srgb, ${background} 88%, #1A1918);

        /* Readly */
        --rd-bg: ${background};
        --rd-surface: color-mix(in srgb, ${background} 96%, #4F46E5);
        --rd-surface-soft: color-mix(in srgb, ${background} 92%, #4F46E5);

        /* WebiTalk */
        --wb-bg: ${background};
        --wb-surface: color-mix(in srgb, ${background} 96%, #0B4FD8);
        --wb-surface-soft: color-mix(in srgb, ${background} 92%, #0B4FD8);
        --wb-surface-muted: color-mix(in srgb, ${background} 88%, #0B4FD8);

        background-color: ${background};
      }
    `;
  }

  if (headingColor) {
    css += `
      ${themeSelectors} {
        --theme-heading: ${headingColor};
        --theme-text: ${headingColor};
        --color-dark: ${headingColor};
        --text-dark: ${headingColor};
        --color-text: ${headingColor};
        --ip-foreground: ${headingColor};

        /* PetCare */
        --color-dark: ${headingColor};

        /* Classic & Klinik Gigi */
        --dark-brown: ${headingColor};
        --text-dark: ${headingColor};

        /* VetCare */
        --deep-espresso: ${headingColor};

        /* SmileCare */
        --sc-text: ${headingColor};

        /* Lumière */
        --lm-text: ${headingColor};
        --lm-cream: ${headingColor};

        /* Mode */
        --mode-text: ${headingColor};

        /* Readly */
        --rd-text: ${headingColor};

        /* WebiTalk */
        --wb-text: ${headingColor};
      }

      :where(.puck-site-render, .public-page) :where(h1, h2, h3, h4):not(footer *, .sc-footer *, .lm-footer *, .mode-footer *, .wb-footer *, .sc-cta-box *, .cta-box *, .bg-primary *, .bg-slate-900 *, [class*="bg-black"] *, [class*="bg-slate-900"] *, [class*="from-black"] *, .text-white, .text-white *) {
        color: ${headingColor} !important;
      }
      .sc-section-title, .lm-section-title, .lm-hero-title, .section-heading, .hero-title-pet, .hero-title-health, .service-title, .section-title, .footer-heading, .card-title, .plan-title {
        color: ${headingColor} !important;
      }
    `;
  }

  if (bodyColor) {
    css += `
      ${themeSelectors} {
        --theme-text-body: ${bodyColor};
        --theme-text-muted: ${bodyColor};
        --theme-subtext: ${bodyColor};
        --color-muted: ${bodyColor};
        --text-muted: ${bodyColor};
        --ip-muted: ${bodyColor};

        /* PetCare */
        --color-muted: ${bodyColor};

        /* Classic & Klinik Gigi */
        --text-muted: ${bodyColor};

        /* VetCare */
        --text-light-muted: ${bodyColor};

        /* SmileCare */
        --sc-text-variant: ${bodyColor};
        --sc-text-muted: ${bodyColor};

        /* Lumière */
        --lm-cream-muted: ${bodyColor};
        --lm-cream-62: ${bodyColor};
        --lm-cream-60: ${bodyColor};

        /* Mode */
        --mode-text-muted: ${bodyColor};
        --mode-text-subtle: ${bodyColor};

        /* Readly */
        --rd-text-muted: ${bodyColor};
        --rd-text-subtle: ${bodyColor};

        /* WebiTalk */
        --wb-text-muted: ${bodyColor};
        --wb-text-subtle: ${bodyColor};
      }

      :where(.puck-site-render, .public-page) :where(p, .section-subtitle, .service-desc, .hero-subtitle, .sc-hero-sub, .sc-section-desc, .lm-desc, .rd-desc, .wb-desc, .text-muted):not(footer *, .sc-footer *, .lm-footer *, .mode-footer *, .wb-footer *, .sc-cta-box *, .cta-box *, .bg-primary *, .bg-slate-900 *, [class*="bg-black"] *, [class*="bg-slate-900"] *, [class*="from-black"] *, .text-white, .text-white *) {
        color: ${bodyColor} !important;
      }
      .sc-footer p, .sc-footer li, .sc-footer a {
        color: #94a3b8;
      }
      .sc-footer a:hover {
        color: #ffffff;
      }
    `;
  } else if (headingColor) {
    css += `
      ${themeSelectors} {
        --theme-text-muted: color-mix(in srgb, ${headingColor} 65%, transparent);
        --theme-text-subtle: color-mix(in srgb, ${headingColor} 45%, transparent);
        --theme-border: color-mix(in srgb, ${headingColor} 14%, transparent);
        --color-muted: color-mix(in srgb, ${headingColor} 65%, transparent);
        --text-muted: color-mix(in srgb, ${headingColor} 65%, transparent);
        --color-border: color-mix(in srgb, ${headingColor} 14%, transparent);
        --ip-muted: color-mix(in srgb, ${headingColor} 65%, transparent);
        --ip-border: color-mix(in srgb, ${headingColor} 14%, transparent);

        /* Classic & VetCare & SmileCare Fallbacks */
        --text-muted: color-mix(in srgb, ${headingColor} 65%, transparent);
        --text-light-muted: color-mix(in srgb, ${headingColor} 50%, transparent);
        --sc-text-variant: color-mix(in srgb, ${headingColor} 82%, #000);
        --sc-text-muted: color-mix(in srgb, ${headingColor} 60%, transparent);
        --lm-cream-muted: color-mix(in srgb, ${headingColor} 72%, transparent);
        --mode-text-muted: color-mix(in srgb, ${headingColor} 70%, transparent);
        --rd-text-muted: color-mix(in srgb, ${headingColor} 65%, transparent);
        --wb-text-muted: color-mix(in srgb, ${headingColor} 65%, transparent);
      }
    `;
  }

  return css;
}
