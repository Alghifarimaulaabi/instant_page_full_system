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
        const searchParams = new URLSearchParams(window.location.search);
        const utmSource = searchParams.get("utm_source");
        const utmMedium = searchParams.get("utm_medium");
        const utmCampaign = searchParams.get("utm_campaign");
        const utmTerm = searchParams.get("utm_term");
        const utmContent = searchParams.get("utm_content");

        const payload = JSON.stringify({
          siteId,
          path: window.location.pathname,
          referrer: document.referrer || null,
          utmSource: utmSource || null,
          utmMedium: utmMedium || null,
          utmCampaign: utmCampaign || null,
          utmTerm: utmTerm || null,
          utmContent: utmContent || null,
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
    const idleWindow = window as Window & {
      requestIdleCallback?: (
        callback: IdleRequestCallback,
        options?: IdleRequestOptions
      ) => number;
      cancelIdleCallback?: (handle: number) => void;
    };

    if (typeof idleWindow.requestIdleCallback === "function") {
      const handle = idleWindow.requestIdleCallback(trackVisit, { timeout: 2000 });
      return () => {
        if (typeof idleWindow.cancelIdleCallback === "function") {
          idleWindow.cancelIdleCallback(handle);
        }
      };
    } else {
      const timer = setTimeout(trackVisit, 200);
      return () => clearTimeout(timer);
    }
  }, [siteId]);

  return null;
}
