"use client";

import { useState, useEffect, useRef } from "react";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import {
  TrendingUp,
  Users,
  BarChart2,
  Activity,
  Star,
  MoreVertical,
  Check,
} from "lucide-react";
import { useTranslations } from "next-intl";

type Period = "today" | "week" | "month" | "year";
type ChartType = "area" | "line" | "bar";

interface ChartDataPoint {
  label: string;
  leads: number;
}

interface Summary {
  total: number;
  todayCount: number;
  thisWeekCount: number;
  thisMonthCount: number;
  topSite: { title: string; slug: string; count: number } | null;
}

// Glassmorphic Custom Tooltip
interface TooltipPayloadItem {
  value: number;
  payload: ChartDataPoint;
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
  leadUnit?: string;
}

const CustomTooltip = ({ active, payload, label, leadUnit }: CustomTooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="backdrop-blur-md bg-[var(--surface)]/95 border border-[var(--line)] rounded-xl px-3.5 py-2 shadow-lg text-xs animate-in fade-in zoom-in-95 duration-100">
        <p className="text-[11px] font-medium text-[var(--muted)] mb-0.5">{label}</p>
        <p className="font-extrabold text-emerald-600 dark:text-emerald-400 flex items-center gap-1">
          <span className="text-sm">{payload[0].value}</span>
          <span className="text-[11px] font-normal text-[var(--muted)]">{leadUnit || "lead"}</span>
        </p>
      </div>
    );
  }
  return null;
};

export default function LeadsAnalyticsChart() {
  const t = useTranslations("Dashboard.overview.chart");
  const [period, setPeriod] = useState<Period>("month");
  const [chartType, setChartType] = useState<ChartType>("area");
  const [data, setData] = useState<ChartDataPoint[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [loadedPeriod, setLoadedPeriod] = useState<Period | null>(null);
  const loading = loadedPeriod !== period;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const kebabMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (kebabMenuRef.current && !kebabMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
      }
    };
    if (isMobileMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const PERIOD_OPTIONS: { value: Period; label: string }[] = [
    { value: "today", label: t("today") },
    { value: "week", label: t("week") },
    { value: "month", label: t("month") },
    { value: "year", label: t("year") },
  ];

  const CHART_OPTIONS: { value: ChartType; label: string; Icon: React.ElementType }[] = [
    { value: "area", label: t("area"), Icon: Activity },
    { value: "line", label: t("line"), Icon: TrendingUp },
    { value: "bar", label: t("bar"), Icon: BarChart2 },
  ];

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/analytics/leads?period=${period}`)
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (cancelled) return;
        if (ok && json.data) {
          setData(json.data.chart);
          setSummary(json.data.summary);
        }
      })
      .catch((e) => {
        if (!cancelled) console.error(e);
      })
      .finally(() => {
        if (!cancelled) setLoadedPeriod(period);
      });
    return () => {
      cancelled = true;
    };
  }, [period]);

  const currentPeriodCount =
    period === "today"
      ? summary?.todayCount
      : period === "week"
      ? summary?.thisWeekCount
      : period === "month"
      ? summary?.thisMonthCount
      : summary?.total;

  const renderChart = () => {
    const commonProps = {
      data,
      margin: { top: 8, right: 8, left: -20, bottom: 0 },
    };
    const strokeColor = "#10b981";

    if (chartType === "bar") {
      return (
        <BarChart {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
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
          <Tooltip content={<CustomTooltip leadUnit={t("leadUnit")} />} />
          <Bar
            dataKey="leads"
            fill={strokeColor}
            radius={[6, 6, 0, 0]}
            maxBarSize={36}
          />
        </BarChart>
      );
    }

    if (chartType === "line") {
      return (
        <LineChart {...commonProps}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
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
          <Tooltip content={<CustomTooltip leadUnit={t("leadUnit")} />} />
          <Line
            type="monotone"
            dataKey="leads"
            stroke={strokeColor}
            strokeWidth={2.5}
            dot={{ fill: strokeColor, r: 3, strokeWidth: 0 }}
            activeDot={{ r: 5, fill: strokeColor }}
          />
        </LineChart>
      );
    }

    // Area (default)
    return (
      <AreaChart {...commonProps}>
        <defs>
          <linearGradient id="leadsGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={strokeColor} stopOpacity={0.2} />
            <stop offset="95%" stopColor={strokeColor} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" vertical={false} />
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
        <Tooltip content={<CustomTooltip leadUnit={t("leadUnit")} />} />
        <Area
          type="monotone"
          dataKey="leads"
          stroke={strokeColor}
          strokeWidth={2.5}
          fill="url(#leadsGrad)"
          dot={{ fill: strokeColor, r: 3, strokeWidth: 0 }}
          activeDot={{ r: 5, fill: strokeColor }}
        />
      </AreaChart>
    );
  };

  return (
    <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-2xs">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 flex items-center justify-between gap-3 border-b border-[var(--line)]">
        <div className="min-w-0">
          <h3 className="text-sm font-extrabold text-[var(--ink)] flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-emerald-500 shrink-0" />
            <span className="truncate">{t("title")}</span>
          </h3>
          <p className="text-[11px] text-[var(--muted)] mt-0.5 truncate">
            {t("subtitle")}
          </p>
        </div>

        {/* Desktop Controls (hidden on mobile, visible on sm+) */}
        <div className="hidden sm:flex items-center gap-2">
          {/* Period Switcher */}
          <div className="flex items-center gap-1 bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl p-1">
            {PERIOD_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setPeriod(opt.value)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-lg transition cursor-pointer ${
                  period === opt.value
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Chart Type Switcher */}
          <div className="flex items-center gap-1 bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl p-1">
            {CHART_OPTIONS.map(({ value, label, Icon }) => (
              <button
                key={value}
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

        {/* Mobile Kebab Menu (visible on mobile, hidden on sm+) */}
        <div className="relative sm:hidden shrink-0" ref={kebabMenuRef}>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-label="Filter & Chart Settings"
            aria-expanded={isMobileMenuOpen}
            className={`p-2 rounded-xl border transition-all cursor-pointer flex items-center justify-center ${
              isMobileMenuOpen
                ? "bg-emerald-600 text-white border-emerald-600 shadow-xs"
                : "border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--line)]"
            }`}
          >
            <MoreVertical className="w-4 h-4" />
          </button>

          {/* Dropdown Popover */}
          {isMobileMenuOpen && (
            <div className="absolute right-0 top-full mt-2 w-60 p-3 rounded-2xl bg-[var(--surface)] border border-[var(--line)] shadow-xl z-30 animate-in fade-in zoom-in-95 duration-150">
              {/* Period Section */}
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--muted)] mb-2">
                {t("periodFilter")}
              </div>
              <div className="grid grid-cols-2 gap-1.5 mb-3">
                {PERIOD_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setPeriod(opt.value);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-2.5 py-1.5 text-xs font-bold rounded-xl text-center transition cursor-pointer flex items-center justify-center gap-1.5 ${
                      period === opt.value
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)]"
                    }`}
                  >
                    {period === opt.value && <Check className="w-3 h-3 shrink-0" />}
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>

              <div className="h-px bg-[var(--line)] my-2" />

              {/* Chart Type Section */}
              <div className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--muted)] mb-2">
                {t("chartTypeFilter")}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {CHART_OPTIONS.map(({ value, label, Icon }) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => {
                      setChartType(value);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`flex flex-col items-center justify-center p-2 rounded-xl text-[10px] font-bold transition cursor-pointer gap-1 ${
                      chartType === value
                        ? "bg-emerald-600 text-white shadow-xs"
                        : "text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)]"
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Summary Stat Pills */}
      {summary && (
        <div className="px-5 py-3 flex items-center gap-3 sm:gap-4 flex-wrap border-b border-[var(--line)] bg-[var(--surface-soft)]/40">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-[var(--muted)] font-medium">{t("periodThis")}</span>
            <span className="text-sm font-black text-emerald-600 dark:text-emerald-400">{currentPeriodCount}</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-[var(--line)]" />
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-[var(--muted)] font-medium">{t("todayLabel")}</span>
            <span className="text-sm font-black text-[var(--ink)]">{summary.todayCount}</span>
          </div>
          <div className="hidden sm:block w-px h-4 bg-[var(--line)]" />
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-[var(--muted)] font-medium">{t("totalLabel")}</span>
            <span className="text-sm font-black text-[var(--ink)]">{summary.total}</span>
          </div>
          {summary.topSite && (
            <>
              <div className="hidden sm:block w-px h-4 bg-[var(--line)]" />
              <div className="flex items-center gap-1.5">
                <Star className="w-3 h-3 text-amber-500 shrink-0" />
                <span className="text-[11px] text-[var(--muted)] font-medium">{t("topSite")}</span>
                <span className="text-[11px] font-bold text-[var(--ink)] truncate max-w-[140px]">
                  {summary.topSite.title}
                </span>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-bold shrink-0">({summary.topSite.count})</span>
              </div>
            </>
          )}
        </div>
      )}

      {/* Chart Canvas Area */}
      <div className="px-2 pt-4 pb-3">
        {loading ? (
          <div className="h-52 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2">
              <div className="w-6 h-6 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-xs text-[var(--muted)]">{t("loading")}</span>
            </div>
          </div>
        ) : data.length === 0 || data.every((d) => d.leads === 0) ? (
          <div className="h-52 flex flex-col items-center justify-center gap-2 text-center">
            <Users className="w-8 h-8 text-[var(--muted)] opacity-40" />
            <p className="text-xs font-semibold text-[var(--muted)]">{t("emptyTitle")}</p>
            <p className="text-[11px] text-[var(--muted)] opacity-70">{t("emptyDesc")}</p>
          </div>
        ) : (
          <ResponsiveContainer width="100%" height={210}>
            {renderChart()}
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
}
