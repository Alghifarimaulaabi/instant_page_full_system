"use client";

import React from "react";
import { useIframeInteractions } from "./hooks/useIframeInteractions";
import { getThemeWrapperClasses } from "@/lib/puckeditor/theme-utils";
import InstanPageMark from "@/components/public/InstanPageMark";

interface PuckIframeWrapperProps {
  children: React.ReactNode;
  document?: Document;
  layoutId?: string;
  themeOverrides?: any;
  showBrandingMark?: boolean;
}

/**
 * PuckIframeWrapper — Isolated container for the Puck Editor canvas iframe.
 * Handles font injection, custom theme CSS, desktop breakpoint enforcement,
 * and link-click interception (preventing recursive editor loads inside the canvas).
 */
export function PuckIframeWrapper({
  children,
  document: iframeDoc,
  layoutId,
  themeOverrides,
  showBrandingMark = true,
}: PuckIframeWrapperProps) {
  useIframeInteractions({
    iframeDoc,
    layoutId,
    themeOverrides,
  });

  const activeThemeClass = getThemeWrapperClasses(layoutId);

  return (
    <div
      className={`puck-site-render public-page min-h-screen bg-white ${activeThemeClass}`}
      style={{ minHeight: "100vh", overflow: "visible" }}
    >
      {children}
      {showBrandingMark && <InstanPageMark isEditor variant="floating" />}
    </div>
  );
}

export default PuckIframeWrapper;
