"use client";

import { useEffect } from "react";

interface SiteAnalyticsTrackerProps {
  siteId: string;
}

export default function SiteAnalyticsTracker({ siteId }: SiteAnalyticsTrackerProps) {
  useEffect(() => {
    if (!siteId) return;

    if (typeof window === "undefined") return;

    const trackVisit = () => {
      try {
        const payload = JSON.stringify({
          siteId,
          path: window.location.pathname,
          referrer: document.referrer || null,
          screenWidth: window.innerWidth || null,
        });

        // Use sendBeacon for zero impact on page performance/unload
        if (typeof navigator !== "undefined" && typeof navigator.sendBeacon === "function") {
          const blob = new Blob([payload], { type: "application/json" });
          navigator.sendBeacon("/api/analytics/track", blob);
        } else {
          fetch("/api/analytics/track", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: payload,
            keepalive: true,
          }).catch(() => {
            // Silently ignore any network/tracking error
          });
        }
      } catch {
        // Silently ignore tracking failures
      }
    };

    // Non-blocking: execute after initial paint/idle
    if (typeof window !== "undefined" && "requestIdleCallback" in window) {
      const handle = (window as any).requestIdleCallback(trackVisit, { timeout: 2000 });
      return () => {
        if ("cancelIdleCallback" in window) {
          (window as any).cancelIdleCallback(handle);
        }
      };
    } else {
      const timer = setTimeout(trackVisit, 200);
      return () => clearTimeout(timer);
    }
  }, [siteId]);

  return null;
}
