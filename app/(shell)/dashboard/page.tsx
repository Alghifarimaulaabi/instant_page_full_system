"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import PublishModal from "@/components/Landing/editor/PublishModal";
import UnpublishModal from "@/components/Landing/editor/UnpublishModal";
import SiteSettingsModal from "@/components/Landing/editor/SiteSettingsModal";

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
  // SEO fields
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

  // Theme & Language State
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguage] = useState<"id" | "en">("id");

  // Sidebar & Dropdown States
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);

  // Core Data States
  const [sites, setSites] = useState<Site[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Search & Filter States
  const [globalSearch, setGlobalSearch] = useState("");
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
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // New Site Form
  const [newTitle, setNewTitle] = useState("");
  const [newBusinessType, setNewBusinessType] = useState("klinik-gigi");
  const [newLayout, setNewLayout] = useState("classic");
  const [newTheme, setNewTheme] = useState("forest");
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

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
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Close dropdowns on outside click
  const accountMenuRef = useRef<HTMLDivElement>(null);
  const notifMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (accountMenuRef.current && !accountMenuRef.current.contains(e.target as Node)) {
        setAccountMenuOpen(false);
      }
      if (notifMenuRef.current && !notifMenuRef.current.contains(e.target as Node)) {
        setNotifMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Theme & Language attribute sync
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-language", language);
  }, [language]);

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
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Subscription Plan State
  const [activePlan, setActivePlan] = useState<{
    name: string;
    maxSites: number;
    maxPublishedSites: number;
  }>({ name: "Starter", maxSites: 1, maxPublishedSites: 1 });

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
      // Fetch user settings (notif toggle)
      fetch("/api/user/settings")
        .then(r => r.json())
        .then(data => { if (data.success) setLeadNotifEnabled(data.data.leadNotifEnabled); })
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
        setCreateError(data.error?.message || "Gagal membuat situs baru");
      }
    } catch (err) {
      console.error(err);
      setCreateError("Terjadi kesalahan jaringan");
    } finally {
      setCreating(false);
    }
  };

  // Handle Delete Site
  const handleDeleteSite = async (siteId: string) => {
    try {
      const res = await fetch(`/api/sites/${siteId}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        setSiteToDelete(null);
        fetchSites();
        showToast("Situs berhasil dihapus");
      } else {
        alert(data.error?.message || "Gagal menghapus situs");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan");
    }
  };

  // Handle Duplicate Site
  const handleDuplicateSite = async (siteId: string) => {
    try {
      const res = await fetch(`/api/sites/${siteId}/duplicate`, { method: "POST" });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchSites();
        showToast("Situs berhasil diduplikasi!");
      } else {
        alert(data.error?.message || "Gagal menduplikasi situs");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Handle Archive Site
  const handleArchiveSite = async (siteId: string) => {
    try {
      const res = await fetch(`/api/sites/${siteId}/archive`, { method: "POST" });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchSites();
        showToast("Situs dipindahkan ke arsip");
      } else {
        alert(data.error?.message || "Gagal mengarsipkan situs");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Settings Handlers
  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setSettingsLoading(true);
    setSettingsStatus(null);

    try {
      const res = await fetch("/api/user/password", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSettingsStatus("✔ Kata sandi berhasil diperbarui!");
        setCurrentPassword("");
        setNewPassword("");
        showToast("Kata sandi berhasil diperbarui!");
      } else {
        setSettingsStatus(`❌ ${data.error?.message || "Gagal memperbarui kata sandi"}`);
      }
    } catch (err) {
      console.error(err);
      setSettingsStatus("❌ Terjadi kesalahan koneksi");
    } finally {
      setSettingsLoading(false);
    }
  };

  const handleExportData = async () => {
    try {
      const res = await fetch("/api/user/export-data", { method: "POST" });
      if (res.ok) {
        const blob = await res.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `instanpage-data-export-${Date.now()}.json`;
        a.click();
        showToast("Data akun berhasil diunduh");
      }
    } catch (err) {
      console.error(err);
      alert("Gagal melakukan export data");
    }
  };

  const handleDeleteAccountRequest = async () => {
    if (!confirm("Apakah Anda yakin ingin mengajukan penghapusan akun?")) return;
    try {
      const res = await fetch("/api/user/delete-request", { method: "POST" });
      const data = await res.json();
      if (res.ok && data.success) {
        alert("Permohonan penghapusan akun berhasil dicatat.");
      } else {
        alert(data.error?.message || "Gagal mengajukan penghapusan akun");
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Filtered Sites Computation
  const filteredSites = sites.filter((site) => {
    const matchesFilter =
      pageFilter === "all" ||
      site.status === pageFilter;
    const matchesSearch =
      site.title.toLowerCase().includes((pageSearch || globalSearch).toLowerCase()) ||
      site.slug.toLowerCase().includes((pageSearch || globalSearch).toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const liveSitesCount = sites.filter((s) => s.status === "published").length;
  const draftSitesCount = sites.filter((s) => s.status === "draft").length;
  const archivedSitesCount = sites.filter((s) => s.status === "archived").length;

  if (status === "loading") {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-sm font-medium"
        style={{ backgroundColor: "var(--ip-background)", color: "var(--ip-muted)" }}
      >
        Memuat Dashboard InstanPage...
      </div>
    );
  }

  return (
    <div className="client-dashboard-shell">
      {/* Sidebar Navigation */}
      <aside className={`client-sidebar ${sidebarOpen ? "open" : ""}`} id="nav-links">
        <div className="client-sidebar-head">
          <Link className="brand" href="/" aria-label="Instanpage, kembali ke beranda">
            <img
              src={theme === "dark" ? "/assets/logo/logo-dark.png" : "/assets/logo/logo-light.svg"}
              alt="Instan[page] logo"
              className="brand-logo h-8 w-auto"
              onError={(e) => {
                e.currentTarget.style.display = "none";
                const fallbackEl = e.currentTarget.parentElement?.querySelector(".brand-logo-fallback") as HTMLElement;
                if (fallbackEl) fallbackEl.style.display = "inline-flex";
              }}
            />
            <span className="brand-logo-fallback flex items-center gap-2 text-xl font-bold tracking-tight text-emerald-950" style={{ display: "none" }}>
              <span className="w-8 h-8 rounded-lg flex items-center justify-center font-extrabold text-white bg-emerald-900">
                i
              </span>
              <span>instan<strong className="text-emerald-600">.page</strong></span>
            </span>
          </Link>
          <button
            className="client-sidebar-close"
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup menu"
          >
            ×
          </button>
        </div>

        <nav className="client-sidebar-nav">
          <button
            type="button"
            className={activeView === "overview" ? "active" : ""}
            onClick={() => { setActiveView("overview"); setSidebarOpen(false); }}
          >
            <div>
              <span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 00-1-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              </span>
              <b>Overview</b>
            </div>
          </button>

          <button
            type="button"
            className={activeView === "pages" ? "active" : ""}
            onClick={() => { setActiveView("pages"); setSidebarOpen(false); }}
          >
            <div>
              <span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
              </span>
              <b>Landing Pages</b>
            </div>
            <i>{sites.length}</i>
          </button>

          <button
            type="button"
            className={activeView === "leads" ? "active" : ""}
            onClick={() => { setActiveView("leads"); setSidebarOpen(false); }}
          >
            <div>
              <span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"/></svg>
              </span>
              <b>Leads & WA</b>
            </div>
            <i>{leads.length}</i>
          </button>

          <button
            type="button"
            className={activeView === "templates" ? "active" : ""}
            onClick={() => { setActiveView("templates"); setSidebarOpen(false); }}
          >
            <div>
              <span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              </span>
              <b>Template Library</b>
            </div>
          </button>

          <button
            type="button"
            className={activeView === "billing" ? "active" : ""}
            onClick={() => { setActiveView("billing"); setSidebarOpen(false); }}
          >
            <div>
              <span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 03 3z"/></svg>
              </span>
              <b>Paket & Billing</b>
            </div>
          </button>

          <button
            type="button"
            className={activeView === "settings" ? "active" : ""}
            onClick={() => { setActiveView("settings"); setSidebarOpen(false); }}
          >
            <div>
              <span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
              </span>
              <b>Pengaturan Akun</b>
            </div>
          </button>

          <button
            type="button"
            className={activeView === "logs" ? "active" : ""}
            onClick={() => { setActiveView("logs"); setSidebarOpen(false); }}
          >
            <div>
              <span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
              </span>
              <b>Activity Logs</b>
            </div>
          </button>

          {session?.user?.role === "superadmin" && (
            <Link
              href="/admin"
              className="flex items-center gap-3 px-3 py-2 text-xs font-bold text-amber-800 bg-amber-100 border border-amber-300 rounded-xl hover:bg-amber-200 mt-2"
            >
              <div>
                <span>🛡️</span>
                <b>Superadmin Panel</b>
              </div>
            </Link>
          )}
        </nav>

        {/* Sidebar Preferences (Language & Theme Toggle) */}
        <div className="client-sidebar-preferences">
          <span>Preferensi Tampilan</span>
          <div>
            <button
              className="language-toggle"
              type="button"
              onClick={() => setLanguage(language === "id" ? "en" : "id")}
              aria-label="Ubah Bahasa"
            >
              <span>{language.toUpperCase()}</span>
              <span className="language-toggle-track">
                <i />
              </span>
            </button>

            <button
              className="client-sidebar-theme"
              type="button"
              onClick={() => setTheme(theme === "light" ? "dark" : "light")}
            >
              <span>{theme === "light" ? "☀️ Light" : "🌙 Dark"}</span>
            </button>
          </div>
        </div>

        {/* Plan Quota Ring Card */}
        <div className="client-sidebar-plan">
          <div className="client-plan-ring">
            <span>{sites.length}</span>
            <small>/{activePlan.maxSites}</small>
          </div>
          <div>
            <strong>Paket {activePlan.name}</strong>
            <span>{sites.length} dari {activePlan.maxSites} slot aktif</span>
          </div>
          <button type="button" onClick={() => setActiveView("billing")}>
            Tingkatkan Paket
          </button>
        </div>

        <div className="client-sidebar-help">
          <span>?</span>
          <Link href="/faq">Bantuan & FAQ</Link>
        </div>
      </aside>

      {/* Backdrop for mobile drawer */}
      <div
        className={`client-sidebar-backdrop ${sidebarOpen ? "open" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <div className="client-dashboard-content">
        {/* Topbar Header */}
        <header className="client-topbar">
          <button
            className="client-menu-toggle icon-btn"
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Buka menu navigasi"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
          </button>

          {/* Global Search Input */}
          <div className="client-search">
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
            <input
              type="search"
              placeholder="Cari landing page atau slug..."
              value={globalSearch}
              onChange={(e) => setGlobalSearch(e.target.value)}
            />
          </div>

          <div className="client-topbar-actions">
            {/* Notification Dropdown */}
            <div className="relative" ref={notifMenuRef}>
              <button
                className="icon-btn relative"
                type="button"
                onClick={() => setNotifMenuOpen(!notifMenuOpen)}
                aria-label="Notifikasi"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
                <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
              </button>

              {notifMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-white border rounded-2xl shadow-xl p-4 z-50 text-xs space-y-3">
                  <div className="flex justify-between items-center border-b pb-2">
                    <strong className="text-slate-800 font-bold">Notifikasi System</strong>
                    <span className="text-[10px] text-slate-500">Semua Dibaca</span>
                  </div>
                  <div className="space-y-2">
                    <div className="p-2 rounded-lg bg-emerald-50 text-emerald-900">
                      🎉 <strong>Selamat Datang!</strong> Akun InstanPage Anda aktif dengan Paket {activePlan.name}.
                    </div>
                    <div className="p-2 rounded-lg bg-slate-50 text-slate-700">
                      📌 Selesaikan setup domain untuk performa SEO terbaik.
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* User Account Menu Dropdown */}
            <div className="client-account" ref={accountMenuRef}>
              <button
                className="client-account-button"
                type="button"
                onClick={() => setAccountMenuOpen(!accountMenuOpen)}
              >
                <div className="client-avatar">
                  {session?.user?.name ? session.user.name.charAt(0).toUpperCase() : "U"}
                </div>
                <span>
                  <b>{session?.user?.name || "Pengguna"}</b>
                  <small>{session?.user?.email || "user@instan.page"}</small>
                </span>
                <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"/></svg>
              </button>

              {accountMenuOpen && (
                <div className="client-account-menu">
                  <button type="button" onClick={() => { setActiveView("settings"); setAccountMenuOpen(false); }}>
                    ⚙️ Pengaturan Profil
                  </button>
                  <button type="button" onClick={() => { setActiveView("billing"); setAccountMenuOpen(false); }}>
                    💳 Paket & Billing
                  </button>
                  <hr className="my-1 border-slate-100" />
                  <button
                    type="button"
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="text-red-600 font-semibold"
                  >
                    🚪 Keluar Akun
                  </button>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Dashboard Views Main */}
        <main className="client-main">
          {/* Toast Alert */}
          {toastMessage && (
            <div className="client-toast show">
              {toastMessage}
            </div>
          )}

          {/* VIEW 1: OVERVIEW */}
          {activeView === "overview" && (
            <section className="client-view">
              <div className="client-welcome">
                <div>
                  <span className="eyebrow">Marketing Control Center</span>
                  <h1>Halo, {session?.user?.name || "Kreator"}! 👋</h1>
                  <p>Kelola performa landing page, konversi leads, dan optimasi iklan dalam satu dasbor.</p>
                </div>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => setIsCreateModalOpen(true)}
                >
                  + Buat Landing Page
                </button>
              </div>

              {/* Demo Mode Notice */}
              <div className="client-demo-note">
                <span>i</span>
                <p>
                  <strong>Mode Live Production Active:</strong> Perubahan data tersimpan aman di database PostgreSQL & terhubung dengan Puck Editor.
                </p>
              </div>

              {/* Summary Metrics Grid */}
              <div className="client-summary-grid">
                <article className="client-summary-card">
                  <div className="client-summary-icon">
                    <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"/></svg>
                  </div>
                  <div>
                    <small>Total Landing Page</small>
                    <strong>{sites.length}</strong>
                    <p className="positive">Active slot</p>
                  </div>
                </article>

                <article className="client-summary-card">
                  <div className="client-summary-icon">
                    <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3.6 9h16.8M3.6 15h16.8"/></svg>
                  </div>
                  <div>
                    <small>Situs Live / Publik</small>
                    <strong>{liveSitesCount}</strong>
                    <p className="positive">Tersertifikasi SSL</p>
                  </div>
                </article>

                <article className="client-summary-card">
                  <div className="client-summary-icon">
                    <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"/></svg>
                  </div>
                  <div>
                    <small>Draft Aktif</small>
                    <strong>{draftSitesCount}</strong>
                    <p>Siap di-publish</p>
                  </div>
                </article>

                <article className="client-summary-card">
                  <div className="client-summary-icon">
                    <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
                  </div>
                  <div>
                    <small>Total Leads / Kontak</small>
                    <strong>{leads.length}</strong>
                    <p className="positive">Prospek terkumpul</p>
                  </div>
                </article>

                <article className="client-summary-card">
                  <div className="client-summary-icon">
                    <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
                  </div>
                  <div>
                    <small>Sisa Quota Slot</small>
                    <strong>{Math.max(0, 3 - sites.length)}</strong>
                    <p>Dari total 3 slot</p>
                  </div>
                </article>

                <article className="client-summary-card">
                  <div className="client-summary-icon">
                    <svg className="w-5 h-5 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
                  </div>
                  <div>
                    <small>Status Akun</small>
                    <strong>Growth</strong>
                    <p className="positive">Aktif (Auto-Renew)</p>
                  </div>
                </article>
              </div>

              {/* Overview Main Panels */}
              <div className="client-overview-grid">
                <article className="client-panel">
                  <div className="client-panel-head">
                    <div>
                      <span className="client-panel-kicker">Proyek Landing Page</span>
                      <h2>Landing Page Terbaru</h2>
                    </div>
                    <button type="button" onClick={() => setActiveView("pages")}>
                      Lihat Semua &rarr;
                    </button>
                  </div>

                  {loading ? (
                    <p className="text-xs text-slate-500 py-4">Memuat landing page...</p>
                  ) : sites.length === 0 ? (
                    <div className="client-empty-state">
                      <span>📄</span>
                      <h2>Belum Ada Landing Page</h2>
                      <p>Buat landing page pertama Anda sekarang dengan wizard instan.</p>
                      <button
                        className="btn btn-primary mt-4"
                        type="button"
                        onClick={() => setIsCreateModalOpen(true)}
                      >
                        + Buat Halaman Pertama
                      </button>
                    </div>
                  ) : (
                    <div className="client-project-list">
                      {sites.slice(0, 5).map((site) => (
                        <div key={site.id} className="client-compact-project">
                          <img
                            src="/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg"
                            alt={site.title}
                            onError={(e) => {
                              e.currentTarget.src = "/assets/hero-business-owner.png";
                            }}
                          />
                          <div>
                            <span className={`client-status-badge ${site.status}`}>
                              {site.status}
                            </span>
                            <h3>{site.title}</h3>
                            <p>instan.page/{site.slug}</p>
                          </div>
                          <Link href={`/editor/${site.id}`} className="client-action-main edit" title="Edit di Puck Editor">
                            ✏️ Edit
                          </Link>
                          <button
                            type="button"
                            className="client-action-main"
                            title="Pengaturan SEO & Media Sosial"
                            onClick={() => setSiteToSettings(site)}
                          >
                            ⚙️ Settings
                          </button>
                          <Link href={`/dashboard/sites/${site.id}/leads`} className="client-action-main preview" title="Lihat Leads">
                            📩 Leads
                          </Link>
                        </div>
                      ))}
                    </div>
                  )}
                </article>
              </div>
            </section>
          )}

          {/* VIEW 2: PAGES (LANDING PAGE MANAGEMENT) */}
          {activeView === "pages" && (
            <section className="client-view">
              <div className="client-page-head">
                <div>
                  <span className="eyebrow">Manajemen Situs</span>
                  <h1>Kelola Landing Page ({filteredSites.length})</h1>
                  <p>Edit visual dengan Puck Editor, duplikat, arsipkan, atau perbarui status publish.</p>
                </div>
                <button
                  className="btn btn-primary"
                  type="button"
                  onClick={() => setIsCreateModalOpen(true)}
                >
                  + Buat Baru
                </button>
              </div>

              {/* Filter Tabs & Search Bar */}
              <div className="client-toolbar">
                <div className="client-filter-tabs">
                  <button
                    type="button"
                    className={pageFilter === "all" ? "active" : ""}
                    onClick={() => setPageFilter("all")}
                  >
                    Semua ({sites.length})
                  </button>
                  <button
                    type="button"
                    className={pageFilter === "published" ? "active" : ""}
                    onClick={() => setPageFilter("published")}
                  >
                    Live ({liveSitesCount})
                  </button>
                  <button
                    type="button"
                    className={pageFilter === "draft" ? "active" : ""}
                    onClick={() => setPageFilter("draft")}
                  >
                    Draft ({draftSitesCount})
                  </button>
                  <button
                    type="button"
                    className={pageFilter === "archived" ? "active" : ""}
                    onClick={() => setPageFilter("archived")}
                  >
                    Archived ({archivedSitesCount})
                  </button>
                </div>

                <div className="client-toolbar-fields">
                  <input
                    type="search"
                    placeholder="Cari judul..."
                    value={pageSearch}
                    onChange={(e) => setPageSearch(e.target.value)}
                  />
                  <select value={pageSort} onChange={(e) => setPageSort(e.target.value)}>
                    <option value="updated">Terakhir Diubah</option>
                    <option value="title">Judul A-Z</option>
                  </select>
                </div>
              </div>

              {/* Page Cards Grid */}
              {loading ? (
                <p className="text-xs text-slate-500 py-6 text-center">Memuat daftar situs...</p>
              ) : filteredSites.length === 0 ? (
                <div className="client-empty-state">
                  <span>🔎</span>
                  <h2>Tidak Ada Landing Page Ditemukan</h2>
                  <p>Coba sesuaikan kata kunci pencarian atau tab filter Anda.</p>
                </div>
              ) : (
                <div className="client-page-grid">
                  {filteredSites.map((site) => (
                    <article key={site.id} className="client-page-card">
                      <div className="client-page-thumb">
                        <img
                          src="/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg"
                          alt={site.title}
                          onError={(e) => {
                            e.currentTarget.src = "/assets/hero-business-owner.png";
                          }}
                        />
                        <span className={`client-status-badge ${site.status}`}>
                          {site.status}
                        </span>
                      </div>

                      <div className="client-page-card-body">
                        <span className="client-template-name">{site.businessTypeId}</span>
                        <h2>{site.title}</h2>
                        <p className="client-public-url">instan.page/{site.slug}</p>

                        <div className="client-page-metrics">
                          <span>
                            <small>Views</small>
                            <strong>1.2k</strong>
                          </span>
                          <span>
                            <small>Leads</small>
                            <strong>48</strong>
                          </span>
                          <span>
                            <small>Clicks</small>
                            <strong>182</strong>
                          </span>
                          <span>
                            <small>Conv.</small>
                            <strong>4.0%</strong>
                          </span>
                        </div>

                        <p className="client-page-updated">
                          Diubah: {new Date(site.updatedAt).toLocaleDateString("id-ID")}
                        </p>

                        <div className="client-page-actions">
                          <div className="client-page-actions-main">
                            <Link href={`/editor/${site.id}`} className="client-action-main edit">
                              <span>✏️</span> <b>Edit</b>
                            </Link>

                            <a
                              href={`/${site.slug}`}
                              target="_blank"
                              rel="noreferrer"
                              className="client-action-main preview"
                            >
                              <span>👁️</span> <b>Preview</b>
                            </a>

                            <Link
                              href={`/dashboard/sites/${site.id}/leads`}
                              className="client-action-main preview"
                            >
                              <span>📩</span> <b>Leads</b>
                            </Link>

                            {site.status === "published" ? (
                              <button
                                type="button"
                                className="client-action-main"
                                onClick={() => setSiteToUnpublish(site)}
                              >
                                ⏹️ <b>Unpublish</b>
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="client-action-main publish"
                                onClick={() => setSiteToPublish(site)}
                              >
                                🚀 <b>Publish</b>
                              </button>
                            )}
                          </div>

                          <div className="client-page-actions-more">
                            <button type="button" onClick={() => setSiteToSettings(site)}>
                              <span>⚙️</span> Settings SEO
                            </button>
                            <button type="button" onClick={() => handleDuplicateSite(site.id)}>
                              <span>📋</span> Duplikat
                            </button>
                            <button type="button" onClick={() => handleArchiveSite(site.id)}>
                              <span>📦</span> Arsipkan
                            </button>
                            <button
                              type="button"
                              className="danger"
                              onClick={() => setSiteToDelete(site)}
                            >
                              <span>🗑️</span> Hapus Situs
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </section>
          )}

          {/* VIEW 3: LEADS */}
          {activeView === "leads" && (
            <section className="client-view">
              <div className="client-page-head">
                <div>
                  <span className="eyebrow">Lead Capture Inbox</span>
                  <h1>Manajemen Kontak & WA Leads</h1>
                  <p>Daftar calon prospek yang mengisi form di halaman landing page publik Anda.</p>
                </div>
              </div>

              <div className="client-toolbar">
                <div className="client-toolbar-fields grow">
                  <input
                    type="search"
                    placeholder="Cari nama, WA, atau landing page..."
                    value={leadSearch}
                    onChange={(e) => setLeadSearch(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && fetchLeads()}
                  />
                  <select 
                    value={leadStatusFilter} 
                    onChange={(e) => {
                      setLeadStatusFilter(e.target.value);
                      // fetchLeads dipanggil via useEffect nanti, tapi agar responsif kita bisa manual:
                    }}
                  >
                    <option value="all">Semua Status</option>
                    <option value="new">Baru</option>
                    <option value="contacted">Dihubungi</option>
                    <option value="closed">Selesai</option>
                  </select>
                  <button type="button" className="btn btn-secondary" onClick={fetchLeads}>Cari</button>
                </div>
                <div className="flex gap-2">
                  <a href={`/api/leads?format=csv${leadStatusFilter !== 'all' ? '&status=' + leadStatusFilter : ''}${leadSearch ? '&search=' + leadSearch : ''}`} className="btn btn-outline text-xs">
                    📥 Export CSV
                  </a>
                </div>
              </div>

              <div className="client-table-wrap">
                <table className="client-table">
                  <thead>
                    <tr>
                      <th>Nama & Prospek</th>
                      <th>WhatsApp</th>
                      <th>Landing Page</th>
                      <th>Catatan / Pesan</th>
                      <th>Tanggal</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {leads.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="text-center py-8 text-slate-500">
                          Belum ada data leads.
                        </td>
                      </tr>
                    ) : (
                      leads.map((lead) => (
                        <tr key={lead.id}>
                          <td>
                            <div className="client-table-person">
                              <i>{lead.name ? lead.name.substring(0, 2).toUpperCase() : "??"}</i>
                              <b>{lead.name || "Tanpa Nama"}</b>
                            </div>
                          </td>
                          <td>{lead.phone || "-"}</td>
                          <td>
                            {lead.site ? (
                              <a href={`/${lead.site.slug}`} target="_blank" rel="noreferrer" className="text-emerald-600 hover:underline">
                                {lead.site.title}
                              </a>
                            ) : (
                              "-"
                            )}
                          </td>
                          <td className="max-w-[200px] truncate" title={lead.message || ""}>
                            {lead.message || "-"}
                          </td>
                          <td>{new Date(lead.createdAt).toLocaleDateString("id-ID")}</td>
                          <td>
                            <select
                              value={lead.status}
                              onChange={(e) => updateLeadStatus(lead.id, e.target.value)}
                              className={`text-sm rounded py-1 px-2 border-0 cursor-pointer text-white font-medium ${lead.status === "new" ? "bg-emerald-500" : lead.status === "contacted" ? "bg-amber-500" : "bg-slate-500"}`}
                            >
                              <option value="new">Baru</option>
                              <option value="contacted">Dihubungi</option>
                              <option value="closed">Selesai</option>
                            </select>
                          </td>
                          <td>
                            <div className="flex items-center gap-2">
                              {lead.phone && (
                                <a
                                  href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="client-whatsapp-action"
                                >
                                  💬 WA
                                </a>
                              )}
                              <button
                                onClick={() => deleteLead(lead.id)}
                                className="text-rose-500 hover:bg-rose-50 p-1 rounded transition-colors text-sm"
                                title="Hapus Lead"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* VIEW 4: TEMPLATES */}
          {activeView === "templates" && (
            <section className="client-view">
              <div className="client-page-head">
                <div>
                  <span className="eyebrow">Template Ready-to-Use</span>
                  <h1>Pilih Template Desain Teruji Konversi</h1>
                  <p>Mulai cepat dengan susunan layout profesional yang disesuaikan untuk berbagai sektor bisnis.</p>
                </div>
              </div>

              <div className="client-template-library">
                <article className="client-template-card">
                  <img src="/assets/themes_thumbs/tema-klinik-gigi-thumbs.jpg" alt="Klinik Gigi Promo" />
                  <div>
                    <span>Klinik & Kesehatan</span>
                    <h2>Klinik Gigi Promo</h2>
                    <p>Layout bersih dengan form pendaftaran janji temu langsung ke WhatsApp klinik.</p>
                    <div>
                      <button className="btn btn-primary" type="button" onClick={() => setIsCreateModalOpen(true)}>
                        Gunakan Template
                      </button>
                    </div>
                  </div>
                </article>

                <article className="client-template-card">
                  <img src="/assets/themes_thumbs/tema-ebook-thumbs.jpg" alt="Ebook Launch Kit" />
                  <div>
                    <span>Digital Product</span>
                    <h2>Ebook & Lead Magnet</h2>
                    <p>Halaman penawaran download ebook gratis untuk mengumpulkan database calon pembeli.</p>
                    <div>
                      <button className="btn btn-primary" type="button" onClick={() => setIsCreateModalOpen(true)}>
                        Gunakan Template
                      </button>
                    </div>
                  </div>
                </article>

                <article className="client-template-card">
                  <img src="/assets/themes_thumbs/tema-event-thumbs.jpg" alt="Creative Summit" />
                  <div>
                    <span>Event & Seminar</span>
                    <h2>Creative Summit Event</h2>
                    <p>Desain atraktif dengan susunan rundown pembicara dan tombol tiket langsung.</p>
                    <div>
                      <button className="btn btn-primary" type="button" onClick={() => setIsCreateModalOpen(true)}>
                        Gunakan Template
                      </button>
                    </div>
                  </div>
                </article>
              </div>
            </section>
          )}

          {/* VIEW 5: BILLING */}
          {activeView === "billing" && (
            <section className="client-view">
              <div className="client-page-head">
                <div>
                  <span className="eyebrow">Langganan & Pembayaran</span>
                  <h1>Status Paket & Tagihan</h1>
                  <p>Kelola slot kuota landing page, paket langganan, dan riwayat transaksi pembayaran Midtrans Anda.</p>
                </div>
                <div>
                  <Link
                    href="/dashboard/billing"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs rounded-xl shadow-xs transition"
                  >
                    Buka Portal Billing Selengkapnya →
                  </Link>
                </div>
              </div>

              <div className="client-billing-grid">
                <article className="client-current-plan">
                  <span className="eyebrow">Paket Langganan</span>
                  <div className="client-current-plan-head">
                    <h2>Manajemen Billing Midtrans & Quota</h2>
                    <p>Integrasi pembayaran otomatis dan alur pemilihan situs saat downgrade (FR-12).</p>
                  </div>
                  <p className="text-xs text-slate-600 mt-2 mb-4">
                    Lihat detail kuota situs aktif, lakukan checkout paket Growth/Pro via Midtrans Snap, serta unduh riwayat invoice pembayaran Anda.
                  </p>

                  <Link
                    href="/dashboard/billing"
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl shadow-xs transition"
                  >
                    Kelola Paket & Tagihan di /dashboard/billing
                  </Link>
                </article>
              </div>
            </section>
          )}

          {/* VIEW 6: SETTINGS */}
          {activeView === "settings" && (
            <section className="client-view">
              <div className="client-page-head">
                <div>
                  <span className="eyebrow">Pengaturan Akun</span>
                  <h1>Profil & Keamanan Akun</h1>
                  <p>Perbarui kredensial login, kata sandi, dan manajemen data privasi Anda.</p>
                </div>
              </div>

              <div className="client-settings-form max-w-2xl bg-white border p-6 rounded-2xl shadow-xs space-y-6">
                {settingsStatus && (
                  <div className="p-3 bg-slate-100 rounded-lg text-xs font-semibold">
                    {settingsStatus}
                  </div>
                )}

                {/* Profile Form */}
                <form onSubmit={(e) => { e.preventDefault(); showToast("Profil diperbarui!"); }} className="space-y-4">
                  <h3 className="text-sm font-bold text-slate-800 border-b pb-2">Informasi Profil</h3>
                  <div className="client-settings-grid">
                    <label>
                      Nama Lengkap
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                      />
                    </label>

                    <label>
                      Alamat Email
                      <input
                        type="email"
                        disabled
                        value={profileEmail}
                        className="bg-slate-50 cursor-not-allowed"
                      />
                    </label>
                  </div>
                  <button type="submit" className="btn btn-secondary text-xs">Simpan Perubahan Profil</button>
                </form>

                {/* Password Form */}
                <form onSubmit={handlePasswordChange} className="space-y-4 pt-4 border-t">
                  <h3 className="text-sm font-bold text-slate-800 border-b pb-2">Ubah Kata Sandi</h3>
                  <div className="client-settings-grid">
                    <label>
                      Kata Sandi Saat Ini
                      <input
                        type="password"
                        required
                        value={currentPassword}
                        onChange={(e) => setCurrentPassword(e.target.value)}
                      />
                    </label>

                    <label>
                      Kata Sandi Baru
                      <input
                        type="password"
                        required
                        minLength={6}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                      />
                    </label>
                  </div>
                  <button
                    type="submit"
                    disabled={settingsLoading}
                    className="btn btn-primary text-xs"
                  >
                    {settingsLoading ? "Memproses..." : "Perbarui Kata Sandi"}
                  </button>
                </form>

                {/* Lead Notification Toggle */}
                <div className="pt-4 border-t">
                  <h3 className="text-sm font-bold text-slate-800 border-b pb-2 mb-4">Notifikasi Leads</h3>
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border">
                    <div>
                      <p className="font-semibold text-sm text-slate-800">Email Notifikasi Lead Baru</p>
                      <p className="text-xs text-slate-500 mt-1">Kirim email ke akun Anda setiap ada pengunjung yang mengisi form di situs Anda.</p>
                    </div>
                    <button
                      type="button"
                      disabled={notifToggleLoading}
                      onClick={async () => {
                        setNotifToggleLoading(true);
                        try {
                          const res = await fetch("/api/user/settings", {
                            method: "PATCH",
                            headers: { "Content-Type": "application/json" },
                            body: JSON.stringify({ leadNotifEnabled: !leadNotifEnabled }),
                          });
                          const data = await res.json();
                          if (data.success) {
                            setLeadNotifEnabled(data.data.leadNotifEnabled);
                            showToast(data.data.leadNotifEnabled ? "✅ Notifikasi lead diaktifkan" : "🔕 Notifikasi lead dinonaktifkan");
                          }
                        } catch (e) {
                          showToast("Gagal mengubah pengaturan notifikasi");
                        } finally {
                          setNotifToggleLoading(false);
                        }
                      }}
                      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-colors ${
                        leadNotifEnabled ? "bg-emerald-500" : "bg-slate-300"
                      } ${notifToggleLoading ? "opacity-60 cursor-wait" : "cursor-pointer"}`}
                    >
                      <span className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                        leadNotifEnabled ? "translate-x-6" : "translate-x-1"
                      }`} />
                    </button>
                  </div>
                </div>

                {/* Data Export & Account Deletion */}
                <div className="pt-6 border-t space-y-3">
                  <h3 className="text-sm font-bold text-slate-800">Privasi & Ekspor Data</h3>
                  <div className="flex gap-3">
                    <button type="button" onClick={handleExportData} className="btn btn-secondary text-xs">
                      📥 Unduh Data Akun (JSON)
                    </button>
                    <button type="button" onClick={handleDeleteAccountRequest} className="btn text-xs text-red-600 border border-red-200 bg-red-50 hover:bg-red-100">
                      ⚠️ Ajukan Hapus Akun
                    </button>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* VIEW 7: LOGS */}
          {activeView === "logs" && (
            <section className="client-view">
              <div className="client-page-head">
                <div>
                  <span className="eyebrow">Keamanan & Audit Log</span>
                  <h1>Activity Logs Timeline</h1>
                  <p>Catatan riwayat aktivitas login dan manipulasi data pada akun Anda.</p>
                </div>
              </div>

              <div className="bg-white border rounded-2xl p-6 shadow-xs">
                {loadingLogs ? (
                  <p className="text-xs text-slate-500">Memuat activity log...</p>
                ) : activityLogs.length === 0 ? (
                  <p className="text-xs text-slate-500">Belum ada catatan aktivitas.</p>
                ) : (
                  <div className="space-y-4">
                    {activityLogs.map((log) => (
                      <div key={log.id} className="flex gap-4 items-start text-xs border-b pb-3">
                        <span className="p-2 rounded-lg bg-emerald-100 text-emerald-900 font-bold">
                          ⚡
                        </span>
                        <div>
                          <strong className="block text-slate-900 font-bold">{log.activity}</strong>
                          <span className="text-slate-500">
                            {new Date(log.createdAt).toLocaleString("id-ID")}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Modal: Buat Landing Page Baru */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-md p-6 rounded-2xl bg-white border shadow-2xl space-y-4">
            <h2 className="text-lg font-bold text-slate-900">Buat Landing Page Baru</h2>

            {createError && (
              <p className="text-xs font-semibold text-red-600 p-2 bg-red-50 rounded">
                {createError}
              </p>
            )}

            <form onSubmit={handleCreateSite} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold mb-1">Judul Landing Page</label>
                <input
                  type="text"
                  required
                  placeholder="Contoh: Promo Spesial Akhir Tahun"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Kategori Bisnis</label>
                <select
                  value={newBusinessType}
                  onChange={(e) => setNewBusinessType(e.target.value)}
                  className="w-full px-3 py-2 border rounded-lg text-sm"
                >
                  <option value="klinik-gigi">Klinik & Kesehatan</option>
                  <option value="ebook">Digital Product / Ebook</option>
                  <option value="event">Event & Seminar</option>
                  <option value="kuliner">Kuliner & Cafe</option>
                  <option value="fashion">Fashion & Apparel</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setIsCreateModalOpen(false)}
                  className="px-4 py-2 border rounded-lg text-xs font-bold"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="px-4 py-2 bg-slate-900 text-white rounded-lg text-xs font-bold hover:bg-slate-800"
                >
                  {creating ? "Membuat..." : "Buat di Puck Editor"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Publish */}
      {siteToPublish && (
        <PublishModal
          siteId={siteToPublish.id}
          siteTitle={siteToPublish.title}
          currentSlug={siteToPublish.slug}
          open={true}
          onClose={() => setSiteToPublish(null)}
          onPublished={() => {
            setSiteToPublish(null);
            fetchSites();
            showToast("Situs berhasil di-publish!");
          }}
        />
      )}

      {/* Modal: Unpublish */}
      {siteToUnpublish && (
        <UnpublishModal
          siteId={siteToUnpublish.id}
          siteTitle={siteToUnpublish.title}
          slug={siteToUnpublish.slug}
          open={true}
          onClose={() => setSiteToUnpublish(null)}
          onUnpublished={() => {
            setSiteToUnpublish(null);
            fetchSites();
            showToast("Situs berhasil di-unpublish");
          }}
        />
      )}

      {/* Modal: Konfirmasi Hapus */}
      {siteToDelete && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="w-full max-w-sm p-6 rounded-2xl bg-white border shadow-2xl space-y-4">
            <h2 className="text-lg font-bold text-red-600">Hapus Landing Page?</h2>
            <p className="text-xs text-slate-600">
              Apakah Anda yakin ingin menghapus <strong>{siteToDelete.title}</strong>? Tindakan ini tidak dapat dibatalkan.
            </p>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setSiteToDelete(null)}
                className="px-3 py-1.5 text-xs border rounded-lg"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => handleDeleteSite(siteToDelete.id)}
                className="px-4 py-1.5 text-xs font-bold text-white bg-red-600 rounded-lg hover:bg-red-700"
              >
                Ya, Hapus Permanen
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal: Site Settings (SEO & Sosial Media) */}
      {siteToSettings && (
        <SiteSettingsModal
          site={siteToSettings}
          open={true}
          onClose={() => setSiteToSettings(null)}
          onSaved={() => {
            fetchSites();
            showToast("Pengaturan SEO berhasil disimpan! ✅");
          }}
        />
      )}
    </div>
  );
}
