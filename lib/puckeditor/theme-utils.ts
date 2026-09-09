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
