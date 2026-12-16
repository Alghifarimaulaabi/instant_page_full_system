import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { recordAnalyticsEvent } from "@/lib/services/analytics/analytics-service";

// List of known bot / crawler keywords in user agent
const BOT_PATTERNS = [
  "bot",
  "crawler",
  "spider",
  "crawling",
  "googlebot",
  "bingbot",
  "yandex",
  "baiduspider",
  "duckduckbot",
  "facebookexternalhit",
  "twitterbot",
  "rogerbot",
  "linkedinbot",
  "embedly",
  "quora link preview",
  "showyoubot",
  "outbrain",
  "pinterest/0.",
  "developers.google.com/+/web/snippet",
  "slackbot",
  "vkshare",
  "w3c_validator",
  "redditbot",
  "applebot",
  "whatsapp",
  "flipboard",
  "tumblr",
  "bitlybot",
  "skypeuripreview",
  "nuzzel",
  "discordbot",
  "google web preview",
  "headless",
  "phantomjs",
  "lighthouse",
  "uptime",
  "pingdom",
  "curl",
  "wget",
  "python-requests",
  "postman",
];

function isBot(userAgent: string): boolean {
  if (!userAgent) return true;
  const ua = userAgent.toLowerCase();
  return BOT_PATTERNS.some((pattern) => ua.includes(pattern));
}

export async function POST(req: NextRequest) {
  try {
    let body: {
      siteId?: string;
      path?: string;
      referrer?: string;
      utmSource?: string;
      utmMedium?: string;
      utmCampaign?: string;
      utmTerm?: string;
      utmContent?: string;
    } = {};
    try {
      body = await req.json();
    } catch {
      return NextResponse.json({ success: false, reason: "invalid_json" }, { status: 200 });
    }

    const {
      siteId,
      path,
      referrer,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
    } = body;

    if (!siteId || typeof siteId !== "string") {
      return NextResponse.json({ success: false, reason: "missing_site_id" }, { status: 200 });
    }

    const userAgent = req.headers.get("user-agent") || "";
    if (isBot(userAgent)) {
      return NextResponse.json({ success: true, ignored: "bot" }, { status: 200 });
    }

    // Verify site exists and is published
    const site = await prisma.site.findUnique({
      where: { id: siteId },
      select: { id: true, status: true },
    });

    if (!site || site.status !== "published") {
      return NextResponse.json({ success: false, reason: "site_not_published" }, { status: 200 });
    }

    // Determine client IP safely
    const forwardedFor = req.headers.get("x-forwarded-for");
    const ip = forwardedFor
      ? forwardedFor.split(",")[0].trim()
      : req.headers.get("x-real-ip") || req.headers.get("cf-connecting-ip") || "127.0.0.1";

    const { isNewVisitor } = await recordAnalyticsEvent({
      siteId,
      path,
      referrer,
      utmSource,
      utmMedium,
      utmCampaign,
      utmTerm,
      utmContent,
      ip,
      userAgent,
      headers: req.headers,
    });

    return NextResponse.json(
      { success: true, isNewVisitor },
      { status: 200, headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("[ANALYTICS_TRACK_ERROR]", error);
    // Return 200 so background beacon never triggers noisy console errors on client
    return NextResponse.json({ success: false, error: "internal_error" }, { status: 200 });
  }
}
