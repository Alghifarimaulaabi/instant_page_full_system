"use client";

import { useEffect } from "react";

import { getThemeHref, THEME_GOOGLE_FONTS_URL, FONT_AWESOME_CSS_URL, generateCustomThemeCss } from "@/lib/puckeditor/theme-utils";
import { createIframeHeadOrderGuard, ensureThemeAnchorsOrder } from "@/lib/puckeditor/iframe-style-order";

interface UseIframeInteractionsParams {
  iframeDoc?: Document;
  layoutId?: string;
  themeOverrides?: Parameters<typeof generateCustomThemeCss>[0];
}

export function useIframeInteractions({
  iframeDoc,
  layoutId,
  themeOverrides,
}: UseIframeInteractionsParams) {
  // Preconnect and inject Google fonts & the single active theme stylesheet & sync parent Tailwind CSS
  useEffect(() => {
    if (!iframeDoc || !iframeDoc.head) return;
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const activeThemePath = getThemeHref(layoutId);

    const insertBeforeThemeAnchor = (node: Node) => {
      const themeAnchor =
        iframeDoc.getElementById("puck-active-theme-link") ||
        iframeDoc.getElementById("puck-theme-colors-custom") ||
        iframeDoc.getElementById("puck-editor-no-breakpoint");
      if (themeAnchor && themeAnchor.parentNode === iframeDoc.head) {
        iframeDoc.head.insertBefore(node, themeAnchor);
      } else {
        iframeDoc.head.appendChild(node);
      }
    };

    let headOrderGuard: ReturnType<typeof createIframeHeadOrderGuard> | null = null;

    const syncHeadStyles = () => {
      if (typeof window === "undefined" || !window.document || !iframeDoc.head) return;
      const parentHead = window.document.head;
      if (!parentHead) return;

      // Copy link rel="stylesheet" (excluding extraneous parent theme links) before theme styles
      parentHead.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
        const href = link.getAttribute("href");
        if (href && !href.includes("/themes/") && !iframeDoc.querySelector(`link[href="${href}"]`)) {
          const clonedLink = iframeDoc.createElement("link");
          clonedLink.rel = "stylesheet";
          clonedLink.href = href;
          insertBeforeThemeAnchor(clonedLink);
        }
      });

      // Copy style tags (compiled Tailwind CSS in dev / production) before theme styles
      parentHead.querySelectorAll("style").forEach((styleEl, index) => {
        const styleId = styleEl.id || `parent-head-style-${index}`;
        let clonedStyle = iframeDoc.getElementById(styleId) as HTMLStyleElement | null;
        if (!clonedStyle) {
          clonedStyle = iframeDoc.createElement("style");
          clonedStyle.id = styleId;
          insertBeforeThemeAnchor(clonedStyle);
        }
        if (styleEl.textContent && clonedStyle.textContent !== styleEl.textContent) {
          clonedStyle.textContent = styleEl.textContent;
        }
      });

      // Keep active template CSS, custom theme overrides, and editor resets after any
      // mirrored host stylesheets appended asynchronously by Puck's CopyHostStyles.
      if (headOrderGuard) {
        headOrderGuard.reorderSafely();
      } else {
        ensureThemeAnchorsOrder(iframeDoc);
      }
    };

    syncHeadStyles();

    // Observe parent head mutations to catch dynamically loaded Next.js stylesheets
    // and observe iframeDoc.head to re-order safely after Puck's async CopyHostStyles mirrors.
    let observer: MutationObserver | null = null;
    if (typeof window !== "undefined" && window.document?.head && typeof MutationObserver !== "undefined") {
      observer = new MutationObserver(() => syncHeadStyles());
      observer.observe(window.document.head, { childList: true, subtree: true });
    }
    if (iframeDoc.head && typeof MutationObserver !== "undefined") {
      headOrderGuard = createIframeHeadOrderGuard<HTMLElement, HTMLHeadElement>(iframeDoc, (cb) => new MutationObserver(cb));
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
        insertBeforeThemeAnchor(link);
      }
    });

    // 1. Google Fonts and Font Awesome
    [THEME_GOOGLE_FONTS_URL, FONT_AWESOME_CSS_URL].forEach((href) => {
      if (!iframeDoc.querySelector(`link[href="${href}"]`)) {
        const link = iframeDoc.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        insertBeforeThemeAnchor(link);
      }
    });

    // 2. Remove any other theme stylesheets that do not belong to the active template
    iframeDoc.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
      const href = link.getAttribute("href") || "";
      if (href.includes("/themes/") && !href.includes(activeThemePath)) {
        link.remove();
      }
    });

    // 3. Inject ONLY the single active theme stylesheet
    const activeThemeUrl = `${origin}${activeThemePath}`;
    const themeLinkId = "puck-active-theme-link";
    let themeLink = iframeDoc.getElementById(themeLinkId) as HTMLLinkElement | null;
    if (!themeLink) {
      themeLink = iframeDoc.createElement("link");
      themeLink.id = themeLinkId;
      themeLink.rel = "stylesheet";
      iframeDoc.head.appendChild(themeLink);
    }
    if (themeLink.href !== activeThemeUrl) {
      themeLink.href = activeThemeUrl;
    }

    if (headOrderGuard) {
      headOrderGuard.reorderSafely();
    } else {
      ensureThemeAnchorsOrder(iframeDoc);
    }

    return () => {
      if (observer) observer.disconnect();
      if (headOrderGuard) headOrderGuard.dispose();
    };
  }, [iframeDoc, layoutId]);

  // Inject themeOverrides CSS colors dynamically into iframe
  useEffect(() => {
    if (!iframeDoc || !iframeDoc.head) return;

    const id = "puck-theme-colors-custom";
    let style = iframeDoc.getElementById(id) as HTMLStyleElement | null;
    if (!style) {
      style = iframeDoc.createElement("style");
      style.id = id;
      iframeDoc.head.appendChild(style);
      ensureThemeAnchorsOrder(iframeDoc);
    }

    style.textContent = generateCustomThemeCss(themeOverrides, layoutId);
  }, [iframeDoc, themeOverrides, layoutId]);

  // Inject a no-breakpoint override so the editor preview always renders desktop layout
  useEffect(() => {
    if (!iframeDoc || !iframeDoc.head) return;
    const id = "puck-editor-no-breakpoint";
    let style = iframeDoc.getElementById(id) as HTMLStyleElement | null;
    if (!style) {
      style = iframeDoc.createElement("style");
      style.id = id;
      iframeDoc.head.appendChild(style);
      ensureThemeAnchorsOrder(iframeDoc);
    }
    style.textContent = `
      /* Global Editor Reset */
      *, *::before, *::after {
        box-sizing: border-box;
      }
      html, body {
        margin: 0;
        padding: 0;
        -webkit-font-smoothing: antialiased;
        -moz-osx-font-smoothing: grayscale;
      }

      /* Details / summary marker reset */
      details > summary {
        list-style: none !important;
        outline: none !important;
      }
      details > summary::-webkit-details-marker {
        display: none !important;
      }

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
      .puck-site-render .sc-section-header,
      .public-page .sc-section-header,
      .sc-section-header {
        text-align: center !important;
        display: flex !important;
        flex-direction: column !important;
        align-items: center !important;
        justify-content: center !important;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      .puck-site-render .sc-section-title,
      .public-page .sc-section-title,
      .sc-section-title {
        text-align: center !important;
        width: 100% !important;
      }
      .puck-site-render .sc-section-subtitle,
      .public-page .sc-section-subtitle,
      .sc-section-subtitle {
        text-align: center !important;
        width: 100% !important;
        max-width: 38rem !important;
        margin-left: auto !important;
        margin-right: auto !important;
      }
      .puck-site-render .sc-badge,
      .public-page .sc-badge,
      .sc-badge {
        margin-left: auto !important;
        margin-right: auto !important;
      }
      @media (min-width: 768px) {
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
        .puck-site-render .sc-navbar button[aria-label="Toggle mobile menu"],
        .public-page .sc-navbar button[aria-label="Toggle mobile menu"] {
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
        .puck-site-render .lm-about-stats,
        .public-page .lm-about-stats {
          display: grid !important;
          grid-template-columns: repeat(3, 1fr) !important;
          gap: 1.5rem !important;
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
          position: static !important;
          flex-direction: row !important;
        }
        .puck-site-render .lm-navbar .open-booking-modal,
        .public-page .lm-navbar .open-booking-modal {
          display: inline-flex !important;
        }
        .puck-site-render .lm-navbar button[aria-label="Toggle mobile menu"],
        .public-page .lm-navbar button[aria-label="Toggle mobile menu"] {
          display: none !important;
        }
      }

      /* In editor canvas: set default cursor on interactive buttons & links while keeping inline editing */
      a, button, [role="button"], input[type="submit"] {
        cursor: default !important;
      }
      [contenteditable="true"], input:not([type="file"]), textarea {
        cursor: text !important;
        pointer-events: auto !important;
      }
      .inline-image-wrapper, .inline-image-overlay {
        cursor: pointer !important;
        pointer-events: auto !important;
      }
    `;
  }, [iframeDoc]);

  // Intercept all interactive elements (links, buttons, form submissions) inside the editor iframe
  // to completely prevent canvas loop recursion, page reloads, and "confirm leave site" prompts while editing.
  useEffect(() => {
    if (!iframeDoc) return;

    const handleIframeClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      // Always allow native file picker triggers (cross-realm safe: avoid instanceof HTMLInputElement across iframe)
      if (target.tagName === "INPUT" && (target as HTMLInputElement).type === "file") {
        return;
      }

      // 1. ALWAYS prevent navigation for any click on or inside an anchor tag
      const anchor = target.closest("a");
      if (anchor) {
        e.preventDefault();
      }

      // 2. ALWAYS prevent button actions
      const interactiveBtn = target.closest(
        'button, [role="button"], input[type="submit"], input[type="button"], .btn, .open-booking-modal'
      );
      if (interactiveBtn) {
        e.preventDefault();
      }

      // 3. Allow inline editing and input focusing to work without navigation
      if (
        target.closest('[contenteditable="true"]') ||
        target.closest(".inline-image-wrapper") ||
        target.closest(".inline-image-overlay") ||
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA"
      ) {
        return;
      }
    };

    const handleIframeAuxClick = (e: MouseEvent) => {
      // Prevent middle-click navigation
      const target = e.target as HTMLElement;
      if (target?.closest("a, button")) {
        e.preventDefault();
      }
    };

    const handleIframeSubmit = (e: Event) => {
      // Prevent all form submissions in editor iframe to avoid reloading editor inside canvas
      e.preventDefault();
      e.stopPropagation();
    };

    // Attach capture listeners
    iframeDoc.addEventListener("click", handleIframeClick, true);
    iframeDoc.addEventListener("auxclick", handleIframeAuxClick, true);
    iframeDoc.addEventListener("submit", handleIframeSubmit, true);

    // Actively neutralize all <a> tags so browser native link navigation never fires
    const neutralizeLinks = () => {
      iframeDoc.querySelectorAll("a").forEach((link) => {
        if (!link.dataset.puckLinkHandled) {
          link.dataset.puckLinkHandled = "true";
          link.setAttribute("draggable", "false");
          link.onclick = (e) => {
            const clickTarget = e.target as HTMLElement | null;
            if (clickTarget?.tagName === "INPUT" && (clickTarget as HTMLInputElement).type === "file") {
              return true;
            }
            e.preventDefault();
            e.stopPropagation();
            return false;
          };
        }
      });
    };

    neutralizeLinks();
    let linkObserver: MutationObserver | null = null;
    if (iframeDoc.body) {
      linkObserver = new MutationObserver(() => neutralizeLinks());
      linkObserver.observe(iframeDoc.body, { childList: true, subtree: true });
    }

    // Neutralize window.open inside iframe
    const iframeWin = iframeDoc.defaultView;
    if (iframeWin) {
      try {
        Reflect.set(iframeWin, "open", () => null);
      } catch {}
    }

    return () => {
      iframeDoc.removeEventListener("click", handleIframeClick, true);
      iframeDoc.removeEventListener("auxclick", handleIframeAuxClick, true);
      iframeDoc.removeEventListener("submit", handleIframeSubmit, true);
      if (linkObserver) {
        linkObserver.disconnect();
      }
    };
  }, [iframeDoc]);
}
