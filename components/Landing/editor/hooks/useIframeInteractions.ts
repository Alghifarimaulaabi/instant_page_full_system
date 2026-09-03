"use client";

import { useEffect } from "react";

interface UseIframeInteractionsParams {
  iframeDoc?: Document;
  layoutId?: string;
  themeOverrides?: any;
}

export function useIframeInteractions({
  iframeDoc,
  layoutId,
  themeOverrides,
}: UseIframeInteractionsParams) {
  // Preconnect and inject Google fonts & active theme stylesheets & sync parent Tailwind CSS
  useEffect(() => {
    if (!iframeDoc) return;
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const activeLayout = layoutId || "petcare";

    // 1. Sync parent stylesheets (including Next.js Tailwind CSS) into iframeDoc
    if (typeof window !== "undefined" && window.document) {
      const parentHead = window.document.head;
      if (parentHead) {
        // Copy link rel="stylesheet"
        parentHead.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
          const href = link.getAttribute("href");
          if (href && !iframeDoc.querySelector(`link[href="${href}"]`)) {
            const clonedLink = iframeDoc.createElement("link");
            clonedLink.rel = "stylesheet";
            clonedLink.href = href;
            iframeDoc.head.appendChild(clonedLink);
          }
        });

        // Copy style tags (compiled Tailwind CSS in dev / production)
        parentHead.querySelectorAll("style").forEach((styleEl, index) => {
          const styleId = styleEl.id || `parent-head-style-${index}`;
          if (!iframeDoc.getElementById(styleId) && styleEl.textContent) {
            const clonedStyle = iframeDoc.createElement("style");
            clonedStyle.id = styleId;
            clonedStyle.textContent = styleEl.textContent;
            iframeDoc.head.appendChild(clonedStyle);
          }
        });
      }
    }

    const preconnects = [
      "https://fonts.googleapis.com",
      "https://fonts.gstatic.com",
    ];
    preconnects.forEach((href) => {
      if (!iframeDoc.querySelector(`link[href="${href}"]`)) {
        const link = iframeDoc.createElement("link");
        link.rel = "preconnect";
        link.href = href;
        if (href.includes("gstatic")) link.crossOrigin = "anonymous";
        iframeDoc.head.appendChild(link);
      }
    });

    const cssFiles = [
      "https://fonts.googleapis.com/css2?family=Dancing+Script:wght@700&family=Fredoka:wght@300..700&family=Plus+Jakarta+Sans:wght@300..800&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Jost:wght@300;400;500;600;700&display=swap",
      "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css",
      `${origin}/themes/${activeLayout}-theme.css`,
      `${origin}/themes/smilecare-theme.css`,
      `${origin}/themes/lumiere-theme.css`,
    ];
    cssFiles.forEach((href) => {
      if (!iframeDoc.querySelector(`link[href="${href}"]`)) {
        const link = iframeDoc.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        iframeDoc.head.appendChild(link);
      }
    });
  }, [iframeDoc, layoutId]);

  // Inject themeOverrides CSS colors dynamically into iframe
  useEffect(() => {
    if (!iframeDoc || !themeOverrides) return;
    const primary = themeOverrides.primary || themeOverrides.primaryColor;
    const secondary = themeOverrides.secondary || themeOverrides.secondaryColor;
    const background = themeOverrides.background || themeOverrides.bgColor || themeOverrides.backgroundColor;
    const textColor = themeOverrides.text || themeOverrides.textColor;

    const id = "puck-theme-colors-custom";
    let style = iframeDoc.getElementById(id) as HTMLStyleElement | null;
    if (!style) {
      style = iframeDoc.createElement("style");
      style.id = id;
      iframeDoc.head.appendChild(style);
    }

    let css = "";
    if (primary) {
      css += `
        :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme {
          --color-sage: ${primary} !important;
          --primary-gold: ${primary} !important;
          --primary-orange: ${primary} !important;
          --ip-primary: ${primary} !important;
          --color-primary: ${primary} !important;
          --sc-primary: ${primary} !important;
          --sc-primary-hover: ${primary} !important;
          --sc-primary-light: ${primary}18 !important;
          --sc-primary-tint: ${primary}14 !important;
          --lm-primary: ${primary} !important;
          --lm-gold: ${primary} !important;
        }
        .btn-primary, .btn-hero-cta, .btn-book-consult, .btn-contact-us, .btn-hero-primary, .btn-view-all, .sc-btn-primary {
          background-color: ${primary} !important;
          border-color: ${primary} !important;
        }
        .sc-badge {
          color: ${primary} !important;
          background-color: ${primary}18 !important;
        }
        .sc-cta-box {
          background-color: ${primary} !important;
        }
        .lm-btn-gold {
          background-color: ${primary} !important;
        }
      `;
    }
    if (secondary) {
      css += `
        :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme {
          --color-terracotta: ${secondary} !important;
          --primary-gold-light: ${secondary} !important;
          --primary-orange-light: ${secondary} !important;
          --color-sage-light: ${secondary} !important;
          --ip-secondary: ${secondary} !important;
          --color-secondary: ${secondary} !important;
          --sc-secondary: ${secondary} !important;
          --sc-secondary-light: ${secondary}26 !important;
          --lm-secondary: ${secondary} !important;
        }
        .btn-secondary, .btn-hero-secondary, .sc-btn-secondary {
          border-color: ${secondary} !important;
        }
      `;
    }
    if (background) {
      css += `
        :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme, body {
          --color-bg: ${background} !important;
          --bg-cream: ${background} !important;
          --gray-bg: ${background} !important;
          --ip-background: ${background} !important;
          --color-background: ${background} !important;
          --sc-bg: ${background} !important;
          --sc-bg-alt: ${background} !important;
          --sc-bg-low: ${background} !important;
          --lm-bg: ${background} !important;
          background-color: ${background} !important;
        }
      `;
    }
    if (textColor) {
      css += `
        :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme {
          --color-dark: ${textColor} !important;
          --text-dark: ${textColor} !important;
          --deep-espresso: ${textColor} !important;
          --dark-brown: ${textColor} !important;
          --ip-foreground: ${textColor} !important;
          --color-text: ${textColor} !important;
          --sc-text: ${textColor} !important;
          --sc-text-variant: ${textColor} !important;
          --lm-text: ${textColor} !important;
          --lm-cream: ${textColor} !important;
        }
        .puck-site-render h1, .puck-site-render h2, .puck-site-render h3, .puck-site-render h4,
        .public-page h1, .public-page h2, .public-page h3, .public-page h4,
        .sc-section-title, .lm-section-title, .lm-hero-title {
          color: ${textColor} !important;
        }
      `;
    }
    style.textContent = css;
  }, [iframeDoc, themeOverrides]);

  // Inject a no-breakpoint override so the editor preview always renders desktop layout
  useEffect(() => {
    if (!iframeDoc) return;
    const id = "puck-editor-no-breakpoint";
    if (iframeDoc.getElementById(id)) return;
    const style = iframeDoc.createElement("style");
    style.id = id;
    style.textContent = `
      /* Editor: keep desktop grid layout — ignore viewport breakpoints */
      .hero-grid { --grid-cols: unset !important; }
      .about-grid-container { --about-grid-cols: unset !important; }
      .about-stats-grid { --about-stats-cols: unset !important; }
      .services-grid { --services-cols: unset !important; }
      .services-cards-grid { --services-cards-cols: unset !important; }
      .why-features-grid { --why-cols: unset !important; }
      .doctors-grid { --doctors-cols: unset !important; }
      .testimonials-grid { --testimonials-cols: unset !important; }
      .custom-columns-grid { --custom-cols: unset !important; }
      .hero-left, .hero-right { text-align: unset !important; align-items: unset !important; }
      .hero-description { text-align: unset !important; }
      .hero-cta-group { justify-content: unset !important; }
      .nav-links { display: flex !important; position: static !important; flex-direction: row !important; }

      /* SmileCare Layout Editor Canvas desktop preservation */
      .puck-site-render .sc-hero-grid,
      .public-page .sc-hero-grid {
        display: grid !important;
        grid-template-columns: 1.2fr 0.8fr !important;
        gap: 2.5rem !important;
        align-items: center !important;
      }
      .puck-site-render .sc-bento-grid,
      .public-page .sc-bento-grid {
        display: grid !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 1.25rem !important;
      }
      .puck-site-render .sc-bento-card-large,
      .public-page .sc-bento-card-large {
        grid-column: span 2 !important;
      }
      .puck-site-render .sc-services-grid,
      .public-page .sc-services-grid {
        display: grid !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 1.25rem !important;
      }
      .puck-site-render .sc-doctors-grid,
      .public-page .sc-doctors-grid {
        display: grid !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 1.5rem !important;
      }
      .puck-site-render .sc-gallery-grid,
      .public-page .sc-gallery-grid {
        display: grid !important;
        grid-template-columns: repeat(4, 1fr) !important;
        gap: 1rem !important;
      }
      .puck-site-render .sc-testi-grid,
      .public-page .sc-testi-grid {
        display: grid !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 1.25rem !important;
      }
      .puck-site-render .sc-footer-grid,
      .public-page .sc-footer-grid {
        display: grid !important;
        grid-template-columns: 1.3fr 1fr 0.9fr 1.1fr !important;
        gap: 2rem !important;
      }
      .puck-site-render .sc-navbar nav,
      .public-page .sc-navbar nav {
        display: flex !important;
      }
      .puck-site-render .sc-navbar .open-booking-modal,
      .public-page .sc-navbar .open-booking-modal {
        display: inline-flex !important;
      }
      .puck-site-render .sc-navbar button,
      .public-page .sc-navbar button {
        display: none !important;
      }

      /* Lumière Layout Editor Canvas desktop preservation */
      .puck-site-render .lm-about-grid,
      .public-page .lm-about-grid {
        display: grid !important;
        grid-template-columns: 0.95fr 1.05fr !important;
        gap: 4.5rem !important;
        align-items: center !important;
      }
      .puck-site-render .lm-menu-grid,
      .public-page .lm-menu-grid {
        display: grid !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 1.6rem !important;
      }
      .puck-site-render .lm-gallery-grid,
      .public-page .lm-gallery-grid {
        display: grid !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 1.2rem !important;
      }
      .puck-site-render .lm-testi-grid,
      .public-page .lm-testi-grid {
        display: grid !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 1.6rem !important;
      }
      .puck-site-render .lm-reservation-info-grid,
      .public-page .lm-reservation-info-grid {
        display: grid !important;
        grid-template-columns: repeat(3, 1fr) !important;
        gap: 1.6rem !important;
      }
      .puck-site-render .lm-footer-grid,
      .public-page .lm-footer-grid {
        display: grid !important;
        grid-template-columns: 1.4fr 0.8fr 1fr !important;
        gap: 3rem !important;
      }
      .puck-site-render .lm-nav-links,
      .public-page .lm-nav-links {
        display: flex !important;
      }
      .puck-site-render .lm-navbar .lm-btn-outline,
      .public-page .lm-navbar .lm-btn-outline {
        display: inline-flex !important;
      }
      .puck-site-render .lm-menu-toggle,
      .public-page .lm-menu-toggle {
        display: none !important;
      }
    `;
    iframeDoc.head.appendChild(style);
  }, [iframeDoc]);

  // Intercept all link clicks inside the editor iframe to prevent nested editor looping
  useEffect(() => {
    if (!iframeDoc) return;

    const handleIframeClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // If clicking inside an active inline text editor, let user edit without opening modal or navigating
      const isEditable = Boolean(
        target.isContentEditable ||
        target.closest("[contenteditable='true']") ||
        target.closest(".puck-inline-text")
      );

      // Check if target or any parent is an anchor or booking CTA
      const anchor = target.closest("a") as HTMLAnchorElement | null;
      const bookingEl = target.closest(
        ".open-booking-modal, .btn-book-now, .btn-hero-cta, .btn-book-consult, [href='#book'], [href='#booking'], [href='#contact-btn']"
      );

      // 1. If clicking a booking CTA and NOT editing text, open the GlobalLeadModal
      if (bookingEl && !isEditable) {
        e.preventDefault();
        e.stopPropagation();
        window.dispatchEvent(new CustomEvent("open-global-lead-modal"));
        return;
      }

      // 2. If it's an anchor tag (or inside one)
      if (anchor) {
        const href = anchor.getAttribute("href");

        // Always prevent default link navigation in the editor canvas!
        e.preventDefault();

        // If not editing text, handle in-page section scrolling
        if (!isEditable && href && href.startsWith("#") && href.length > 1) {
          try {
            const targetSection = iframeDoc.querySelector(href);
            if (targetSection) {
              targetSection.scrollIntoView({ behavior: "smooth" });
            }
          } catch (err) {
            // ignore invalid selectors
          }
        }
      }
    };

    iframeDoc.addEventListener("click", handleIframeClick, true);
    return () => {
      iframeDoc.removeEventListener("click", handleIframeClick, true);
    };
  }, [iframeDoc]);
}
