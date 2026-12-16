import type { Prisma } from "@/app/generated/prisma/client";
import { prisma } from "@/lib/prisma";
import { getTrafficSourceMeta, detectTrafficSource } from "./traffic-source";
import { resolveGeoLocation } from "./geoip";
import { parseUserAgent } from "./device";
import crypto from "crypto";

export interface TrackEventInput {
  siteId: string;
  path?: string | null;
  referrer?: string | null;
  utmSource?: string | null;
  utmMedium?: string | null;
  utmCampaign?: string | null;
  utmTerm?: string | null;
  utmContent?: string | null;
  ip?: string | null;
  userAgent?: string | null;
  headers?: Headers | Record<string, string | string[] | undefined>;
  eventType?: string;
}

export interface TrafficSourceResult {
  key: string;
  name: string;
  visitors: number;
  percentage: number;
  color: string;
}

export interface RegionResult {
  name: string;
  visitors: number;
  percentage: number;
  color: string;
}

export interface DeviceResult {
  name: string;
  percentage: number;
  visitors: number;
  color: string;
}

const REGION_COLORS = [
  "#10b981", // Emerald
  "#06b6d4", // Cyan
  "#3b82f6", // Blue
  "#8b5cf6", // Purple
  "#f59e0b", // Amber
  "#ec4899", // Pink
  "#14b8a6", // Teal
  "#64748b", // Slate
];

/**
 * Records an analytics event, tracks unique daily visitors, and updates daily rollups.
 */
export async function recordAnalyticsEvent(input: TrackEventInput) {
  const {
    siteId,
    path,
    referrer,
    utmSource,
    utmMedium,
    utmCampaign,
    utmTerm,
    utmContent,
    ip = "127.0.0.1",
    userAgent = "",
    headers,
    eventType = "pageview",
  } = input;

  // 1. Detect Traffic Source
  const detectedSource = detectTrafficSource({
    referrer,
    utmSource,
    utmMedium,
    utmCampaign,
  });

  // 2. Detect Geo Location
  const geo = resolveGeoLocation(ip || "127.0.0.1", headers);

  // 3. Detect Device & Browser
  const device = parseUserAgent(userAgent);

  // 4. Privacy-friendly visitor token (never stores raw IP)
  const today = new Date();
  const todayDateStr = today.toISOString().slice(0, 10);
  const todayMidnight = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate()));
  const salt = process.env.AUTH_SECRET || "instan-analytics-salt";

  const visitorHash = crypto
    .createHash("sha256")
    .update(`${todayDateStr}:${siteId}:${ip}:${userAgent}:${salt}`)
    .digest("hex");

  // 5. Unique Daily Visitor check
  let isNewVisitor = false;
  try {
    await prisma.siteVisitorLog.create({
      data: {
        siteId,
        visitorHash,
      },
    });
    isNewVisitor = true;
  } catch {
    isNewVisitor = false;
  }

  // 6. Atomic Daily Rollup in SiteAnalyticsDaily
  await prisma.siteAnalyticsDaily.upsert({
    where: {
      siteId_date: {
        siteId,
        date: todayMidnight,
      },
    },
    create: {
      siteId,
      date: todayMidnight,
      views: 1,
      visitors: isNewVisitor ? 1 : 0,
    },
    update: {
      views: { increment: 1 },
      ...(isNewVisitor ? { visitors: { increment: 1 } } : {}),
    },
  });

  // 7. Store Detailed Event
  const event = await prisma.siteAnalyticsEvent.create({
    data: {
      siteId,
      visitorHash,
      eventType,
      path: path || null,
      referrer: referrer || null,
      source: detectedSource.source,
      sourceDomain: detectedSource.sourceDomain,
      utmSource: utmSource || null,
      utmMedium: utmMedium || null,
      utmCampaign: utmCampaign || null,
      utmTerm: utmTerm || null,
      utmContent: utmContent || null,
      deviceType: device.deviceType,
      browser: device.browser,
      os: device.os,
      country: geo.country,
      countryName: geo.countryName,
      region: geo.region,
      city: geo.city,
    },
  });

  return { event, isNewVisitor };
}

/**
 * Gets real traffic sources grouped and aggregated from the database.
 */
export async function getTrafficSources(
  siteId: string,
  startDate?: Date,
  endDate?: Date
): Promise<TrafficSourceResult[]> {
  const where: Prisma.SiteAnalyticsEventWhereInput = { siteId };
  if (startDate || endDate) {
    where.createdAt = {
      ...(startDate ? { gte: startDate } : {}),
      ...(endDate ? { lte: endDate } : {}),
    };
  }

  const rawGroups = await prisma.siteAnalyticsEvent.groupBy({
    by: ["source"],
    where,
    _count: {
      id: true,
    },
    orderBy: {
      _count: {
        id: "desc",
      },
    },
  });

  const totalCount = rawGroups.reduce((acc, curr) => acc + curr._count.id, 0);

  if (totalCount === 0) {
    return [];
  }

  return rawGroups.map((group) => {
    const meta = getTrafficSourceMeta(group.source);
    const count = group._count.id;
    const percentage = totalCount > 0 ? Number(((count / totalCount) * 100).toFixed(1)) : 0;

    return {
      key: meta.key,
      name: meta.name,
      visitors: count,
      percentage,
      color: meta.color,
    };
  });
}

/**
 * Gets real geographic breakdown grouped and aggregated from the database.
 */
export async function getGeographicBreakdown(
  siteId: string,
  startDate?: Date,
  endDate?: Date
): Promise<RegionResult[]> {
  const where: Prisma.SiteAnalyticsEventWhereInput = { siteId };
  if (startDate || endDate) {
    where.createdAt = {
      ...(startDate ? { gte: startDate } : {}),
      ...(endDate ? { lte: endDate } : {}),
    };
  }

  const rawGroups = await prisma.siteAnalyticsEvent.groupBy({
    by: ["country", "countryName", "region", "city"],
    where,
    _count: {
      id: true,
    },
  });

  const totalCount = rawGroups.reduce((acc, curr) => acc + curr._count.id, 0);

  if (totalCount === 0) {
    return [];
  }

  // Aggregate into formatted region labels
  const regionMap = new Map<string, number>();

  for (const item of rawGroups) {
    let label = "Wilayah Lainnya / Lokal";

    if (item.region && item.city) {
      label = `${item.region} (${item.city})`;
    } else if (item.region) {
      label = item.region;
    } else if (item.city) {
      label = item.countryName ? `${item.countryName} (${item.city})` : item.city;
    } else if (item.countryName) {
      label = item.countryName;
    } else if (item.country) {
      label = item.country;
    }

    const currentCount = regionMap.get(label) || 0;
    regionMap.set(label, currentCount + item._count.id);
  }

  // Sort descending
  const sortedRegions = Array.from(regionMap.entries())
    .map(([name, count]) => ({
      name,
      visitors: count,
      percentage: totalCount > 0 ? Number(((count / totalCount) * 100).toFixed(1)) : 0,
    }))
    .sort((a, b) => b.visitors - a.visitors);

  // Assign colors
  return sortedRegions.map((item, idx) => ({
    ...item,
    color: REGION_COLORS[idx % REGION_COLORS.length],
  }));
}

/**
 * Gets real device contribution breakdown grouped and aggregated from the database.
 */
export async function getDeviceContribution(
  siteId: string,
  startDate?: Date,
  endDate?: Date
): Promise<DeviceResult[]> {
  const where: Prisma.SiteAnalyticsEventWhereInput = { siteId };
  if (startDate || endDate) {
    where.createdAt = {
      ...(startDate ? { gte: startDate } : {}),
      ...(endDate ? { lte: endDate } : {}),
    };
  }

  const rawGroups = await prisma.siteAnalyticsEvent.groupBy({
    by: ["deviceType"],
    where,
    _count: {
      id: true,
    },
  });

  const countMap: Record<string, number> = {
    mobile: 0,
    desktop: 0,
    tablet: 0,
  };

  let totalCount = 0;
  for (const group of rawGroups) {
    const key = group.deviceType?.toLowerCase() || "desktop";
    if (key in countMap) {
      countMap[key] += group._count.id;
    } else {
      countMap.desktop += group._count.id;
    }
    totalCount += group._count.id;
  }

  return [
    {
      name: "Mobile / Smartphone",
      percentage: totalCount > 0 ? Number(((countMap.mobile / totalCount) * 100).toFixed(1)) : 0,
      visitors: countMap.mobile,
      color: "#10b981",
    },
    {
      name: "Desktop / PC",
      percentage: totalCount > 0 ? Number(((countMap.desktop / totalCount) * 100).toFixed(1)) : 0,
      visitors: countMap.desktop,
      color: "#3b82f6",
    },
    {
      name: "Tablet",
      percentage: totalCount > 0 ? Number(((countMap.tablet / totalCount) * 100).toFixed(1)) : 0,
      visitors: countMap.tablet,
      color: "#f59e0b",
    },
  ];
}
