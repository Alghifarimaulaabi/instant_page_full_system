"use client";

import { useState, useEffect } from "react";
import { useSession } from "next-auth/react";
import { Site, Lead, ActivityLogItem, ActivePlan } from "../_types";

export function useDashboardData() {
  const { data: session, status } = useSession();

  const [sites, setSites] = useState<Site[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadingLogs, setLoadingLogs] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activePlan, setActivePlan] = useState<ActivePlan>({
    name: "Starter",
    maxSites: 1,
    maxPublishedSites: 1,
  });

  // Lead filter state
  const [leadStatusFilter, setLeadStatusFilter] = useState("all");
  const [leadSearch, setLeadSearch] = useState("");

  const fetchSites = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/sites");
      const data = await res.json();
      if (res.ok && data.success) {
        setSites(data.data || []);
      } else {
        setError(data.error?.message || "Gagal memuat daftar situs");
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan koneksi saat memuat situs");
    } finally {
      setLoading(false);
    }
  };

  const fetchLeads = async () => {
    try {
      const query = new URLSearchParams();
      if (leadStatusFilter && leadStatusFilter !== "all")
        query.set("status", leadStatusFilter);
      if (leadSearch) query.set("search", leadSearch);

      const res = await fetch(`/api/leads?${query.toString()}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setLeads(data.data || []);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const fetchActivityLogs = async () => {
    setLoadingLogs(true);
    try {
      const res = await fetch("/api/activity-logs");
      const data = await res.json();
      if (res.ok && data.success) {
        setActivityLogs(data.data || []);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingLogs(false);
    }
  };

  const fetchSubscription = async () => {
    try {
      const res = await fetch("/api/billing/subscription");
      const data = await res.json();
      if (res.ok && data.success && data.data?.plan) {
        setActivePlan({
          name: data.data.plan.name,
          maxSites: data.data.plan.maxSites,
          maxPublishedSites: data.data.plan.maxPublishedSites,
        });
      }
    } catch (err) {
      console.error("Gagal memuat paket langganan:", err);
    }
  };

  useEffect(() => {
    if (status === "authenticated") {
      fetchSites();
      fetchLeads();
      fetchSubscription();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [status]);

  return {
    session,
    status,
    sites,
    setSites,
    leads,
    setLeads,
    activityLogs,
    loading,
    loadingLogs,
    error,
    activePlan,
    leadStatusFilter,
    setLeadStatusFilter,
    leadSearch,
    setLeadSearch,
    fetchSites,
    fetchLeads,
    fetchActivityLogs,
  };
}
