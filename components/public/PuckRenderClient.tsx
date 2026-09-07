"use client";

import React, { useMemo } from "react";

import { Render } from "@puckeditor/core";
import type { Data } from "@puckeditor/core";
import { getConfig } from "@/lib/puckeditor/config";
import "@puckeditor/core/dist/index.css";
interface PuckRenderClientProps {
  data: Data;
  layoutId?: string;
  themeOverrides?: any;
}

export default function PuckRenderClient({ data, layoutId, themeOverrides }: PuckRenderClientProps) {
  const config = useMemo(() => getConfig(layoutId), [layoutId]);

  const rootProps = data?.root?.props as any;
  const primary =
    themeOverrides?.primary ||
    themeOverrides?.primaryColor ||
    rootProps?.primaryColor;
  const secondary =
    themeOverrides?.secondary ||
    themeOverrides?.secondaryColor ||
    rootProps?.secondaryColor;
  const background =
    themeOverrides?.background ||
    themeOverrides?.bgColor ||
    themeOverrides?.backgroundColor ||
    rootProps?.bgColor ||
    rootProps?.backgroundColor;
  const textColor =
    themeOverrides?.text ||
    themeOverrides?.textColor ||
    rootProps?.textColor ||
    rootProps?.text;

  if (!data || !data.content) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-gray-50 text-gray-500 text-sm">
        Situs ini belum memiliki konten untuk ditampilkan.
      </div>
    );
  }

  // Hydrate content props with defaultProps from config
  const hydratedContent = data.content.map((item) => {
    const componentConfig = config.components[item.type];
    if (componentConfig && componentConfig.defaultProps) {
      return {
        ...item,
        props: {
          ...componentConfig.defaultProps,
          ...item.props,
        },
      };
    }
    return item;
  });

  const hydratedData = {
    ...data,
    content: hydratedContent,
  };

  return (
    <>
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
      />
      {layoutId === "smilecare" && (
        <link rel="stylesheet" href="/themes/smilecare-theme.css" />
      )}
      {layoutId === "lumiere" && (
        <link rel="stylesheet" href="/themes/lumiere-theme.css" />
      )}
      {(layoutId === "mode" || layoutId === "fashion") && (
        <link rel="stylesheet" href="/themes/mode-theme.css" />
      )}
      <style>{`
        /* Protect theme styles from globals.css overrides on published pages — only for VetCare */
        .public-page.vetcare-theme .navbar {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          margin-top: 0 !important;
          padding-top: 22px !important;
          padding-bottom: 22px !important;
          min-height: auto !important;
          backdrop-filter: none !important;
          position: fixed !important;
          max-width: 100% !important;
          width: 100% !important;
        }
        .public-page.vetcare-theme .navbar.scrolled {
          background: var(--glass-bg-dark) !important;
          backdrop-filter: var(--glass-blur) !important;
          border-bottom: 1px solid var(--glass-border) !important;
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15) !important;
          padding-top: 14px !important;
          padding-bottom: 14px !important;
        }
        .public-page.vetcare-theme .logo {
          color: var(--white-clean) !important;
        }
        .public-page.vetcare-theme .nav-link {
          color: rgba(255, 255, 255, 0.85) !important;
        }
        .public-page.vetcare-theme .nav-link:hover,
        .public-page.vetcare-theme .nav-link.active {
          color: var(--white-clean) !important;
          background: rgba(255, 255, 255, 0.2) !important;
        }
        .public-page.vetcare-theme .btn-book-consult {
          color: var(--text-dark) !important;
          background: var(--white-clean) !important;
        }
        .public-page.vetcare-theme .btn-book-consult:hover {
          color: var(--text-dark) !important;
          background: var(--white-clean) !important;
        }
        .public-page.vetcare-theme .btn-contact-us {
          background-color: var(--white-clean) !important;
          color: var(--text-dark) !important;
        }
        ${primary ? `
          :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme, .mode-theme {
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
            --lm-gold-12: color-mix(in srgb, ${primary} 12%, transparent) !important;
            --lm-gold-22: color-mix(in srgb, ${primary} 22%, transparent) !important;
            --lm-gold-32: color-mix(in srgb, ${primary} 32%, transparent) !important;
            --lm-gold-50: color-mix(in srgb, ${primary} 50%, transparent) !important;
            --mode-primary: ${primary} !important;
            --mode-accent: ${primary} !important;
            --mode-accent-dark: color-mix(in srgb, ${primary} 80%, #000) !important;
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
        ` : ""}
        ${secondary ? `
          :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme, .mode-theme {
            --color-terracotta: ${secondary} !important;
            --primary-gold-light: ${secondary} !important;
            --primary-orange-light: ${secondary} !important;
            --color-sage-light: ${secondary} !important;
            --ip-secondary: ${secondary} !important;
            --color-secondary: ${secondary} !important;
            --sc-secondary: ${secondary} !important;
            --sc-secondary-light: ${secondary}26 !important;
            --lm-secondary: ${secondary} !important;
            --mode-secondary: ${secondary} !important;
          }
          .btn-secondary, .btn-hero-secondary, .sc-btn-secondary {
            border-color: ${secondary} !important;
          }
        ` : ""}
        ${background ? `
          :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme, .mode-theme, body {
            --color-bg: ${background} !important;
            --bg-cream: ${background} !important;
            --gray-bg: ${background} !important;
            --ip-background: ${background} !important;
            --color-background: ${background} !important;
            --sc-bg: ${background} !important;
            --sc-bg-alt: ${background} !important;
            --sc-bg-low: ${background} !important;
            --lm-bg: ${background} !important;
            --lm-surface: color-mix(in srgb, ${background} 88%, #000) !important;
            --lm-card: color-mix(in srgb, ${background} 78%, #000) !important;
            --mode-bg: ${background} !important;
            --mode-surface-soft: color-mix(in srgb, ${background} 94%, #1A1918) !important;
            background-color: ${background} !important;
          }
        ` : ""}
        ${textColor ? `
          :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, .smilecare-theme, .lumiere-theme, .mode-theme {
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
            --mode-text: ${textColor} !important;
            --mode-text-muted: color-mix(in srgb, ${textColor} 65%, transparent) !important;
            --lm-cream-muted: color-mix(in srgb, ${textColor} 72%, transparent) !important;
            --lm-cream-62: color-mix(in srgb, ${textColor} 62%, transparent) !important;
            --lm-cream-60: color-mix(in srgb, ${textColor} 60%, transparent) !important;
            --lm-cream-50: color-mix(in srgb, ${textColor} 50%, transparent) !important;
            --lm-cream-45: color-mix(in srgb, ${textColor} 45%, transparent) !important;
            --lm-cream-40: color-mix(in srgb, ${textColor} 40%, transparent) !important;
            --lm-cream-30: color-mix(in srgb, ${textColor} 30%, transparent) !important;
            --lm-cream-22: color-mix(in srgb, ${textColor} 22%, transparent) !important;
            --lm-cream-18: color-mix(in srgb, ${textColor} 18%, transparent) !important;
            --lm-cream-16: color-mix(in srgb, ${textColor} 16%, transparent) !important;
            --lm-cream-14: color-mix(in srgb, ${textColor} 14%, transparent) !important;
            --lm-cream-12: color-mix(in srgb, ${textColor} 12%, transparent) !important;
            --lm-cream-10: color-mix(in srgb, ${textColor} 10%, transparent) !important;
            --lm-cream-08: color-mix(in srgb, ${textColor} 8%, transparent) !important;
            --lm-cream-06: color-mix(in srgb, ${textColor} 6%, transparent) !important;
            --lm-cream-04: color-mix(in srgb, ${textColor} 4%, transparent) !important;
            --lm-border: color-mix(in srgb, ${textColor} 12%, transparent) !important;
            --lm-border-strong: color-mix(in srgb, ${textColor} 40%, transparent) !important;
          }
          .puck-site-render h1, .puck-site-render h2, .puck-site-render h3, .puck-site-render h4,
          .public-page h1, .public-page h2, .public-page h3, .public-page h4,
          .sc-section-title, .lm-section-title, .lm-hero-title {
            color: ${textColor} !important;
          }
        ` : ""}
      `}</style>
      <div className={`puck-site-render public-page min-h-screen bg-white ${layoutId}-theme`}>
        <Render config={config} data={hydratedData} />
      </div>
    </>
  );
}