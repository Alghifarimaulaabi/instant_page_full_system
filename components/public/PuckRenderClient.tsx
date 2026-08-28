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
          :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme {
            --color-sage: ${primary} !important;
            --primary-gold: ${primary} !important;
            --primary-orange: ${primary} !important;
            --ip-primary: ${primary} !important;
            --color-primary: ${primary} !important;
          }
          .btn-primary, .btn-hero-cta, .btn-book-consult, .btn-contact-us, .btn-hero-primary, .btn-view-all {
            background-color: ${primary} !important;
            border-color: ${primary} !important;
          }
        ` : ""}
        ${secondary ? `
          :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme {
            --color-terracotta: ${secondary} !important;
            --primary-gold-light: ${secondary} !important;
            --primary-orange-light: ${secondary} !important;
            --color-sage-light: ${secondary} !important;
            --ip-secondary: ${secondary} !important;
            --color-secondary: ${secondary} !important;
          }
          .btn-secondary, .btn-hero-secondary {
            background-color: ${secondary} !important;
            border-color: ${secondary} !important;
          }
        ` : ""}
        ${background ? `
          :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme, body {
            --color-bg: ${background} !important;
            --bg-cream: ${background} !important;
            --gray-bg: ${background} !important;
            --ip-background: ${background} !important;
            --color-background: ${background} !important;
            background-color: ${background} !important;
          }
        ` : ""}
        ${textColor ? `
          :root, .puck-site-render, .public-page, .petcare-theme, .classic-theme, .vetcare-theme, .anabul-theme {
            --color-dark: ${textColor} !important;
            --text-dark: ${textColor} !important;
            --deep-espresso: ${textColor} !important;
            --dark-brown: ${textColor} !important;
            --ip-foreground: ${textColor} !important;
            --color-text: ${textColor} !important;
          }
          .puck-site-render h1, .puck-site-render h2, .puck-site-render h3, .puck-site-render h4,
          .public-page h1, .public-page h2, .public-page h3, .public-page h4 {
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