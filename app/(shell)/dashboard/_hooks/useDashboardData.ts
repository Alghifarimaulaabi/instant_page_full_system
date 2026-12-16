"use client";

import { useState, useMemo, useCallback } from "react";
import { useSession } from "next-auth/react";
import useSWR from "swr";
import { useTranslations } from "next-intl";
import { Site, Lead, ActivityLogItem, ActivePlan } from "../_types";

interface DashboardOverviewData {
  sites: Site[];
  leads: Lead[];
  hasActivePlan?: boolean;
  activePlan: ActivePlan;
}

export function useDashboardData() {
  const t = useTranslations("Dashboard.toasts");
  const { data: session, status } = useSession();

  // Lead filter state
  const [leadStatusFilter, setLeadStatusFilter] = useState("all");
  const [leadSearch, setLeadSearch] = useState("");

  const isAuth = status === "authenticated";

  // SWR for primary dashboard data (sites, leads, subscription plan) in 1 request
  const {
    data: overviewData,
    error: overviewError,
    isLoading: loadingOverview,
    mutate: mutateOverview,
  } = useSWR<DashboardOverviewData>(
    isAuth ? "/api/dashboard/overview" : null,
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  // SWR for activity logs
  const {
    data: logsData,
    isLoading: loadingLogs,
    mutate: mutateLogs,
  } = useSWR<ActivityLogItem[]>(
    isAuth ? "/api/activity-logs" : null,
    {
      revalidateOnFocus: false,
      dedupingInterval: 10000,
    }
  );

  const sites = overviewData?.sites || [];
  const rawLeads = useMemo(() => overviewData?.leads || [], [overviewData?.leads]);
  const activePlan = overviewData?.activePlan || {
    name: "Starter",
    maxSites: 1,
    maxPublishedSites: 1,
  };
  const activityLogs = logsData || [];

  // Filter leads client-side instantaneously without refetching from server
  const leads = useMemo(() => {
    return rawLeads.filter((l) => {
      const matchStatus =
        leadStatusFilter === "all" || l.status === leadStatusFilter;
      const query = leadSearch.toLowerCase().trim();
      const matchSearch =
        !query ||
        (l.name && l.name.toLowerCase().includes(query)) ||
        (l.phone && l.phone.toLowerCase().includes(query)) ||
        (l.site?.title && l.site.title.toLowerCase().includes(query));
      return matchStatus && matchSearch;
    });
  }, [rawLeads, leadStatusFilter, leadSearch]);

  const setSites = (newSites: Site[] | ((prev: Site[]) => Site[])) => {
    mutateOverview(
      (prev) => {
        if (!prev) return prev;
        const updated =
          typeof newSites === "function" ? newSites(prev.sites) : newSites;
        return { ...prev, sites: updated };
      },
      { revalidate: false }
    );
  };

  const setLeads = (newLeads: Lead[] | ((prev: Lead[]) => Lead[])) => {
    mutateOverview(
      (prev) => {
        if (!prev) return prev;
        const updated =
          typeof newLeads === "function" ? newLeads(prev.leads) : newLeads;
        return { ...prev, leads: updated };
      },
      { revalidate: false }
    );
  };

  const fetchSites = useCallback(async () => {
    await mutateOverview();
  }, [mutateOverview]);
  const fetchLeads = useCallback(async () => {
    await mutateOverview();
  }, [mutateOverview]);
  const fetchActivityLogs = useCallback(async () => {
    await mutateLogs();
  }, [mutateLogs]);

  return {
    session,
    status,
    sites,
    setSites,
    leads,
    setLeads,
    activityLogs,
    loading: loadingOverview,
    loadingLogs,
    error: overviewError ? overviewError.message || t("dataLoadFailed") : null,
    activePlan,
    hasActivePlan: overviewData ? (overviewData.hasActivePlan ?? false) : undefined,
    leadStatusFilter,
    setLeadStatusFilter,
    leadSearch,
    setLeadSearch,
    fetchSites,
    fetchLeads,
    fetchActivityLogs,
  };
}
