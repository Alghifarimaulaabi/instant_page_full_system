"use client";

import React, { useState, useEffect, useCallback, use, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  ArrowLeft,
  Users,
  Eye,
  TrendingUp,
  Activity,
  BarChart2,
  Clock,
  ExternalLink,
  Globe,
  RefreshCw,
  Sparkles,
  Lock,
  Smartphone,
  Monitor,
  Tablet,
  Search,
  Link2,
  Camera,
  MessageCircle,
  Video,
  Share2,
  MapPin,
  Pencil,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import DashboardShell from "@/components/Layouts/DashboardShell";
import Badge, { BadgeVariant } from "@/components/ui/Badge";
import LoadingState from "@/components/ui/LoadingState";
import EmptyState from "@/components/ui/EmptyState";

type Period = "today" | "7d" | "30d" | "all";
type ChartType = "area" | "line" | "bar";
type MetricFilter = "both" | "visitors" | "views";

interface TimelinePoint {
  date: string;
  label: string;
  views: number;
  visitors: number;
}

interface TrafficSourceItem {
  key: string;
  name: string;
  visitors: number;
  percentage: number;
  color: string;
}

interface RegionItem {
  name: string;
  visitors: number;
  percentage: number;
  color: string;
}

interface DeviceItem {
  name: string;
  percentage: number;
  visitors: number;
  color: string;
}

interface AnalyticsData {
  site: {
    id: string;
    title: string;
    slug: string;
    status: string;
    updatedAt: string;
    createdAt: string;
    customDomain?: {
      domain: string;
      status: string;
    } | null;
  };
  period: string;
  summary: {
    totalViews: number;
    totalVisitors: number;
    todayViews: number;
    todayVisitors: number;
    totalLeads: number;
    conversionRate: number;
    viewsPerVisitor: number;
    bounceRate: number;
    avgDurationSeconds: number;
  };
  timeline: TimelinePoint[];
  trafficSources: TrafficSourceItem[];
  regions: RegionItem[];
  devices: DeviceItem[];
}

interface ChartTooltipEntry {
  dataKey?: string;
  color?: string;
  stroke?: string;
  fill?: string;
  value?: number;
}

interface CustomChartTooltipProps {
  active?: boolean;
  payload?: ChartTooltipEntry[];
  label?: string;
  locale: string;
  headerLabel: string;
  visitorsLabel: string;
  viewsLabel: string;
}

// Custom Glassmorphism Recharts Tooltip
const CustomChartTooltip = ({
  active,
  payload,
  label,
  locale,
  headerLabel,
  visitorsLabel,
  viewsLabel,
}: CustomChartTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[var(--surface)]/95 backdrop-blur-md border border-[var(--line)] rounded-2xl p-3.5 shadow-xl text-xs space-y-2 min-w-[170px] animate-in fade-in zoom-in-95 duration-100">
        <p className="font-extrabold text-[var(--ink)] border-b border-[var(--line)] pb-1.5 flex items-center justify-between">
          <span>{label}</span>
          <span className="text-[10px] font-normal text-[var(--muted)]">{headerLabel}</span>
        </p>
        <div className="space-y-1.5 pt-0.5">
          {payload.map((entry, index: number) => {
            const isVisitor = entry.dataKey === "visitors";
            return (
              <div key={`tooltip-item-${index}`} className="flex items-center justify-between gap-3">
                <span className="flex items-center gap-1.5 text-[var(--muted)] font-medium">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: entry.color || entry.stroke || entry.fill }}
                  />
                  {isVisitor ? visitorsLabel : viewsLabel}
                </span>
                <strong className="text-[var(--ink)] font-black">
                  {(entry.value ?? 0).toLocaleString(locale === "id" ? "id-ID" : "en-US")}
                </strong>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
  return null;
};

// Helper for Traffic Source Icon
const getSourceIcon = (key: string) => {
  switch (key) {
    case "google":
      return <Search className="w-3.5 h-3.5 text-emerald-500" />;
    case "direct":
      return <Link2 className="w-3.5 h-3.5 text-blue-500" />;
    case "instagram":
      return <Camera className="w-3.5 h-3.5 text-pink-500" />;
    case "whatsapp":
      return <MessageCircle className="w-3.5 h-3.5 text-emerald-600" />;
    case "tiktok":
      return <Video className="w-3.5 h-3.5 text-purple-500" />;
    case "facebook":
      return <Share2 className="w-3.5 h-3.5 text-blue-600" />;
    case "youtube":
      return <Video className="w-3.5 h-3.5 text-red-500" />;
    case "twitter":
      return <Share2 className="w-3.5 h-3.5 text-sky-500" />;
    case "linkedin":
      return <Share2 className="w-3.5 h-3.5 text-sky-700" />;
    default:
      return <Share2 className="w-3.5 h-3.5 text-slate-500" />;
  }
};

export default function SiteInsightsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const siteId = resolvedParams.id;
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Dashboard.insights");

  const [period, setPeriod] = useState<Period>("30d");
  const [chartType, setChartType] = useState<ChartType>("area");
  const [metricFilter, setMetricFilter] = useState<MetricFilter>("both");
  const [data, setData] = useState<AnalyticsData | null>(null);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [manualLoading, setManualLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isGated, setIsGated] = useState(false);

  const requestKey = `${siteId}:${period}`;
  const loading = manualLoading || loadedKey !== requestKey;

  const fetchAnalytics = useCallback(async () => {
    setManualLoading(true);
    setError(null);
    setIsGated(false);

    try {
      const res = await fetch(`/api/sites/${siteId}/analytics?period=${period}`);
      const json = await res.json();

      if (res.status === 403 && json.error?.code === "FEATURE_GATED") {
        setIsGated(true);
      } else if (res.ok && json.success) {
        setData(json.data);
      } else {
        setError(json.error?.message || t("loadError"));
      }
    } catch (e) {
      console.error(e);
      setError(t("networkError"));
    } finally {
      setLoadedKey(requestKey);
      setManualLoading(false);
    }
  }, [siteId, period, requestKey, t]);

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/sites/${siteId}/analytics?period=${period}`)
      .then((res) => res.json().then((json) => ({ status: res.status, ok: res.ok, json })))
      .then(({ status, ok, json }) => {
        if (cancelled) return;
        if (status === 403 && json.error?.code === "FEATURE_GATED") {
          setIsGated(true);
          setError(null);
        } else if (ok && json.success) {
          setIsGated(false);
          setError(null);
          setData(json.data);
        } else {
          setIsGated(false);
          setError(json.error?.message || t("loadError"));
        }
      })
      .catch((e) => {
        if (cancelled) return;
        console.error(e);
        setIsGated(false);
        setError(t("networkError"));
      })
      .finally(() => {
        if (!cancelled) setLoadedKey(requestKey);
      });
    return () => {
      cancelled = true;
    };
  }, [siteId, period, requestKey, t]);

  const timeline = data?.timeline;
  const localizedTimeline = useMemo(() => {
    if (!timeline) return [];
    const loc = locale === "id" ? "id-ID" : "en-US";
    return timeline.map((pt) => {
      const parsed = pt.date ? new Date(`${pt.date}T00:00:00Z`) : null;
      const formattedLabel =
        parsed && !Number.isNaN(parsed.getTime())
          ? parsed.toLocaleDateString(loc, {
              day: "numeric",
              month: "short",
              timeZone: "UTC",
            })
          : pt.label;
      return { ...pt, label: formattedLabel };
    });
  }, [timeline, locale]);

  const getLocalizedSourceName = (source: TrafficSourceItem) => {
    switch (source.key) {
      case "google":
        return t("trafficGoogle");
      case "direct":
        return t("trafficDirect");
      case "instagram":
        return t("trafficInstagram");
      case "whatsapp":
        return t("trafficWhatsapp");
      case "tiktok":
        return t("trafficTiktok");
      case "facebook":
        return t("trafficFacebook");
      case "other":
        return t("trafficOther");
      default:
        return source.name;
    }
  };

  const getLocalizedRegionName = (rawName: string) =>
    rawName === "Wilayah Lainnya / Lokal" ? t("otherRegions") : rawName;

  const getLocalizedDeviceName = (idx: number, rawName: string) => {
    const lower = rawName.toLowerCase();
    if (lower.includes("mobile") || idx === 0) return t("mobile");
    if (lower.includes("desktop") || idx === 1) return t("desktop");
    if (lower.includes("tablet") || idx === 2) return t("tablet");
    return rawName;
  };

  const formatDuration = (seconds: number) => {
    if (!seconds) return "0s";
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}m ${secs}s` : `${secs}s`;
  };

  const PERIOD_OPTIONS: { value: Period; label: string }[] = [
    { value: "today", label: t("periodToday") },
    { value: "7d", label: t("period7d") },
    { value: "30d", label: t("period30d") },
    { value: "all", label: t("periodAll") },
  ];

  const CHART_OPTIONS: { value: ChartType; label: string; Icon: React.ElementType }[] = [
    { value: "area", label: t("chartTypeArea"), Icon: Activity },
    { value: "line", label: t("chartTypeLine"), Icon: TrendingUp },
    { value: "bar", label: t("chartTypeBar"), Icon: BarChart2 },
  ];

  const METRIC_OPTIONS: { value: MetricFilter; label: string }[] = [
    { value: "both", label: t("metricBoth") },
    { value: "visitors", label: t("metricVisitors") },
    { value: "views", label: t("metricViews") },
  ];

  const siteUrl = data?.site?.customDomain?.domain
    ? `https://${data.site.customDomain.domain}`
    : data?.site?.slug
    ? `https://instan.page/${data.site.slug}`
    : "#";

  const renderChart = () => {
    if (!data || localizedTimeline.length === 0) return null;

    const commonProps = {
      data: localizedTimeline,
      margin: { top: 10, right: 10, left: -20, bottom: 0 },
    };

    const showVisitors = metricFilter === "both" || metricFilter === "visitors";
    const showViews = metricFilter === "both" || metricFilter === "views";

    const tooltipContent = (
      <CustomChartTooltip
        locale={locale}
        headerLabel={t("trafficTooltipHeader")}
        visitorsLabel={t("tooltipVisitors")}
        viewsLabel={t("tooltipViews")}
      />
    );

    if (chartType === "bar") {
      return (
        <BarChart {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} opacity={0.6} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: "var(--muted)" }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 10, fill: "var(--muted)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={tooltipContent} />
          {showViews && (
            <Bar
              name={t("tooltipViews")}
              dataKey="views"
              fill="#0ea5e9"
              radius={[6, 6, 0, 0]}
              maxBarSize={showVisitors ? 20 : 35}
            />
          )}
          {showVisitors && (
            <Bar
              name={t("tooltipVisitors")}
              dataKey="visitors"
              fill="#10b981"
              radius={[6, 6, 0, 0]}
              maxBarSize={showViews ? 20 : 35}
            />
          )}
        </BarChart>
      );
    }

    if (chartType === "line") {
      return (
        <LineChart {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} opacity={0.6} />
          <XAxis
            dataKey="label"
            tick={{ fontSize: 10, fill: "var(--muted)" }}
            axisLine={false}
            tickLine={false}
            interval="preserveStartEnd"
          />
          <YAxis
            allowDecimals={false}
            tick={{ fontSize: 10, fill: "var(--muted)" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={tooltipContent} />
          {showViews && (
            <Line
              name={t("tooltipViews")}
              type="monotone"
              dataKey="views"
              stroke="#0ea5e9"
              strokeWidth={2.5}
              dot={{ fill: "#0ea5e9", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#0ea5e9" }}
            />
          )}
          {showVisitors && (
            <Line
              name={t("tooltipVisitors")}
              type="monotone"
              dataKey="visitors"
              stroke="#10b981"
              strokeWidth={2.5}
              dot={{ fill: "#10b981", r: 3, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#10b981" }}
            />
          )}
        </LineChart>
      );
    }

    // Default: Area Chart
    return (
      <AreaChart {...commonProps}>
        <defs>
          <linearGradient id="visitorsGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#10b981" stopOpacity={0.25} />
            <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="viewsGradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2} />
            <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} opacity={0.6} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 10, fill: "var(--muted)" }}
          axisLine={false}
          tickLine={false}
          interval="preserveStartEnd"
        />
        <YAxis
          allowDecimals={false}
          tick={{ fontSize: 10, fill: "var(--muted)" }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip content={tooltipContent} />
        {showViews && (
          <Area
            name={t("tooltipViews")}
            type="monotone"
            dataKey="views"
            stroke="#0ea5e9"
            strokeWidth={2.5}
            fill="url(#viewsGradient)"
            dot={{ fill: "#0ea5e9", r: 2.5, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#0ea5e9" }}
          />
        )}
        {showVisitors && (
          <Area
            name={t("tooltipVisitors")}
            type="monotone"
            dataKey="visitors"
            stroke="#10b981"
            strokeWidth={2.5}
            fill="url(#visitorsGradient)"
            dot={{ fill: "#10b981", r: 2.5, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: "#10b981" }}
          />
        )}
      </AreaChart>
    );
  };

  return (
    <DashboardShell activeView="pages">
      <div className="space-y-6 animate-in fade-in duration-200 pb-12">
        {/* TOP HEADER: Back Button & Title */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-5">
          <div className="space-y-1.5">
            <button
              type="button"
              onClick={() => router.push("/dashboard?view=pages")}
              className="inline-flex items-center text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:text-emerald-700 hover:underline transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 mr-1.5" />
              <span>{t("backToPages")}</span>
            </button>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-xl sm:text-2xl md:text-3xl font-black text-[var(--ink)] tracking-tight break-words">
                {data?.site?.title || t("title")}
              </h1>
              {data?.site && (
                <Badge variant={data.site.status as BadgeVariant}>
                  {data.site.status.toUpperCase()}
                </Badge>
              )}
            </div>
            {data?.site && (
              <div className="flex items-center gap-3 text-xs text-[var(--muted)] flex-wrap pt-0.5">
                <a
                  href={siteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="font-mono text-emerald-600 dark:text-emerald-400 hover:underline inline-flex items-center gap-1"
                >
                  <Globe className="w-3.5 h-3.5" />
                  <span>{data.site.customDomain?.domain || `instan.page/${data.site.slug}`}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {t("updatedAt", {
                    date: new Date(data.site.updatedAt).toLocaleDateString(
                      locale === "id" ? "id-ID" : "en-US"
                    ),
                  })}
                </span>
              </div>
            )}
          </div>

          {/* Controls: Period Selector & Refresh */}
          <div className="flex items-center gap-2 self-start sm:self-auto flex-wrap">
            {/* Period Switcher */}
            <div className="flex items-center gap-0.5 sm:gap-1 bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl p-1 shadow-2xs flex-wrap">
              {PERIOD_OPTIONS.map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setPeriod(opt.value)}
                  className={`px-2.5 sm:px-3 py-1.5 text-[10px] sm:text-xs font-bold rounded-lg transition cursor-pointer ${
                    period === opt.value
                      ? "bg-emerald-600 text-white shadow-xs"
                      : "text-[var(--muted)] hover:text-[var(--ink)]"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Refresh Button */}
            <button
              type="button"
              onClick={fetchAnalytics}
              disabled={loading}
              className="p-2 sm:p-2.5 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--line)] transition cursor-pointer shadow-2xs disabled:opacity-50"
              title={t("refresh")}
            >
              <RefreshCw className={`w-3.5 h-3.5 sm:w-4 sm:h-4 ${loading ? "animate-spin text-emerald-500" : ""}`} />
            </button>
          </div>
        </div>

        {/* FEATURE GATED STATE */}
        {isGated ? (
          <div className="p-8 border border-purple-500/20 bg-purple-500/5 rounded-3xl text-center space-y-4 max-w-2xl mx-auto my-8">
            <div className="w-14 h-14 rounded-2xl bg-purple-500/10 text-purple-600 dark:text-purple-400 mx-auto flex items-center justify-center">
              <Lock className="w-7 h-7" />
            </div>
            <div className="space-y-1.5">
              <h3 className="text-lg font-black text-[var(--ink)]">{t("gatedTitle")}</h3>
              <p className="text-xs text-[var(--muted)] max-w-md mx-auto">{t("gatedDesc")}</p>
            </div>
            <Link
              href="/dashboard/billing"
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white font-bold text-xs rounded-xl shadow-xs transition cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>{t("upgradeButton")}</span>
            </Link>
          </div>
        ) : loading && !data ? (
          <LoadingState label={t("loading")} minHeight="min-h-[300px]" />
        ) : error ? (
          <div className="p-4 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-2xl border border-rose-500/20 text-xs font-bold">
            {error}
          </div>
        ) : !data ? (
          <EmptyState title={t("noData")} description={t("noDataDesc")} />
        ) : (
          <>
            {/* 1. TOP KPI METRIC CARDS GRID */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Unique Visitors */}
              <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs flex flex-col justify-between space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--muted)]">{t("visitors")}</span>
                  <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600 dark:text-purple-400">
                    <Users className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <strong className="text-2xl md:text-3xl font-black text-[var(--ink)] block">
                    {data.summary.totalVisitors.toLocaleString(locale === "id" ? "id-ID" : "en-US")}
                  </strong>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11px] text-[var(--muted)]">{t("visitorsSub")}</span>
                    {data.summary.todayVisitors > 0 && (
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 rounded-md">
                        {t("todayBadge", { count: data.summary.todayVisitors })}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Total Views */}
              <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs flex flex-col justify-between space-y-3 relative overflow-hidden group hover:border-sky-500/40 transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--muted)]">{t("views")}</span>
                  <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400">
                    <Eye className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <strong className="text-2xl md:text-3xl font-black text-[var(--ink)] block">
                    {data.summary.totalViews.toLocaleString(locale === "id" ? "id-ID" : "en-US")}
                  </strong>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11px] text-[var(--muted)]">
                      {data.summary.viewsPerVisitor}x {t("viewsPerVisitor")}
                    </span>
                    {data.summary.todayViews > 0 && (
                      <span className="text-[10px] font-bold text-sky-600 bg-sky-500/10 px-1.5 py-0.5 rounded-md">
                        {t("todayBadge", { count: data.summary.todayViews })}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Total Leads & Conversion */}
              <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs flex flex-col justify-between space-y-3 relative overflow-hidden group hover:border-emerald-500/40 transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--muted)]">{t("leads")}</span>
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                    <Zap className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <div className="flex items-baseline gap-2">
                    <strong className="text-2xl md:text-3xl font-black text-[var(--ink)]">
                      {data.summary.totalLeads.toLocaleString(locale === "id" ? "id-ID" : "en-US")}
                    </strong>
                    <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      {t("conversionBadge", { rate: data.summary.conversionRate })}
                    </span>
                  </div>
                  <span className="text-[11px] text-[var(--muted)] block mt-1">{t("leadsSub")}</span>
                </div>
              </div>

              {/* Engagement & Avg Duration */}
              <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs flex flex-col justify-between space-y-3 relative overflow-hidden group hover:border-amber-500/40 transition">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[var(--muted)]">{t("avgDuration")}</span>
                  <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400">
                    <Activity className="w-4 h-4" />
                  </div>
                </div>
                <div>
                  <strong className="text-2xl md:text-3xl font-black text-[var(--ink)] block">
                    {formatDuration(data.summary.avgDurationSeconds)}
                  </strong>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[11px] text-[var(--muted)]">
                      {t("bounceLabel")} <strong>{data.summary.bounceRate}%</strong>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* 2. RECHARTS VISITOR & VIEW TIMELINE CHART */}
            <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] p-5 md:p-6 shadow-xs space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 border-b border-[var(--line)] pb-4">
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-emerald-500" />
                    <span>{t("chartTitle")}</span>
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-0.5">{t("chartSubtitle")}</p>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  {/* Metric Display Switcher */}
                  <div className="flex items-center gap-0.5 sm:gap-1 bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl p-1">
                    {METRIC_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => setMetricFilter(opt.value)}
                        className={`px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-bold rounded-lg transition cursor-pointer ${
                          metricFilter === opt.value
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "text-[var(--muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  {/* Chart Type Switcher */}
                  <div className="flex items-center gap-0.5 sm:gap-1 bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl p-1">
                    {CHART_OPTIONS.map(({ value, label, Icon }) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setChartType(value)}
                        title={label}
                        className={`p-1.5 rounded-lg transition cursor-pointer ${
                          chartType === value
                            ? "bg-emerald-600 text-white shadow-xs"
                            : "text-[var(--muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Chart Canvas */}
              <div className="pt-2">
                {data.timeline.length === 0 || data.timeline.every((d) => d.views === 0 && d.visitors === 0) ? (
                  <div className="h-64 flex flex-col items-center justify-center gap-2 text-center">
                    <Users className="w-8 h-8 text-[var(--muted)] opacity-40" />
                    <p className="text-xs font-semibold text-[var(--muted)]">{t("noData")}</p>
                    <p className="text-[11px] text-[var(--muted)] opacity-70">{t("noDataDesc")}</p>
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={260}>
                    {renderChart()!}
                  </ResponsiveContainer>
                )}
              </div>

              {/* Chart Legend Footer */}
              <div className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap pt-2 border-t border-[var(--line)]/50 text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-emerald-500 shrink-0" />
                  <span className="font-semibold text-[var(--ink)]">{t("visitors")}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-sky-500 shrink-0" />
                  <span className="font-semibold text-[var(--ink)]">{t("views")}</span>
                </div>
              </div>
            </div>

            {/* 3. TRAFFIC SOURCES & GEOGRAPHIC REGIONS BREAKDOWN */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Traffic Sources Panel */}
              <div className="p-5 md:p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-4">
                <div className="border-b border-[var(--line)] pb-3 flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
                      <Share2 className="w-4 h-4 text-emerald-500" />
                      <span>{t("trafficSourcesTitle")}</span>
                    </h3>
                    <p className="text-xs text-[var(--muted)] mt-0.5">{t("trafficSourcesSubtitle")}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink)] font-mono">
                    {t("totalAllUsers", {
                      count: data.summary.totalVisitors.toLocaleString(locale === "id" ? "id-ID" : "en-US"),
                    })}
                  </span>
                </div>

                {data.trafficSources.length === 0 ? (
                  <div className="py-8 text-center text-xs text-[var(--muted)]">
                    {t("noTrafficSources")}
                  </div>
                ) : (
                  <div className="space-y-3.5">
                    {data.trafficSources.map((source) => (
                      <div key={source.key} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2">
                            <div className="p-1 rounded-md bg-[var(--surface-soft)] border border-[var(--line)] shrink-0">
                              {getSourceIcon(source.key)}
                            </div>
                            <span className="font-bold text-[var(--ink)]">{getLocalizedSourceName(source)}</span>
                          </div>
                          <strong className="text-[var(--ink)] font-mono">{source.percentage}%</strong>
                        </div>
                        {/* Meter bar */}
                        <div className="w-full h-2 rounded-full bg-[var(--surface-soft)] overflow-hidden border border-[var(--line)]/50">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.max(source.percentage, 1)}%`,
                              backgroundColor: source.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Geographic Regions Panel */}
              <div className="p-5 md:p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-4">
                <div className="border-b border-[var(--line)] pb-3 flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-sky-500" />
                      <span>{t("regionsTitle")}</span>
                    </h3>
                    <p className="text-xs text-[var(--muted)] mt-0.5">{t("regionsSubtitle")}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink)] font-mono">
                    {t("totalAllUsers", {
                      count: data.summary.totalVisitors.toLocaleString(locale === "id" ? "id-ID" : "en-US"),
                    })}
                  </span>
                </div>

                {data.regions.length === 0 ? (
                  <div className="py-8 text-center text-xs text-[var(--muted)]">
                    {t("noRegions")}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {data.regions.map((region, idx) => (
                      <div key={`region-${idx}`} className="space-y-1.5">
                        <div className="flex items-center justify-between text-xs">
                          <div className="flex items-center gap-2 min-w-0">
                            <span className="w-4 text-[10px] font-bold text-[var(--muted)]">#{idx + 1}</span>
                            <span className="font-bold text-[var(--ink)] truncate">{getLocalizedRegionName(region.name)}</span>
                          </div>
                          <strong className="text-[var(--ink)] font-mono shrink-0">{region.percentage}%</strong>
                        </div>
                        {/* Meter bar */}
                        <div className="w-full h-2 rounded-full bg-[var(--surface-soft)] overflow-hidden border border-[var(--line)]/50">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{
                              width: `${Math.max(region.percentage, 1)}%`,
                              backgroundColor: region.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 4. DEVICE BREAKDOWN & QUICK ACTIONS */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Devices Panel */}
              <div className="p-5 md:p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-4">
                <div className="border-b border-[var(--line)] pb-3 flex items-start justify-between gap-2 flex-wrap">
                  <div>
                    <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-emerald-500" />
                      <span>{t("devicesTitle")}</span>
                    </h3>
                    <p className="text-xs text-[var(--muted)] mt-0.5">{t("devicesSubtitle")}</p>
                  </div>
                  <span className="shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-lg bg-[var(--surface-soft)] border border-[var(--line)] text-[var(--ink)] font-mono">
                    {t("totalAllUsers", {
                      count: data.summary.totalVisitors.toLocaleString(locale === "id" ? "id-ID" : "en-US"),
                    })}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center">
                  {data.devices.map((dev, idx) => {
                    const DevIcon = idx === 0 ? Smartphone : idx === 1 ? Monitor : Tablet;
                    return (
                      <div
                        key={`dev-${idx}`}
                        className="p-2.5 sm:p-3.5 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] flex flex-col items-center justify-between space-y-1.5 sm:space-y-2"
                      >
                        <DevIcon className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--ink)]" />
                        <div>
                          <strong className="text-sm sm:text-base font-black text-[var(--ink)] block">{dev.percentage}%</strong>
                          <span className="text-[9px] sm:text-[10px] font-bold text-[var(--muted)] block truncate">{getLocalizedDeviceName(idx, dev.name)}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Quick Actions Panel */}
              <div className="lg:col-span-2 p-5 md:p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-4 flex flex-col justify-between">
                <div>
                  <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-500" />
                    <span>{t("quickActionsTitle")}</span>
                  </h3>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    {t("quickActionsSubtitle")}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                  <Link
                    href={`/dashboard/sites/${siteId}/leads`}
                    className="p-3 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] hover:bg-emerald-600 hover:text-white text-[var(--ink)] text-xs font-bold transition flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-500 group-hover:text-white transition" />
                    <span>{t("manageLeads", { count: data.summary.totalLeads })}</span>
                  </Link>

                  <Link
                    href={`/editor/${siteId}`}
                    className="p-3 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] hover:bg-emerald-600 hover:text-white text-[var(--ink)] text-xs font-bold transition flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <Pencil className="w-4 h-4 text-sky-500 group-hover:text-white transition" />
                    <span>{t("editInEditor")}</span>
                  </Link>

                  <a
                    href={siteUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-600 hover:text-white text-emerald-700 dark:text-emerald-300 text-xs font-bold transition flex items-center justify-center gap-2 group cursor-pointer"
                  >
                    <ExternalLink className="w-4 h-4 text-emerald-600 dark:text-emerald-400 group-hover:text-white transition" />
                    <span>{t("previewLive")}</span>
                  </a>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </DashboardShell>
  );
}
