import { UAParser } from "ua-parser-js";

export interface ParsedDeviceInfo {
  deviceType: "mobile" | "desktop" | "tablet";
  browser: string | null;
  os: string | null;
}

/**
 * Parses User-Agent string to detect device type (mobile, desktop, tablet), browser, and OS.
 */
export function parseUserAgent(userAgent?: string | null): ParsedDeviceInfo {
  if (!userAgent || typeof userAgent !== "string" || userAgent.trim() === "") {
    return {
      deviceType: "desktop",
      browser: null,
      os: null,
    };
  }

  const parser = new UAParser(userAgent);
  const result = parser.getResult();

  // Determine device type
  let deviceType: "mobile" | "desktop" | "tablet" = "desktop";
  const rawType = result.device.type?.toLowerCase();

  if (rawType === "mobile" || rawType === "wearable" || rawType === "embedded") {
    deviceType = "mobile";
  } else if (rawType === "tablet") {
    deviceType = "tablet";
  } else {
    // Additional heuristics for mobile/tablet if type was undefined
    const ua = userAgent.toLowerCase();
    if (ua.includes("ipad") || (ua.includes("android") && !ua.includes("mobile"))) {
      deviceType = "tablet";
    } else if (ua.includes("mobi") || ua.includes("iphone") || ua.includes("android")) {
      deviceType = "mobile";
    } else {
      deviceType = "desktop";
    }
  }

  const browser = result.browser.name || null;
  const os = result.os.name || null;

  return {
    deviceType,
    browser,
    os,
  };
}
