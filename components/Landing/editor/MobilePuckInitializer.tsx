"use client";

import { useEffect, useRef } from "react";
import { usePuck } from "@puckeditor/core";

const MOBILE_BREAKPOINT = 640;

/**
 * MobilePuckInitializer — Automatically closes sidebars on mobile initial load
 * and when switching from mobile to desktop viewport, so that the canvas takes
 * 100% of available screen space and Puck layout does not get stuck.
 */
export function MobilePuckInitializer() {
  const { dispatch } = usePuck();
  const initializedRef = useRef(false);
  const previousWidthRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    previousWidthRef.current = window.innerWidth;

    const resetSidebars = () => {
      dispatch({
        type: "setUi",
        ui: {
          leftSideBarVisible: false,
          rightSideBarVisible: false,
        },
      });
    };

    const handleResize = () => {
      const currentWidth = window.innerWidth;
      const wasMobile =
        previousWidthRef.current !== null &&
        previousWidthRef.current < MOBILE_BREAKPOINT;
      const isNowDesktop = currentWidth >= MOBILE_BREAKPOINT;

      if (wasMobile && isNowDesktop) {
        requestAnimationFrame(() => {
          resetSidebars();
        });
      }

      previousWidthRef.current = currentWidth;
    };

    if (!initializedRef.current) {
      initializedRef.current = true;

      if (window.innerWidth < MOBILE_BREAKPOINT) {
        resetSidebars();
      }
    }

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [dispatch]);

  return null;
}

export default MobilePuckInitializer;
