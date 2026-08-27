"use client";

import { useEffect, useRef } from "react";
import { usePuck } from "@puckeditor/core";

/**
 * MobilePuckInitializer — Automatically closes sidebars on mobile initial load
 * so that the canvas takes 100% of available screen space.
 */
export function MobilePuckInitializer() {
  const { dispatch } = usePuck();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (initializedRef.current) return;
    initializedRef.current = true;

    if (typeof window !== "undefined" && window.innerWidth < 640) {
      dispatch({
        type: "setUi",
        ui: {
          leftSideBarVisible: false,
          rightSideBarVisible: false,
        },
      });
    }
  }, [dispatch]);

  return null;
}

export default MobilePuckInitializer;
