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
  [key: string]: any;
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
  if (!themeOverrides) return "";

  const primary = themeOverrides.primary || themeOverrides.primaryColor;
  const secondary = themeOverrides.secondary || themeOverrides.secondaryColor;
  const background =
    themeOverrides.background ||
    themeOverrides.bgColor ||
    themeOverrides.backgroundColor;
  const textColor = themeOverrides.text || themeOverrides.textColor;

  if (!primary && !secondary && !background && !textColor) return "";

  const themeSelectors =
    ":root, .puck-site-render, .public-page, .petcare-theme, .anabul-theme, .classic-theme, .vetcare-theme, .smilecare-theme, .lumiere-theme, .mode-theme, .fashion-theme, .readly-theme, .ebook-theme, .webitalk-theme, .webinar-theme";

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
      .sc-cta-box {
        background-color: ${primary};
      }
      .sc-cta-box h2, .sc-cta-box p, .sc-cta-box span:not(.sc-cta-btn-white *) {
        color: #ffffff;
      }
      .sc-cta-btn-white, .sc-cta-btn-white *, .sc-cta-btn-white span {
        background-color: #ffffff;
        color: ${primary};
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

  if (textColor) {
    css += `
      ${themeSelectors} {
        --theme-text: ${textColor};
        --theme-text-muted: color-mix(in srgb, ${textColor} 65%, transparent);
        --theme-text-subtle: color-mix(in srgb, ${textColor} 45%, transparent);
        --theme-border: color-mix(in srgb, ${textColor} 14%, transparent);
        --color-dark: ${textColor};
        --text-dark: ${textColor};
        --color-text: ${textColor};
        --color-muted: color-mix(in srgb, ${textColor} 65%, transparent);
        --text-muted: color-mix(in srgb, ${textColor} 65%, transparent);
        --color-border: color-mix(in srgb, ${textColor} 14%, transparent);
        --ip-foreground: ${textColor};
        --ip-muted: color-mix(in srgb, ${textColor} 65%, transparent);
        --ip-border: color-mix(in srgb, ${textColor} 14%, transparent);

        /* PetCare */
        --color-dark: ${textColor};

        /* Classic */
        --dark-brown: ${textColor};

        /* VetCare */
        --deep-espresso: ${textColor};
        --text-light-muted: color-mix(in srgb, ${textColor} 50%, transparent);

        /* SmileCare */
        --sc-text: ${textColor};
        --sc-text-variant: color-mix(in srgb, ${textColor} 82%, #000);
        --sc-text-muted: color-mix(in srgb, ${textColor} 60%, transparent);

        /* Lumière */
        --lm-text: ${textColor};
        --lm-cream: ${textColor};
        --lm-cream-muted: color-mix(in srgb, ${textColor} 72%, transparent);
        --lm-cream-62: color-mix(in srgb, ${textColor} 62%, transparent);
        --lm-cream-60: color-mix(in srgb, ${textColor} 60%, transparent);
        --lm-cream-50: color-mix(in srgb, ${textColor} 50%, transparent);
        --lm-cream-45: color-mix(in srgb, ${textColor} 45%, transparent);
        --lm-cream-40: color-mix(in srgb, ${textColor} 40%, transparent);
        --lm-cream-30: color-mix(in srgb, ${textColor} 30%, transparent);
        --lm-cream-22: color-mix(in srgb, ${textColor} 22%, transparent);
        --lm-cream-18: color-mix(in srgb, ${textColor} 18%, transparent);
        --lm-cream-16: color-mix(in srgb, ${textColor} 16%, transparent);
        --lm-cream-14: color-mix(in srgb, ${textColor} 14%, transparent);
        --lm-cream-12: color-mix(in srgb, ${textColor} 12%, transparent);
        --lm-cream-10: color-mix(in srgb, ${textColor} 10%, transparent);
        --lm-cream-08: color-mix(in srgb, ${textColor} 8%, transparent);
        --lm-cream-06: color-mix(in srgb, ${textColor} 6%, transparent);
        --lm-cream-04: color-mix(in srgb, ${textColor} 4%, transparent);
        --lm-border: color-mix(in srgb, ${textColor} 14%, transparent);
        --lm-border-strong: color-mix(in srgb, ${textColor} 40%, transparent);

        /* Mode */
        --mode-text: ${textColor};
        --mode-text-muted: color-mix(in srgb, ${textColor} 70%, transparent);
        --mode-text-subtle: color-mix(in srgb, ${textColor} 45%, transparent);
        --mode-border: color-mix(in srgb, ${textColor} 12%, transparent);
        --mode-border-strong: color-mix(in srgb, ${textColor} 28%, transparent);

        /* Readly */
        --rd-text: ${textColor};
        --rd-text-muted: color-mix(in srgb, ${textColor} 65%, transparent);
        --rd-text-subtle: color-mix(in srgb, ${textColor} 45%, transparent);
        --rd-border: color-mix(in srgb, ${textColor} 14%, transparent);

        /* WebiTalk */
        --wb-text: ${textColor};
        --wb-text-muted: color-mix(in srgb, ${textColor} 65%, transparent);
        --wb-text-subtle: color-mix(in srgb, ${textColor} 45%, transparent);
        --wb-border: color-mix(in srgb, ${textColor} 14%, transparent);
      }

      :where(.puck-site-render, .public-page) :where(h1, h2, h3, h4):not(footer *, .sc-footer *, .lm-footer *, .mode-footer *, .wb-footer *, .sc-cta-box *, .cta-box *, .bg-primary *, .bg-slate-900 *, [class*="bg-black"] *, [class*="bg-slate-900"] *, [class*="from-black"] *, .text-white, .text-white *) {
        color: ${textColor};
      }
      .sc-section-title, .lm-section-title, .lm-hero-title, .section-heading, .hero-title-pet, .hero-title-health {
        color: ${textColor};
      }
      .sc-footer h4, .sc-footer strong, .sc-footer .font-bold.text-white, .sc-footer span.text-white {
        color: #f8fafc;
      }
      .sc-footer p, .sc-footer li, .sc-footer a {
        color: #94a3b8;
      }
      .sc-footer a:hover {
        color: #ffffff;
      }
    `;
  }

  return css;
}
