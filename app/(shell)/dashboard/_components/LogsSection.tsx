"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";
import { ActivityLogItem } from "../_types";

interface LogsSectionProps {
  activityLogs: ActivityLogItem[];
  loadingLogs: boolean;
}

export default function LogsSection({ activityLogs, loadingLogs }: LogsSectionProps) {
  const t = useTranslations("Dashboard.logs");
  const locale = useLocale();

  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      <div className="border-b border-[var(--line)] pb-4">
        <h1 className="text-2xl font-black text-[var(--ink)]">{t("title")}</h1>
        <p className="text-xs text-[var(--muted)] mt-0.5">
          {t("subtitle")}
        </p>
      </div>

      {loadingLogs ? (
        <LoadingState label={t("loading")} />
      ) : activityLogs.length === 0 ? (
        <EmptyState
          title={t("emptyTitle")}
          description={t("emptyDesc")}
        />
      ) : (
        <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-xs">
          <div className="divide-y divide-[var(--line)] text-xs">
            {activityLogs.map((log) => (
              <div
                key={log.id}
                className="p-4 flex items-center justify-between gap-4 hover:bg-[var(--surface-soft)]/50 transition"
              >
                <div>
                  <strong className="text-[var(--ink)] block font-bold">{log.activity}</strong>
                  <span className="text-[11px] text-[var(--muted)]">
                    {JSON.stringify(log.details || {})}
                  </span>
                </div>
                <span className="text-[10px] text-[var(--muted)] font-mono shrink-0">
                  {new Date(log.createdAt).toLocaleString(locale === "id" ? "id-ID" : "en-US")}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
