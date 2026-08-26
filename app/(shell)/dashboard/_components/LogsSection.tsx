"use client";

import React, { useMemo } from "react";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";
import { ActivityLogItem } from "../_types";
import {
  Activity,
  Globe,
  Rocket,
  Settings,
  Trash2,
  Lock,
  CreditCard,
  Zap,
  Shield,
  Bell,
  Mail,
  RefreshCw,
  User,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

interface LogsSectionProps {
  activityLogs: ActivityLogItem[];
  loadingLogs: boolean;
}

function getActivityIcon(activity: string) {
  const upper = activity.toUpperCase();
  if (upper.includes("PUBLISH") || upper.includes("CREATE_SITE"))
    return <Rocket className="w-4 h-4 text-emerald-600 shrink-0" />;
  if (upper.includes("DELETE_SITE") || upper.includes("DELETE_ACCOUNT"))
    return <Trash2 className="w-4 h-4 text-rose-600 shrink-0" />;
  if (upper.includes("UPDATE") || upper.includes("EDIT"))
    return <Settings className="w-4 h-4 text-amber-600 shrink-0" />;
  if (upper.includes("LOGIN") || upper.includes("PASSWORD"))
    return <Lock className="w-4 h-4 text-purple-600 shrink-0" />;
  if (upper.includes("PAYMENT") || upper.includes("BILLING") || upper.includes("INVOICE"))
    return <CreditCard className="w-4 h-4 text-emerald-600 shrink-0" />;
  if (upper.includes("UPGRADE") || upper.includes("DOWNGRADE"))
    return <Zap className="w-4 h-4 text-indigo-600 shrink-0" />;
  if (upper.includes("EXPORT") || upper.includes("EMAIL"))
    return <Mail className="w-4 h-4 text-sky-600 shrink-0" />;
  if (upper.includes("NOTIF"))
    return <Bell className="w-4 h-4 text-teal-600 shrink-0" />;
  if (upper.includes("MODERAT") || upper.includes("SUSPEND") || upper.includes("SECURITY"))
    return <Shield className="w-4 h-4 text-rose-600 shrink-0" />;
  if (upper.includes("SUCCESS") || upper.includes("COMPLETE"))
    return <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />;
  if (upper.includes("FAILED") || upper.includes("ERROR"))
    return <AlertTriangle className="w-4 h-4 text-rose-600 shrink-0" />;
  if (upper.includes("REFRESH") || upper.includes("SYNC"))
    return <RefreshCw className="w-4 h-4 text-sky-600 shrink-0" />;
  if (upper.includes("PROFILE"))
    return <User className="w-4 h-4 text-purple-600 shrink-0" />;
  if (upper.includes("SITE") || upper.includes("DOMAIN"))
    return <Globe className="w-4 h-4 text-emerald-600 shrink-0" />;
  return <Activity className="w-4 h-4 text-[var(--muted)] shrink-0" />;
}

function getActivityColor(activity: string) {
  const upper = activity.toUpperCase();
  if (
    upper.includes("SUCCESS") ||
    upper.includes("PUBLISH") ||
    upper.includes("CREATE") ||
    upper.includes("COMPLETE")
  ) {
    return {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/25",
      text: "text-emerald-700",
      darkText: "dark:text-emerald-300",
    };
  }
  if (
    upper.includes("FAILED") ||
    upper.includes("DELETE") ||
    upper.includes("ERROR") ||
    upper.includes("SUSPEND") ||
    upper.includes("SECURITY")
  ) {
    return {
      bg: "bg-rose-500/10",
      border: "border-rose-500/25",
      text: "text-rose-700",
      darkText: "dark:text-rose-300",
    };
  }
  if (
    upper.includes("PENDING") ||
    upper.includes("UPDATE") ||
    upper.includes("EDIT") ||
    upper.includes("MODIFY")
  ) {
    return {
      bg: "bg-amber-500/10",
      border: "border-amber-500/25",
      text: "text-amber-700",
      darkText: "dark:text-amber-300",
    };
  }
  return {
    bg: "bg-sky-500/10",
    border: "border-sky-500/25",
    text: "text-sky-700",
    darkText: "dark:text-sky-300",
  };
}

function formatDetails(details: any): string {
  if (!details || typeof details !== "object") return "";
  return Object.entries(details)
    .filter(([_, v]) => v !== null && v !== undefined && v !== "" && v !== false)
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
    .join(" • ");
}

function formatTime(iso: string) {
  const d = new Date(iso);
  return d.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return d.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function LogsSection({ activityLogs, loadingLogs }: LogsSectionProps) {
  const grouped = useMemo(() => {
    const map = new Map<string, typeof activityLogs>();
    for (const log of activityLogs) {
      const key = new Date(log.createdAt).toDateString();
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(log);
    }
    return Array.from(map.entries()).map(([date, logs]) => ({ date, logs }));
  }, [activityLogs]);

  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      <div className="border-b border-[var(--line)] pb-4">
        <h1 className="text-2xl font-black text-[var(--ink)]">Activity Logs</h1>
        <p className="text-xs text-[var(--muted)] mt-0.5">
          Riwayat aktivitas penting pada akun Anda.
        </p>
      </div>

      {loadingLogs ? (
        <LoadingState label="Memuat log aktivitas..." />
      ) : activityLogs.length === 0 ? (
        <EmptyState
          title="Belum ada log aktivitas"
          description="Aktivitas akun akan tercatat di sini."
        />
      ) : (
        <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs overflow-hidden">
          {grouped.map((group) => (
            <div key={group.date}>
              {/* Date separator */}
              <div className="px-5 py-2.5 bg-[var(--surface-soft)]/60 border-b border-[var(--line)]">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-[var(--muted)]">
                  {formatDate(group.logs[0].createdAt)}
                </span>
              </div>
              <div>
                {group.logs.map((log) => {
                  const icon = getActivityIcon(log.activity);
                  const colors = getActivityColor(log.activity);
                  const detailsText = formatDetails(log.details);

                  return (
                    <div
                      key={log.id}
                      className="px-5 py-3 flex items-start gap-3.5 hover:bg-[var(--surface-soft)]/50 transition border-b border-[var(--line)] last:border-b-0"
                    >
                      {/* Icon badge */}
                      <div
                        className={`p-2 rounded-xl border ${colors.bg} ${colors.border} shrink-0`}
                      >
                        {icon}
                      </div>
                      {/* Content */}
                      <div className="flex-1 min-w-0 py-0.5">
                        <div className="flex items-baseline justify-between gap-3">
                          <span
                            className={`text-xs font-extrabold ${colors.text} ${colors.darkText} truncate`}
                          >
                            {log.activity}
                          </span>
                          <span className="text-[10px] text-[var(--muted)] font-mono shrink-0 tabular-nums">
                            {formatTime(log.createdAt)}
                          </span>
                        </div>
                        {detailsText && (
                          <p className="text-[11px] text-[var(--muted)] mt-1 leading-relaxed">
                            {detailsText}
                          </p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
