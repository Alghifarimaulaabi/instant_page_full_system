"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Globe,
  Users,
  LayoutTemplate,
  CreditCard,
  Settings,
  Activity,
  Plus,
  Search,
  Filter,
  Eye,
  Pencil,
  Trash2,
  Copy,
  Archive,
  Download,
  MessageSquare,
  Zap,
  CheckCircle2,
  AlertCircle,
  Clock,
  Sparkles,
  ExternalLink,
  Loader2,
  Shield,
  Square,
  Rocket,
  AlertTriangle,
  RefreshCw,
  SlidersHorizontal,
  ChevronRight,
  MoreVertical,
  Check,
  X,
  Lock,
  UserCheck,
  FileSpreadsheet,
  FileText,
  Mail,
  Bell,
  BellOff,
  UserX,
} from "lucide-react";

import DashboardShell from "@/components/Layouts/DashboardShell";
import PublishModal from "@/components/Landing/editor/PublishModal";
import UnpublishModal from "@/components/Landing/editor/UnpublishModal";
import SiteSettingsModal from "@/components/Landing/editor/SiteSettingsModal";
import Modal from "@/components/ui/Modal";
import Badge, { BadgeVariant } from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";
import Toast from "@/components/ui/Toast";

interface Site {
  id: string;
  slug: string;
  title: string;
  status: string;
  businessTypeId: string;
  layoutId: string;
  themeId: string;
  publishedAt?: string | null;
  createdAt: string;
  updatedAt: string;
  seoTitle?: string | null;
  seoDescription?: string | null;
  seoKeywords?: string | null;
  seoOgImage?: string | null;
  socialWhatsapp?: string | null;
  socialInstagram?: string | null;
}

interface Lead {
  id: string;
  siteId: string;
  name?: string | null;
  phone?: string | null;
  message?: string | null;
  status: string;
  createdAt: string;
  site?: {
    title: string;
    slug: string;
  };
}

interface ActivityLogItem {
  id: string;
  activity: string;
  details?: any;
  createdAt: string;
}

export default function DashboardPage() {
  const router = useRouter();
  const { data: session, status } = useSession();

  // Active View Tab State
  const [activeView, setActiveView] = useState<
    "overview" | "pages" | "leads" | "templates" | "billing" | "settings" | "logs"
  >("overview");

  // Core Data States
  const [sites, setSites] = useState<Site[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter States
  const [pageFilter, setPageFilter] = useState("all");
  const [pageSearch, setPageSearch] = useState("");
  const [pageSort, setPageSort] = useState("updated");

  // Lead Filter States
  const [leadSearch, setLeadSearch] = useState("");
  const [leadStatusFilter, setLeadStatusFilter] = useState("all");

  // Activity Logs
  const [activityLogs, setActivityLogs] = useState<ActivityLogItem[]>([]);
  const [loadingLogs, setLoadingLogs] = useState(false);

  // Modals
  const [siteToPublish, setSiteToPublish] = useState<Site | null>(null);
  const [siteToUnpublish, setSiteToUnpublish] = useState<Site | null>(null);
  const [siteToDelete, setSiteToDelete] = useState<Site | null>(null);
  const [siteToSettings, setSiteToSettings] = useState<Site | null>(null);
  const [siteToDuplicate, setSiteToDuplicate] = useState<Site | null>(null);
  const [siteToArchive, setSiteToArchive] = useState<Site | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isDeleteAccountModalOpen, setIsDeleteAccountModalOpen] = useState(false);

  // New Site Form
  const [newTitle, setNewTitle] = useState("");
  const [newBusinessType, setNewBusinessType] = useState("klinik-gigi");
  const [newLayout, setNewLayout] = useState("classic");
  const [newTheme, setNewTheme] = useState("forest");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  // Duplicate & Action Loading States
  const [actionLoading, setActionLoading] = useState(false);

  // Settings Form States
  const [profileName, setProfileName] = useState("");
  const [profileEmail, setProfileEmail] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [settingsStatus, setSettingsStatus] = useState<string | null>(null);
  const [settingsLoading, setSettingsLoading] = useState(false);
  const [leadNotifEnabled, setLeadNotifEnabled] = useState(true);
  const [notifToggleLoading, setNotifToggleLoading] = useState(false);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  // Subscription Plan State
  const [activePlan, setActivePlan] = useState<{
    name: string;
    maxSites: number;
    maxPublishedSites: number;
  }>({ name: "Starter", maxSites: 1, maxPublishedSites: 1 });

  // Fetch Sites Data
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

  // Fetch Activity Logs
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

  const fetchLeads = async () => {
    try {
      const query = new URLSearchParams();
      if (leadStatusFilter && leadStatusFilter !== "all") query.set("status", leadStatusFilter);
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

  const updateLeadStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setLeads((prev) => prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l)));
        showToast("Status prospek berhasil diperbarui!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Yakin ingin menghapus prospek ini secara permanen?")) return;
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== id));
        showToast("Prospek berhasil dihapus");
      }
    } catch (err) {
      console.error(err);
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
      if (session?.user) {
        setProfileName(session.user.name || "");
        setProfileEmail(session.user.email || "");
      }
      fetch("/api/user/settings")
        .then((r) => r.json())
        .then((data) => {
          if (data.success) setLeadNotifEnabled(data.data.leadNotifEnabled);
        })
        .catch(() => {});
    }
  }, [status, session]);

  useEffect(() => {
    if (activeView === "logs" && status === "authenticated") {
      fetchActivityLogs();
    }
  }, [activeView, status]);

  // Handle Create Site
  const handleCreateSite = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setCreateError(null);

    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: newTitle,
          businessTypeId: newBusinessType,
          layoutId: newLayout,
          themeId: newTheme,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsCreateModalOpen(false);
        setNewTitle("");
        fetchSites();
        showToast("Landing page baru berhasil dibuat!");
        router.push(`/editor/${data.data.id}`);
      } else {
        setCreateError(data.error?.message || "Gagal membuat landing page");
      }
    } catch (err) {
      console.error(err);
      setCreateError("Terjadi kesalahan koneksi saat membuat landing page");
    } finally {
      setCreating(false);
    }
  };

  // Handle Delete Site
  const handleDeleteSite = async () => {
    if (!siteToDelete) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/sites/${siteToDelete.id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        setSiteToDelete(null);
        fetchSites();
        showToast("Landing page telah dihapus");
      } else {
        alert(data.error?.message || "Gagal menghapus situs");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan saat menghapus situs");
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Duplicate Site
  const handleDuplicateSite = async () => {
    if (!siteToDuplicate) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/sites/${siteToDuplicate.id}/duplicate`, { method: "POST" });
      const data = await res.json();
      if (res.ok && data.success) {
        setSiteToDuplicate(null);
        fetchSites();
        showToast("Landing page berhasil diduplikat!");
      } else {
        alert(data.error?.message || "Gagal menduplikat situs");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan koneksi");
    } finally {
      setActionLoading(false);
    }
  };

  // Handle Archive Site
  const handleArchiveSite = async () => {
    if (!siteToArchive) return;
    setActionLoading(true);
    try {
      const res = await fetch(`/api/sites/${siteToArchive.id}/archive`, { method: "POST" });
      const data = await res.json();
      if (res.ok && data.success) {
        setSiteToArchive(null);
        fetchSites();
        showToast("Landing page berhasil diarsipkan!");
      } else {
        alert(data.error?.message || "Gagal mengarsipkan situs");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan");
    } finally {
      setActionLoading(false);
    }
  };

  // Password & Profile Settings Submit
  const handleUpdatePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsLoading(true);
    setSettingsStatus(null);
    try {
      const res = await fetch("/api/auth/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setSettingsStatus("Kata sandi berhasil diperbarui!");
        setCurrentPassword("");
        setNewPassword("");
        showToast("Kata sandi berhasil diperbarui!");
      } else {
        setSettingsStatus(`Gagal: ${data.error?.message || "Gagal memperbarui kata sandi"}`);
      }
    } catch (err) {
      setSettingsStatus("Gagal: Terjadi kesalahan koneksi");
    } finally {
      setSettingsLoading(false);
    }
  };

  // Toggle Lead Notification
  const handleToggleNotif = async () => {
    setNotifToggleLoading(true);
    try {
      const res = await fetch("/api/user/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ leadNotifEnabled: !leadNotifEnabled }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setLeadNotifEnabled(data.data.leadNotifEnabled);
        showToast(
          data.data.leadNotifEnabled ? "Notifikasi lead diaktifkan" : "Notifikasi lead dinonaktifkan"
        );
      }
    } catch (err) {
      console.error(err);
    } finally {
      setNotifToggleLoading(false);
    }
  };

  // Filtered & Sorted Sites
  const filteredSites = sites
    .filter((site) => {
      if (pageFilter === "published" && site.status !== "published") return false;
      if (pageFilter === "draft" && site.status !== "draft") return false;
      if (pageFilter === "archived" && site.status !== "archived") return false;
      if (
        pageSearch &&
        !site.title.toLowerCase().includes(pageSearch.toLowerCase()) &&
        !site.slug.toLowerCase().includes(pageSearch.toLowerCase())
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (pageSort === "title") return a.title.localeCompare(b.title);
      if (pageSort === "created") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime();
    });

  const publishedCount = sites.filter((s) => s.status === "published").length;
  const draftCount = sites.filter((s) => s.status === "draft").length;

  return (
    <DashboardShell activeView={activeView} onViewChange={setActiveView}>
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {/* VIEW 1: OVERVIEW */}
      {activeView === "overview" && (
        <section className="space-y-8 animate-in fade-in duration-200">
          {/* Welcome Banner */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--line)] pb-6">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 block mb-1">
                Dashboard Ringkasan
              </span>
              <h1 className="text-2xl md:text-3xl font-black tracking-tight text-[var(--ink)]">
                Halo, {session?.user?.name || "Kreator"}!
              </h1>
              <p className="text-xs md:text-sm text-[var(--muted)] mt-1">
                Kelola landing page bisnis Anda, lihat prospek masuk, dan perbarui konten dengan praktis.
              </p>
            </div>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Landing Page Baru</span>
            </button>
          </div>

          {/* Metric Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--muted)]">Total Landing Page</span>
                <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-600">
                  <Globe className="w-4 h-4" />
                </div>
              </div>
              <div>
                <strong className="text-2xl font-black text-[var(--ink)] block">{sites.length}</strong>
                <span className="text-[11px] text-[var(--muted)]">Dari kuota {activePlan.maxSites} slot situs</span>
              </div>
            </div>

            <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--muted)]">Halaman Dipublikasikan</span>
                <div className="p-2 rounded-xl bg-sky-500/10 text-sky-600">
                  <Rocket className="w-4 h-4" />
                </div>
              </div>
              <div>
                <strong className="text-2xl font-black text-[var(--ink)] block">{publishedCount}</strong>
                <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-semibold">
                  {publishedCount > 0 ? "Situs siap dipromosikan" : "Belum ada situs live"}
                </span>
              </div>
            </div>

            <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--muted)]">Total Leads & WA</span>
                <div className="p-2 rounded-xl bg-purple-500/10 text-purple-600">
                  <Users className="w-4 h-4" />
                </div>
              </div>
              <div>
                <strong className="text-2xl font-black text-[var(--ink)] block">{leads.length}</strong>
                <span className="text-[11px] text-[var(--muted)]">Prospek masuk dari seluruh situs</span>
              </div>
            </div>

            <div className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs space-y-2 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[var(--muted)]">Paket Aktif</span>
                <div className="p-2 rounded-xl bg-amber-500/10 text-amber-600">
                  <CreditCard className="w-4 h-4" />
                </div>
              </div>
              <div>
                <strong className="text-2xl font-black text-[var(--ink)] block">{activePlan.name}</strong>
                <button
                  onClick={() => setActiveView("billing")}
                  className="text-[11px] font-bold text-emerald-600 hover:underline inline-flex items-center gap-1 cursor-pointer mt-0.5"
                >
                  Lihat Detail Paket &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Main Overview Panels */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Quick Sites Panel */}
            <div className="lg:col-span-2 p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
                  <Globe className="w-4 h-4 text-emerald-500" />
                  Situs Terbaru
                </h3>
                <button
                  onClick={() => setActiveView("pages")}
                  className="text-xs font-bold text-emerald-600 hover:underline"
                >
                  Lihat Semua ({sites.length})
                </button>
              </div>

              {loading ? (
                <LoadingState label="Memuat situs..." minHeight="min-h-[160px]" />
              ) : sites.length === 0 ? (
                <EmptyState
                  title="Belum ada landing page"
                  description="Buat landing page pertama Anda hanya dalam 2 menit dengan builder praktis kami."
                  action={
                    <button
                      onClick={() => setIsCreateModalOpen(true)}
                      className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition"
                    >
                      Buat Sekarang
                    </button>
                  }
                />
              ) : (
                <div className="space-y-3">
                  {sites.slice(0, 4).map((site) => (
                    <div
                      key={site.id}
                      className="p-3.5 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)]/60 hover:bg-[var(--surface-soft)] transition flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-xs font-extrabold text-[var(--ink)] truncate">{site.title}</h4>
                          <Badge variant={site.status as BadgeVariant}>{site.status.toUpperCase()}</Badge>
                        </div>
                        <p className="text-[11px] font-mono text-[var(--muted)] truncate">
                          https://instan.page/{site.slug}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <Link
                          href={`/editor/${site.id}`}
                          className="px-3 py-1.5 bg-[var(--ip-primary)] hover:bg-[#0e2b22] text-white text-xs font-bold rounded-lg transition flex items-center gap-1"
                        >
                          <Pencil className="w-3 h-3" /> Edit
                        </Link>
                        {site.status === "published" && (
                          <a
                            href={`/${site.slug}`}
                            target="_blank"
                            rel="noreferrer"
                            className="p-1.5 rounded-lg border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--line)] transition"
                            title="Preview Live"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Leads Activity */}
            <div className="p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] space-y-4">
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                <h3 className="text-base font-extrabold text-[var(--ink)] flex items-center gap-2">
                  <Users className="w-4 h-4 text-purple-500" />
                  Prospek Terbaru
                </h3>
                <button
                  onClick={() => setActiveView("leads")}
                  className="text-xs font-bold text-emerald-600 hover:underline"
                >
                  Lihat Semua
                </button>
              </div>

              {leads.length === 0 ? (
                <EmptyState
                  title="Belum ada prospek"
                  description="Formulir di landing page Anda belum menerima respon pelanggan."
                />
              ) : (
                <div className="space-y-3">
                  {leads.slice(0, 4).map((lead) => (
                    <div
                      key={lead.id}
                      className="p-3 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] space-y-1"
                    >
                      <div className="flex justify-between items-center text-xs">
                        <strong className="text-[var(--ink)] font-bold truncate">
                          {lead.name || "Anonim"}
                        </strong>
                        <span className="text-[10px] text-[var(--muted)]">
                          {new Date(lead.createdAt).toLocaleDateString("id-ID")}
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--muted)] truncate">{lead.message || lead.phone || "Prospek baru"}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* VIEW 2: LANDING PAGES */}
      {activeView === "pages" && (
        <section className="space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
            <div>
              <h1 className="text-2xl font-black text-[var(--ink)]">Daftar Landing Page</h1>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                Kelola draft, publikasikan situs, atau atur SEO dan domain publik Anda.
              </p>
            </div>
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>Buat Situs Baru</span>
            </button>
          </div>

          {/* Filter Toolbar */}
          <div className="p-3 border border-[var(--line)] rounded-2xl bg-[var(--surface)] flex flex-col md:flex-row items-center justify-between gap-3">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
              {[
                { id: "all", label: "Semua" },
                { id: "published", label: `Live (${publishedCount})` },
                { id: "draft", label: `Draft (${draftCount})` },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setPageFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer whitespace-nowrap ${
                    pageFilter === tab.id
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                      : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Search and Sort */}
            <div className="flex items-center gap-2 w-full md:w-auto justify-end">
              <div className="relative flex-1 md:w-60">
                <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari judul/slug..."
                  value={pageSearch}
                  onChange={(e) => setPageSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500 transition"
                />
              </div>

              <select
                value={pageSort}
                onChange={(e) => setPageSort(e.target.value)}
                className="px-3 py-1.5 text-xs border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl outline-hidden cursor-pointer"
              >
                <option value="updated">Terbaru diubah</option>
                <option value="created">Terbaru dibuat</option>
                <option value="title">Judul A-Z</option>
              </select>
            </div>
          </div>

          {/* Sites Grid */}
          {loading ? (
            <LoadingState label="Memuat daftar landing page..." />
          ) : filteredSites.length === 0 ? (
            <EmptyState
              title="Tidak ada landing page ditemukan"
              description="Coba ubah kata kunci pencarian atau buat landing page baru."
              action={
                <button
                  onClick={() => setIsCreateModalOpen(true)}
                  className="px-4 py-2 bg-emerald-600 text-white text-xs font-bold rounded-xl hover:bg-emerald-700 transition"
                >
                  Buat Landing Page Baru
                </button>
              }
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredSites.map((site) => (
                <div
                  key={site.id}
                  className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-xs hover:shadow-md transition group flex flex-col justify-between"
                >
                  <div className="p-5 space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-extrabold text-[var(--ink)] group-hover:text-emerald-600 transition truncate">
                        {site.title}
                      </h3>
                      <Badge variant={site.status as BadgeVariant}>{site.status.toUpperCase()}</Badge>
                    </div>

                    <p className="text-xs font-mono text-[var(--muted)] truncate bg-[var(--surface-soft)] px-2.5 py-1 rounded-lg border border-[var(--line)]">
                      instan.page/{site.slug}
                    </p>

                    <div className="text-[11px] text-[var(--muted)] flex items-center gap-1 pt-1">
                      <Clock className="w-3 h-3" />
                      <span>Diubah {new Date(site.updatedAt).toLocaleDateString("id-ID")}</span>
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  <div className="p-3 border-t border-[var(--line)] bg-[var(--surface-soft)]/50 grid grid-cols-2 gap-2">
                    <Link
                      href={`/editor/${site.id}`}
                      className="px-3 py-2 bg-[var(--ip-primary)] hover:bg-[#0e2b22] text-white text-xs font-bold rounded-xl transition text-center flex items-center justify-center gap-1.5"
                    >
                      <Pencil className="w-3.5 h-3.5" /> Edit Page
                    </Link>

                    {site.status === "published" ? (
                      <button
                        onClick={() => setSiteToUnpublish(site)}
                        className="px-3 py-2 border border-amber-500/30 text-amber-700 dark:text-amber-300 hover:bg-amber-500/10 text-xs font-bold rounded-xl transition text-center flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Square className="w-3.5 h-3.5" /> Unpublish
                      </button>
                    ) : (
                      <button
                        onClick={() => setSiteToPublish(site)}
                        className="px-3 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition text-center flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Rocket className="w-3.5 h-3.5" /> Publish
                      </button>
                    )}

                    {/* Additional Options */}
                    <div className="col-span-2 flex items-center justify-between pt-2 border-t border-[var(--line)]/50 text-[11px]">
                      <button
                        onClick={() => setSiteToSettings(site)}
                        className="text-[var(--muted)] hover:text-[var(--ink)] font-semibold flex items-center gap-1"
                      >
                        <Settings className="w-3 h-3" /> SEO
                      </button>

                      <button
                        onClick={() => setSiteToDuplicate(site)}
                        className="text-[var(--muted)] hover:text-[var(--ink)] font-semibold flex items-center gap-1"
                      >
                        <Copy className="w-3 h-3" /> Duplikat
                      </button>

                      <button
                        onClick={() => setSiteToDelete(site)}
                        className="text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1 hover:underline"
                      >
                        <Trash2 className="w-3 h-3" /> Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* VIEW 3: LEADS & WA */}
      {activeView === "leads" && (
        <section className="space-y-6 animate-in fade-in duration-200">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
            <div>
              <h1 className="text-2xl font-black text-[var(--ink)]">Data Leads & WhatsApp</h1>
              <p className="text-xs text-[var(--muted)] mt-0.5">
                Daftar pesan & kontak pelanggan yang dikirim via formulir landing page Anda.
              </p>
            </div>
          </div>

          <div className="p-3 border border-[var(--line)] rounded-2xl bg-[var(--surface)] flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
              {[
                { id: "all", label: "Semua Status" },
                { id: "new", label: "Baru" },
                { id: "contacted", label: "Sudah Dihubungi" },
                { id: "closed", label: "Selesai" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setLeadStatusFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer whitespace-nowrap ${
                    leadStatusFilter === tab.id
                      ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                      : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)]"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 w-full md:w-auto">
              <div className="relative flex-1 md:w-60">
                <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Cari nama / WA..."
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-1.5 text-xs border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl outline-hidden"
                />
              </div>
              <button
                onClick={fetchLeads}
                className="p-2 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--line)]"
                title="Refresh"
              >
                <RefreshCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Leads Table */}
          {leads.length === 0 ? (
            <EmptyState
              title="Belum ada data prospek"
              description="Prospek yang mengisi formulir kontak di landing page akan otomatis tercatat di sini."
            />
          ) : (
            <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-[var(--ink)]">
                  <thead className="bg-[var(--surface-soft)] border-b border-[var(--line)] text-[10px] uppercase tracking-wider text-[var(--muted)] font-extrabold">
                    <tr>
                      <th className="p-3.5">Nama Kontak</th>
                      <th className="p-3.5">Nomor WhatsApp</th>
                      <th className="p-3.5">Pesan</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Tanggal</th>
                      <th className="p-3.5 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--line)]">
                    {leads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-[var(--surface-soft)]/50 transition">
                        <td className="p-3.5 font-bold">{lead.name || "Anonim"}</td>
                        <td className="p-3.5 font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                          {lead.phone || "-"}
                        </td>
                        <td className="p-3.5 max-w-xs truncate text-[var(--muted)]">
                          {lead.message || "-"}
                        </td>
                        <td className="p-3.5">
                          <Badge variant={lead.status as BadgeVariant}>{lead.status.toUpperCase()}</Badge>
                        </td>
                        <td className="p-3.5 text-[var(--muted)] text-[11px]">
                          {new Date(lead.createdAt).toLocaleDateString("id-ID")}
                        </td>
                        <td className="p-3.5 text-right space-x-2">
                          {lead.phone && (
                            <a
                              href={`https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^0/, "62")}`}
                              target="_blank"
                              rel="noreferrer"
                              className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 text-[11px] inline-flex items-center gap-1"
                            >
                              <MessageSquare className="w-3 h-3" /> WA
                            </a>
                          )}
                          <button
                            onClick={() => deleteLead(lead.id)}
                            className="p-1 rounded-lg text-rose-600 hover:bg-rose-500/10 transition"
                            title="Hapus"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* VIEW 4: TEMPLATES */}
      {activeView === "templates" && (
        <section className="space-y-6 animate-in fade-in duration-200">
          <div className="border-b border-[var(--line)] pb-4">
            <h1 className="text-2xl font-black text-[var(--ink)]">Pustaka Template</h1>
            <p className="text-xs text-[var(--muted)] mt-0.5">
              Pilih dari template siap pakai yang sudah dioptimasi untuk konversi WhatsApp dan sales.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { id: "klinik-gigi", name: "Klinik Gigi & Dokter", desc: "Desain bersih untuk reservasi jadwal konsultasi kesehatan.", icon: <Shield className="w-5 h-5 text-emerald-500" /> },
              { id: "kuliner", name: "Restoran & Cafe", desc: "Showcase menu makanan dengan tombol order cepat WA.", icon: <Zap className="w-5 h-5 text-amber-500" /> },
              { id: "fashion", name: "Fashion & Lifestyle", desc: "Katalog produk elegan dengan galeri gambar melimpah.", icon: <Sparkles className="w-5 h-5 text-purple-500" /> },
              { id: "jasa", name: "Jasa Profesional & Layanan", desc: "Layout trust-building dengan ulasan testimoni pelanggan.", icon: <CheckCircle2 className="w-5 h-5 text-blue-500" /> },
            ].map((tpl) => (
              <div
                key={tpl.id}
                className="p-5 border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs hover:shadow-md transition space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-[var(--surface-soft)] w-fit border border-[var(--line)]">
                    {tpl.icon}
                  </div>
                  <div>
                    <h3 className="text-sm font-extrabold text-[var(--ink)]">{tpl.name}</h3>
                    <p className="text-xs text-[var(--muted)] mt-1">{tpl.desc}</p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setNewBusinessType(tpl.id);
                    setIsCreateModalOpen(true);
                  }}
                  className="w-full py-2 px-3 bg-[var(--ip-primary)] hover:bg-[#0e2b22] text-white font-bold text-xs rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Gunakan Template
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* VIEW 5: SETTINGS */}
      {activeView === "settings" && (
        <section className="space-y-6 max-w-3xl animate-in fade-in duration-200">
          <div className="border-b border-[var(--line)] pb-4">
            <h1 className="text-2xl font-black text-[var(--ink)]">Pengaturan Akun</h1>
            <p className="text-xs text-[var(--muted)] mt-0.5">
              Kelola informasi profil, kata sandi, dan preferensi notifikasi Anda.
            </p>
          </div>

          {/* Form Profiles */}
          <div className="p-6 border border-[var(--line)] rounded-2xl bg-[var(--surface)] space-y-6">
            <h3 className="text-sm font-extrabold text-[var(--ink)] flex items-center gap-2 border-b border-[var(--line)] pb-3">
              <Settings className="w-4 h-4 text-emerald-500" /> Informasi Profil
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-[var(--ink)] mb-1">Nama Lengkap</label>
                <input
                  type="text"
                  value={profileName}
                  disabled
                  className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--muted)] rounded-xl"
                />
              </div>
              <div>
                <label className="block font-bold text-[var(--ink)] mb-1">Alamat Email</label>
                <input
                  type="email"
                  value={profileEmail}
                  disabled
                  className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--muted)] rounded-xl"
                />
              </div>
            </div>

            {/* Password Update */}
            <form onSubmit={handleUpdatePassword} className="space-y-4 pt-4 border-t border-[var(--line)]">
              <h4 className="text-xs font-bold text-[var(--ink)]">Ubah Kata Sandi</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block text-[var(--muted)] mb-1">Kata Sandi Baru</label>
                  <input
                    type="password"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    required
                    placeholder="Minimal 8 karakter"
                    className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500"
                  />
                </div>
              </div>

              {settingsStatus && (
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{settingsStatus}</p>
              )}

              <button
                type="submit"
                disabled={settingsLoading || !newPassword}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
              >
                {settingsLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Lock className="w-3.5 h-3.5" />}
                <span>Perbarui Kata Sandi</span>
              </button>
            </form>

            {/* Notif Toggle */}
            <div className="pt-4 border-t border-[var(--line)] flex items-center justify-between">
              <div>
                <h4 className="text-xs font-bold text-[var(--ink)]">Notifikasi Email Prospek</h4>
                <p className="text-[11px] text-[var(--muted)]">Terima pemberitahuan langsung saat ada prospek mengisi formulir.</p>
              </div>
              <button
                onClick={handleToggleNotif}
                disabled={notifToggleLoading}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer flex items-center gap-1.5 ${
                  leadNotifEnabled
                    ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                    : "bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--line)]"
                }`}
              >
                {leadNotifEnabled ? <Bell className="w-3.5 h-3.5 text-emerald-500" /> : <BellOff className="w-3.5 h-3.5" />}
                <span>{leadNotifEnabled ? "Aktif" : "Nonaktif"}</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* VIEW 6: LOGS */}
      {activeView === "logs" && (
        <section className="space-y-6 animate-in fade-in duration-200">
          <div className="border-b border-[var(--line)] pb-4">
            <h1 className="text-2xl font-black text-[var(--ink)]">Activity Logs</h1>
            <p className="text-xs text-[var(--muted)] mt-0.5">Riwayat aktivitas penting pada akun Anda.</p>
          </div>

          {loadingLogs ? (
            <LoadingState label="Memuat log aktivitas..." />
          ) : activityLogs.length === 0 ? (
            <EmptyState title="Belum ada log aktivitas" description="Aktivitas akun akan tercatat di sini." />
          ) : (
            <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-xs">
              <div className="divide-y divide-[var(--line)] text-xs">
                {activityLogs.map((log) => (
                  <div key={log.id} className="p-4 flex items-center justify-between gap-4 hover:bg-[var(--surface-soft)]/50 transition">
                    <div>
                      <strong className="text-[var(--ink)] block font-bold">{log.activity}</strong>
                      <span className="text-[11px] text-[var(--muted)]">{JSON.stringify(log.details || {})}</span>
                    </div>
                    <span className="text-[10px] text-[var(--muted)] font-mono shrink-0">
                      {new Date(log.createdAt).toLocaleString("id-ID")}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      {/* MODAL: CREATE NEW SITE */}
      <Modal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        title="Buat Landing Page Baru"
        description="Pilih judul dan tipe bisnis untuk menginisialisasi draft situs."
      >
        <form onSubmit={handleCreateSite} className="space-y-4 text-xs">
          {createError && (
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-600 rounded-xl font-semibold flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{createError}</span>
            </div>
          )}

          <div>
            <label className="block font-bold text-[var(--ink)] mb-1">Judul Landing Page</label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              required
              placeholder="Contoh: Klinik Gigi Permata"
              className="w-full px-3.5 py-2.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500"
            />
          </div>

          <div>
            <label className="block font-bold text-[var(--ink)] mb-1">Tipe Bisnis</label>
            <select
              value={newBusinessType}
              onChange={(e) => setNewBusinessType(e.target.value)}
              className="w-full px-3.5 py-2.5 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] rounded-xl outline-hidden cursor-pointer"
            >
              <option value="klinik-gigi">Klinik Gigi & Kesehatan</option>
              <option value="kuliner">Restoran & Kuliner</option>
              <option value="fashion">Fashion & Boutique</option>
              <option value="jasa">Jasa & Konsultan</option>
            </select>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--line)]">
            <button
              type="button"
              onClick={() => setIsCreateModalOpen(false)}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] rounded-xl font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={creating || !newTitle}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl disabled:opacity-50 flex items-center gap-1.5 cursor-pointer"
            >
              {creating ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
              <span>Buat & Buka Editor</span>
            </button>
          </div>
        </form>
      </Modal>

      {/* MODAL: DELETE SITE */}
      <Modal
        isOpen={!!siteToDelete}
        onClose={() => setSiteToDelete(null)}
        title="Hapus Landing Page?"
        description={`Anda yakin ingin menghapus situs "${siteToDelete?.title}" secara permanen?`}
      >
        <div className="space-y-4 text-xs">
          <div className="p-3.5 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 font-semibold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>Tindakan ini tidak dapat dibatalkan. Semua data & prospek situs ini akan dihapus.</span>
          </div>

          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--line)]">
            <button
              onClick={() => setSiteToDelete(null)}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] rounded-xl font-semibold"
            >
              Batal
            </button>
            <button
              onClick={handleDeleteSite}
              disabled={actionLoading}
              className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
              <span>Ya, Hapus Situs</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* MODAL: DUPLICATE SITE */}
      <Modal
        isOpen={!!siteToDuplicate}
        onClose={() => setSiteToDuplicate(null)}
        title="Duplikat Landing Page"
        description={`Buat salinan baru dari "${siteToDuplicate?.title}".`}
      >
        <div className="space-y-4 text-xs">
          <p className="text-[var(--muted)]">Salinan baru akan dibuat sebagai draft dengan layout dan pengaturan yang sama.</p>
          <div className="flex items-center justify-end gap-3 pt-3 border-t border-[var(--line)]">
            <button
              onClick={() => setSiteToDuplicate(null)}
              className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] rounded-xl font-semibold"
            >
              Batal
            </button>
            <button
              onClick={handleDuplicateSite}
              disabled={actionLoading}
              className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer"
            >
              {actionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Copy className="w-3.5 h-3.5" />}
              <span>Duplikat Sekarang</span>
            </button>
          </div>
        </div>
      </Modal>

      {/* PUBLISH MODAL */}
      {siteToPublish && (
        <PublishModal
          siteId={siteToPublish.id}
          siteTitle={siteToPublish.title}
          currentSlug={siteToPublish.slug}
          open={!!siteToPublish}
          onClose={() => setSiteToPublish(null)}
          onPublished={() => {
            setSiteToPublish(null);
            fetchSites();
            showToast("Landing page berhasil dipublikasikan!");
          }}
        />
      )}

      {/* UNPUBLISH MODAL */}
      {siteToUnpublish && (
        <UnpublishModal
          siteId={siteToUnpublish.id}
          siteTitle={siteToUnpublish.title}
          slug={siteToUnpublish.slug}
          open={!!siteToUnpublish}
          onClose={() => setSiteToUnpublish(null)}
          onUnpublished={() => {
            setSiteToUnpublish(null);
            fetchSites();
            showToast("Publikasi landing page telah dibatalkan.");
          }}
        />
      )}

      {/* SITE SETTINGS SEO MODAL */}
      {siteToSettings && (
        <SiteSettingsModal
          site={siteToSettings}
          open={!!siteToSettings}
          onClose={() => setSiteToSettings(null)}
          onSaved={() => {
            fetchSites();
            showToast("Pengaturan SEO berhasil disimpan!");
          }}
        />
      )}
    </DashboardShell>
  );
}
