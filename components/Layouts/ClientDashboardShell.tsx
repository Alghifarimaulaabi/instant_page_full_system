"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter, usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import {
  LayoutDashboard,
  Globe,
  Users,
  LayoutTemplate,
  CreditCard,
  Settings,
  Activity,
  Shield,
  Menu,
  X,
  Search,
  Bell,
  User,
  LogOut,
  Sun,
  Moon,
  Sparkles,
  ChevronRight,
  Pin,
  ArrowUp,
} from "lucide-react";

interface ClientDashboardShellProps {
  children: React.ReactNode;
  activeView?: "overview" | "pages" | "leads" | "templates" | "billing" | "settings" | "logs";
  onViewChange?: (view: "overview" | "pages" | "leads" | "templates" | "billing" | "settings" | "logs") => void;
}

interface SidebarTooltipProps {
  label: string;
  sublabel?: string;
  badge?: string;
  isActive?: boolean;
  isCollapsed: boolean;
  children: React.ReactNode;
}

function SidebarTooltip({
  label,
  sublabel,
  badge,
  isActive = false,
  isCollapsed,
  children,
}: SidebarTooltipProps) {
  const [clickedOpen, setClickedOpen] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const handleClick = () => {
    if (!isCollapsed) return;
    setClickedOpen(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setClickedOpen(false);
    }, 1800);
  };

  if (!isCollapsed) {
    return <>{children}</>;
  }

  return (
    <div
      className="relative flex items-center justify-center w-full group/tooltip cursor-pointer"
      onClick={handleClick}
    >
      {children}

      <div
        role="tooltip"
        className={`absolute left-full ml-3 top-1/2 -translate-y-1/2 z-[150] pointer-events-none flex items-center transition-all duration-200 ease-out origin-left ${
          clickedOpen
            ? "opacity-100 scale-100 translate-x-0"
            : "opacity-0 scale-95 -translate-x-1 group-hover/tooltip:opacity-100 group-hover/tooltip:scale-100 group-hover/tooltip:translate-x-0"
        }`}
      >
        {/* Pointer Diamond Arrow */}
        <div className="w-2.5 h-2.5 bg-[var(--surface)] border-l border-b border-[var(--line)] rotate-45 -mr-1.5 z-10 shrink-0 shadow-2xs" />

        {/* Floating Tooltip Card */}
        <div className="bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] shadow-xl rounded-xl px-3.5 py-2 whitespace-nowrap flex items-center gap-3 backdrop-blur-md">
          <div className="flex flex-col text-left">
            <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-1.5">
              {label}
              {isActive && (
                <span className="w-2 h-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.6)] animate-pulse shrink-0" />
              )}
            </span>
            {sublabel && (
              <span className="text-[10px] font-medium text-[var(--muted)]">{sublabel}</span>
            )}
          </div>

          {badge ? (
            <span
              className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${
                isActive
                  ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                  : "bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--line)]"
              }`}
            >
              {badge}
            </span>
          ) : isActive ? (
            <span className="text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30">
              Aktif
            </span>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default function ClientDashboardShell({
  children,
  activeView = "overview",
  onViewChange,
}: ClientDashboardShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();

  // Layout & Theme State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguage] = useState<"id" | "en">("id");
  const [globalSearch, setGlobalSearch] = useState("");

  // Restore sidebar collapse state from localStorage
  useEffect(() => {
    const savedCollapsed = localStorage.getItem("ip-sidebar-collapsed");
    if (savedCollapsed === "true") {
      setIsCollapsed(true);
    }
  }, []);

  const toggleCollapse = () => {
    const nextState = !isCollapsed;
    setIsCollapsed(nextState);
    localStorage.setItem("ip-sidebar-collapsed", String(nextState));
  };

  // Plan Quota State
  const [activePlan, setActivePlan] = useState<{
    name: string;
    maxSites: number;
    currentSites: number;
    hasPlan: boolean;
  }>({ name: "Belum Berlangganan", maxSites: 0, currentSites: 0, hasPlan: false });

  // Notification read state
  const NOTIF_STORAGE_KEY = "ip-notifications-read";
  const SYSTEM_NOTIFICATIONS = [
    { id: "welcome", type: "success" as const, title: "Selamat Datang!", getMessage: (plan: string) => `Akun InstanPage Anda aktif dengan Paket ${plan}.` },
    { id: "domain-setup", type: "info" as const, title: "Setup Domain", getMessage: () => "Selesaikan setup domain untuk performa SEO terbaik." },
  ];
  const [readNotifIds, setReadNotifIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const stored = localStorage.getItem(NOTIF_STORAGE_KEY);
      if (stored) setReadNotifIds(new Set(JSON.parse(stored)));
    } catch {
      /* ignore */
    }
  }, []);

  const unreadCount = SYSTEM_NOTIFICATIONS.filter((n) => !readNotifIds.has(n.id)).length;

  const markNotifRead = (id: string) => {
    setReadNotifIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify([...next]));
      return next;
    });
  };

  const markAllNotifsRead = () => {
    const allIds = SYSTEM_NOTIFICATIONS.map((n) => n.id);
    setReadNotifIds(new Set(allIds));
    localStorage.setItem(NOTIF_STORAGE_KEY, JSON.stringify(allIds));
  };

  const accountMenuRef = useRef<HTMLDivElement>(null);
  const notifMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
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

  // Theme Sync
  useEffect(() => {
    const savedTheme = localStorage.getItem("ip-theme") as "light" | "dark" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.setAttribute("data-theme", savedTheme);
    } else {
      document.documentElement.setAttribute("data-theme", "light");
    }
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem("ip-theme", nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  // Fetch Plan & Quota Summary
  useEffect(() => {
    const fetchQuota = async () => {
      try {
        const [subRes, siteRes] = await Promise.all([
          fetch("/api/billing/subscription"),
          fetch("/api/sites"),
        ]);
        const subJson = await subRes.json();
        const siteJson = await siteRes.json();

        const currentSitesCount = siteJson.success && Array.isArray(siteJson.data) ? siteJson.data.length : 0;

        if (subJson.success && subJson.data?.plan) {
          setActivePlan({
            name: subJson.data.plan.name,
            maxSites: subJson.data.plan.maxSites,
            currentSites: currentSitesCount,
            hasPlan: true,
          });
        } else {
          setActivePlan({
            name: "Belum Berlangganan",
            maxSites: 0,
            currentSites: currentSitesCount,
            hasPlan: false,
          });
        }
      } catch (e) {
        console.error("Gagal memuat kuota sidebar:", e);
      }
    };
    fetchQuota();
  }, [pathname]);

  const handleNavClick = (
    view: "overview" | "pages" | "leads" | "templates" | "billing" | "settings" | "logs",
    targetHref?: string
  ) => {
    setSidebarOpen(false);
    setAccountMenuOpen(false);
    setNotifMenuOpen(false);
    if (targetHref) {
      router.push(targetHref);
    } else if (view === "billing") {
      router.push("/dashboard/billing");
    } else if (pathname !== "/dashboard") {
      router.push(`/dashboard?view=${view}`);
    } else {
      if (onViewChange) {
        onViewChange(view);
      }
    }
  };

  const isBillingRoute = pathname === "/dashboard/billing";

  return (
    <div className="dashboard-app min-h-screen bg-[var(--bg)] text-[var(--ink)] font-sans antialiased">
      <div className={`client-dashboard-shell ${isCollapsed ? "collapsed" : ""}`}>
        {/* SIDEBAR PERSISTEN */}
        <aside className={`client-sidebar ${sidebarOpen ? "open" : ""} ${isCollapsed ? "collapsed" : ""} bg-[var(--surface)] border-r border-[var(--line)] flex flex-col justify-between`}>
          <div>
            <div className="client-sidebar-head flex items-center justify-between">
              <SidebarTooltip
                label="instan.page"
                sublabel="Dashboard Utama"
                isCollapsed={isCollapsed}
              >
                <Link href="/dashboard" className="brand flex items-center group" title={isCollapsed ? undefined : "instan.page"}>
                  <div className="brand-full flex items-center">
                    <Image
                      src={theme === "dark" ? "/assets/logo/logo-light.svg" : "/assets/logo/logo-dark.svg"}
                      alt="instan.page"
                      width={130}
                      height={30}
                      className="h-7 w-auto object-contain"
                      priority
                    />
                  </div>
                  <div className="brand-compact items-center justify-center hidden">
                    <Image
                      src="/assets/logo/fav-icon.svg"
                      alt="instan.page"
                      width={36}
                      height={36}
                      className="w-9 h-9 object-contain"
                      priority
                    />
                  </div>
                </Link>
              </SidebarTooltip>

              {/* Close Button Mobile */}
              <button
                className="md:hidden client-sidebar-close flex items-center justify-center p-2 rounded-xl text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition focus-visible:ring-2 focus-visible:ring-emerald-500"
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup menu"
              >
                <X className="w-5 h-5 text-[var(--muted)]" />
              </button>
            </div>

            <nav className="client-sidebar-nav space-y-1">
              <SidebarTooltip
                label="Overview"
                sublabel="Ringkasan Kinerja"
                isActive={!isBillingRoute && activeView === "overview"}
                isCollapsed={isCollapsed}
              >
                <button
                  type="button"
                  className={!isBillingRoute && activeView === "overview" ? "active" : ""}
                  onClick={() => handleNavClick("overview")}
                  title={isCollapsed ? undefined : "Overview"}
                >
                  <span className="nav-icon">
                    <LayoutDashboard className="w-4 h-4" />
                  </span>
                  <b className="sidebar-label whitespace-nowrap">Overview</b>
                </button>
              </SidebarTooltip>

              <SidebarTooltip
                label="Landing Pages"
                sublabel="Kelola Situs & Halaman"
                isActive={!isBillingRoute && activeView === "pages"}
                isCollapsed={isCollapsed}
              >
                <button
                  type="button"
                  className={!isBillingRoute && activeView === "pages" ? "active" : ""}
                  onClick={() => handleNavClick("pages")}
                  title={isCollapsed ? undefined : "Landing Pages"}
                >
                  <span className="nav-icon">
                    <Globe className="w-4 h-4" />
                  </span>
                  <b className="sidebar-label whitespace-nowrap">Landing Pages</b>
                </button>
              </SidebarTooltip>

              <SidebarTooltip
                label="Leads & WA"
                sublabel="Kontak & Prospek Masuk"
                isActive={!isBillingRoute && activeView === "leads"}
                isCollapsed={isCollapsed}
              >
                <button
                  type="button"
                  className={!isBillingRoute && activeView === "leads" ? "active" : ""}
                  onClick={() => handleNavClick("leads")}
                  title={isCollapsed ? undefined : "Leads & WA"}
                >
                  <span className="nav-icon">
                    <Users className="w-4 h-4" />
                  </span>
                  <b className="sidebar-label whitespace-nowrap">Leads & WA</b>
                </button>
              </SidebarTooltip>

              <SidebarTooltip
                label="Template Library"
                sublabel="Desain Siap Pakai"
                isActive={!isBillingRoute && activeView === "templates"}
                isCollapsed={isCollapsed}
              >
                <button
                  type="button"
                  className={!isBillingRoute && activeView === "templates" ? "active" : ""}
                  onClick={() => handleNavClick("templates")}
                  title={isCollapsed ? undefined : "Template Library"}
                >
                  <span className="nav-icon">
                    <LayoutTemplate className="w-4 h-4" />
                  </span>
                  <b className="sidebar-label whitespace-nowrap">Template Library</b>
                </button>
              </SidebarTooltip>

              <SidebarTooltip
                label="Paket & Billing"
                sublabel="Status Langganan & Quota"
                isActive={isBillingRoute || activeView === "billing"}
                isCollapsed={isCollapsed}
              >
                <button
                  type="button"
                  className={isBillingRoute || activeView === "billing" ? "active" : ""}
                  onClick={() => handleNavClick("billing", "/dashboard/billing")}
                  title={isCollapsed ? undefined : "Paket & Billing"}
                >
                  <span className="nav-icon">
                    <CreditCard className="w-4 h-4" />
                  </span>
                  <b className="sidebar-label whitespace-nowrap">Paket & Billing</b>
                </button>
              </SidebarTooltip>

              <SidebarTooltip
                label="Pengaturan Akun"
                sublabel="Profil & Keamanan"
                isActive={!isBillingRoute && activeView === "settings"}
                isCollapsed={isCollapsed}
              >
                <button
                  type="button"
                  className={!isBillingRoute && activeView === "settings" ? "active" : ""}
                  onClick={() => handleNavClick("settings")}
                  title={isCollapsed ? undefined : "Pengaturan Akun"}
                >
                  <span className="nav-icon">
                    <Settings className="w-4 h-4" />
                  </span>
                  <b className="sidebar-label whitespace-nowrap">Pengaturan Akun</b>
                </button>
              </SidebarTooltip>

              <SidebarTooltip
                label="Activity Logs"
                sublabel="Riwayat Aktivitas System"
                isActive={!isBillingRoute && activeView === "logs"}
                isCollapsed={isCollapsed}
              >
                <button
                  type="button"
                  className={!isBillingRoute && activeView === "logs" ? "active" : ""}
                  onClick={() => handleNavClick("logs")}
                  title={isCollapsed ? undefined : "Activity Logs"}
                >
                  <span className="nav-icon">
                    <Activity className="w-4 h-4" />
                  </span>
                  <b className="sidebar-label whitespace-nowrap">Activity Logs</b>
                </button>
              </SidebarTooltip>

              {session?.user?.role === "superadmin" && (
                <SidebarTooltip
                  label="Superadmin Panel"
                  sublabel="Akses Kelola System"
                  badge="ADMIN"
                  isCollapsed={isCollapsed}
                >
                  <Link
                    href="/admin"
                    className="superadmin-nav-item flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-xl hover:bg-amber-500/20 transition mt-3"
                    title={isCollapsed ? undefined : "Superadmin Panel"}
                  >
                    <div className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                      <span className="sidebar-label whitespace-nowrap">Superadmin Panel</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 shrink-0 sidebar-label" />
                  </Link>
                </SidebarTooltip>
              )}
            </nav>
          </div>

          <div>
            {/* SIDEBAR PREFERENCES */}
            <div className="client-sidebar-preferences pt-4 border-t border-[var(--line)]">
              <span className="client-sidebar-preferences-title text-[10px] font-extrabold uppercase tracking-wider text-[var(--muted)] block mb-2">
                Preferensi Tampilan
              </span>
              <div className="preferences-wrapper flex items-center justify-between gap-2">
                <SidebarTooltip
                  label={`Bahasa (${language.toUpperCase()})`}
                  sublabel="Klik untuk ganti bahasa"
                  isCollapsed={isCollapsed}
                >
                  <button
                    className="language-toggle flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] text-xs font-bold text-[var(--ink)] hover:border-emerald-500 transition cursor-pointer"
                    type="button"
                    onClick={() => setLanguage(language === "id" ? "en" : "id")}
                    title={isCollapsed ? undefined : `Bahasa: ${language.toUpperCase()}`}
                  >
                    <span>{language.toUpperCase()}</span>
                  </button>
                </SidebarTooltip>

                <SidebarTooltip
                  label={`Tema ${theme === "light" ? "Terang" : "Gelap"}`}
                  sublabel="Klik untuk ganti mode"
                  isCollapsed={isCollapsed}
                >
                  <button
                    className="client-sidebar-theme flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] text-xs font-semibold text-[var(--ink)] hover:border-emerald-500 transition cursor-pointer"
                    type="button"
                    onClick={toggleTheme}
                    title={isCollapsed ? undefined : `Tema: ${theme}`}
                  >
                    {theme === "light" ? (
                      <>
                        <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                        <span className="sidebar-label">Light</span>
                      </>
                    ) : (
                      <>
                        <Moon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="sidebar-label">Dark</span>
                      </>
                    )}
                  </button>
                </SidebarTooltip>
              </div>
            </div>

            {/* PLAN QUOTA WIDGET */}
            <div className="client-sidebar-plan mt-4">
              <div className="client-sidebar-plan-full border border-[var(--line)] bg-[var(--surface-soft)] rounded-2xl p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div
                    className="client-plan-ring shrink-0 w-11 h-11 rounded-full flex items-center justify-center font-extrabold text-xs text-[var(--ink)]"
                    style={{
                      background: `conic-gradient(#10b981 ${
                        Math.round((activePlan.currentSites / Math.max(activePlan.maxSites, 1)) * 360)
                      }deg, var(--line) 0deg)`,
                      padding: "2px",
                    }}
                  >
                    <div className="w-full h-full rounded-full bg-[var(--surface-soft)] flex items-center justify-center flex-col">
                      <span className="text-[11px] font-black leading-none text-[var(--ink)]">{activePlan.currentSites}</span>
                      <span className="text-[9px] text-[var(--muted)] leading-none">/{activePlan.maxSites}</span>
                    </div>
                  </div>
                  <div className="min-w-0 flex-1">
                    <strong className="block text-xs font-bold text-[var(--ink)] truncate leading-tight">
                      {activePlan.hasPlan ? `Paket ${activePlan.name}` : activePlan.name}
                    </strong>
                    <span className="text-[10px] text-[var(--muted)] block truncate mt-0.5">
                      {activePlan.currentSites}/{activePlan.maxSites} halaman aktif
                    </span>
                    <div className="mt-1.5 h-1.5 rounded-full bg-[var(--line)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-emerald-500 transition-all"
                        style={{ width: `${Math.min(100, Math.round((activePlan.currentSites / Math.max(activePlan.maxSites, 1)) * 100))}%` }}
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleNavClick("billing", "/dashboard/billing")}
                  className="w-full py-2 px-3 bg-emerald-800 hover:bg-emerald-900 active:scale-95 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <ArrowUp className="w-3.5 h-3.5" />
                  {activePlan.hasPlan ? "Tingkatkan Paket" : "Pilih Paket"}
                </button>
              </div>

              <div className="client-sidebar-plan-compact hidden border border-[var(--line)] bg-[var(--surface-soft)] rounded-2xl py-3 px-1.5">
                <SidebarTooltip
                  label={activePlan.hasPlan ? `Paket ${activePlan.name}` : "Belum Berlangganan"}
                  sublabel={`${activePlan.currentSites}/${activePlan.maxSites} Halaman Aktif`}
                  badge="UPGRADE"
                  isCollapsed={isCollapsed}
                >
                  <button
                    type="button"
                    onClick={() => handleNavClick("billing", "/dashboard/billing")}
                    className="w-full flex flex-col items-center justify-center gap-2.5 group cursor-pointer"
                    title={isCollapsed ? undefined : `Paket ${activePlan.name}: ${activePlan.currentSites}/${activePlan.maxSites} halaman.`}
                  >
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-black text-[var(--ink)] group-hover:scale-105 transition shrink-0"
                      style={{
                        background: `conic-gradient(#10b981 ${
                          Math.round((activePlan.currentSites / Math.max(activePlan.maxSites, 1)) * 360)
                        }deg, var(--line) 0deg)`,
                        padding: "2px",
                      }}
                    >
                      <div className="w-full h-full rounded-full bg-[var(--surface-soft)] flex items-center justify-center">
                        <span className="text-[10px] font-black text-[var(--ink)]">{activePlan.currentSites}</span>
                      </div>
                    </div>

<<<<<<< HEAD
                    <div className="w-8 h-8 rounded-xl bg-emerald-600 group-hover:bg-emerald-700 flex items-center justify-center transition shadow-xs">
                      <ArrowUp className="w-4 h-4 text-white" />
                    </div>
                  </button>
                </SidebarTooltip>
=======
                  <div className="w-8 h-8 rounded-xl bg-emerald-800 group-hover:bg-emerald-900 flex items-center justify-center transition shadow-xs">
                    <ArrowUp className="w-4 h-4 text-white" />
                  </div>
                </button>
>>>>>>> b5e9870deadbe76120449d78fe0d4a6de1a15038
              </div>
            </div>
          </div>
        </aside>

        {/* MOBILE BACKDROP */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-xs md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MAIN DASHBOARD CONTENT */}
        <div className="client-dashboard-content min-w-0">
          <header className="client-topbar sticky top-0 z-40 bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--line)] px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                className="md:hidden p-2 rounded-xl border border-[var(--line)] text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)] transition cursor-pointer"
                type="button"
                onClick={() => setSidebarOpen(!sidebarOpen)}
                aria-label="Buka menu navigasi"
              >
                <Menu className="w-5 h-5" />
              </button>

              <button
                className="hidden md:flex p-2 rounded-xl border border-[var(--line)] client-sidebar-toggle-btn bg-[var(--surface-soft)] hover:bg-emerald-500/10 hover:border-emerald-500 transition cursor-pointer"
                type="button"
                onClick={toggleCollapse}
                aria-label={isCollapsed ? "Perluas Sidebar" : "Perkecil Sidebar"}
                title={isCollapsed ? "Perluas Sidebar" : "Perkecil Sidebar"}
              >
                <Menu className="w-4 h-4" />
              </button>
            </div>

            <div className="client-search flex-1 max-w-md bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl px-3 py-2 flex items-center gap-2 focus-within:border-emerald-500 focus-within:ring-2 focus-within:ring-emerald-500/20 transition">
              <Search className="w-4 h-4 text-[var(--muted)] shrink-0" />
              <input
                type="search"
                placeholder="Cari landing page atau slug..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                className="w-full bg-transparent text-xs text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
              />
            </div>

            <div className="client-topbar-actions flex items-center gap-3">
              <div className="relative" ref={notifMenuRef}>
                <button
                  className="p-2.5 rounded-xl border border-[var(--line)] text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-emerald-500/10 transition relative cursor-pointer"
                  type="button"
                  onClick={() => {
                    setAccountMenuOpen(false);
                    setNotifMenuOpen(!notifMenuOpen);
                  }}
                  aria-label="Notifikasi"
                >
                  <Bell className="w-4 h-4 text-[var(--ink)]" />
                  {unreadCount > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-700 rounded-full" />
                  )}
                </button>

                {notifMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xl p-4 z-50 text-xs space-y-3 animate-in zoom-in-95 duration-150">
                    <div className="flex justify-between items-center border-b border-[var(--line)] pb-2">
                      <strong className="text-[var(--ink)] font-bold">Notifikasi Sistem</strong>
                      {unreadCount > 0 ? (
                        <button
                          type="button"
                          onClick={markAllNotifsRead}
                          className="text-[10px] text-emerald-700 dark:text-emerald-400 font-bold hover:underline cursor-pointer"
                        >
                          Tandai Semua Dibaca
                        </button>
                      ) : (
                        <span className="text-[10px] text-[var(--muted)]">Semua Dibaca</span>
                      )}
                    </div>
                    <div className="space-y-2">
                      {SYSTEM_NOTIFICATIONS.map((notif) => {
                        const isRead = readNotifIds.has(notif.id);
                        return (
                          <button
                            key={notif.id}
                            type="button"
                            onClick={() => markNotifRead(notif.id)}
                            className={`w-full text-left p-2.5 rounded-xl border flex items-start gap-2 transition cursor-pointer ${
                              isRead
                                ? "bg-[var(--surface-soft)] text-[var(--muted)] border-[var(--line)]"
                                : notif.type === "success"
                                  ? "bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 border-emerald-500/20"
                                  : "bg-amber-500/10 text-amber-900 dark:text-amber-200 border-amber-500/20"
                            }`}
                          >
                            {notif.type === "success" ? (
                              <Sparkles className={`w-4 h-4 shrink-0 mt-0.5 ${isRead ? "text-[var(--muted)]" : "text-emerald-600"}`} />
                            ) : (
                              <Pin className={`w-4 h-4 shrink-0 mt-0.5 ${isRead ? "text-[var(--muted)]" : "text-amber-500"}`} />
                            )}
                            <div>
                              {!isRead && (
                                <span className="inline-block w-1.5 h-1.5 bg-emerald-600 rounded-full mr-1.5 align-middle" />
                              )}
                              <strong>{notif.title}</strong>{" "}
                              {notif.getMessage(activePlan.name)}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>

              <div className="client-account relative" ref={accountMenuRef}>
                <button
                  className="client-account-button flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] text-xs font-semibold hover:border-emerald-500 transition cursor-pointer"
                  type="button"
                  onClick={() => {
                    setNotifMenuOpen(false);
                    setAccountMenuOpen(!accountMenuOpen);
                  }}
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-800 text-white flex items-center justify-center font-extrabold text-xs shrink-0">
                    {session?.user?.name?.[0]?.toUpperCase() || "U"}
                  </div>
                  <span className="hidden sm:inline max-w-[100px] truncate">{session?.user?.name || "User"}</span>
                </button>

                {accountMenuOpen && (
                  <div className="client-account-menu absolute right-0 top-full mt-2 w-48 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xl p-2 z-50 text-xs space-y-1 animate-in zoom-in-95 duration-150">
                    <button
                      onClick={() => {
                        setAccountMenuOpen(false);
                        handleNavClick("settings");
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-[var(--surface-soft)] text-[var(--ink)] font-medium transition flex items-center gap-2 cursor-pointer"
                    >
                      <User className="w-3.5 h-3.5 text-[var(--muted)]" />
                      Profil & Pengaturan
                    </button>
                    <button
                      onClick={() => {
                        setAccountMenuOpen(false);
                        handleNavClick("billing", "/dashboard/billing");
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-[var(--surface-soft)] text-[var(--ink)] font-medium transition flex items-center gap-2 cursor-pointer"
                    >
                      <CreditCard className="w-3.5 h-3.5 text-[var(--muted)]" />
                      Paket & Billing
                    </button>
                    <hr className="my-1 border-[var(--line)]" />
                    <button
                      onClick={() => {
                        setAccountMenuOpen(false);
                        setShowLogoutModal(true);
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold transition flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Keluar Akun
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          <main className="client-main px-4 md:px-8 py-6 md:py-8">
            {children}
          </main>
        </div>
      </div>

      {/* MODAL POPUP KONFIRMASI LOGOUT */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[300] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-[var(--surface)] border border-[var(--line)] w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4 text-left">
            <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400">
              <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20">
                <LogOut className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-[var(--ink)] tracking-tight">
                Konfirmasi Keluar Akun
              </h3>
            </div>

            <p className="text-xs text-[var(--muted)] leading-relaxed font-medium">
              Apakah Anda yakin ingin keluar dari akun InstanPage Anda? Anda perlu login kembali untuk mengakses dashboard.
            </p>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 text-xs font-bold border border-[var(--line)] rounded-xl text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)] transition cursor-pointer"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowLogoutModal(false);
                  signOut({ redirectTo: "/login" });
                }}
                className="px-4 py-2 text-xs font-bold rounded-xl text-white bg-rose-600 hover:bg-rose-700 transition cursor-pointer"
              >
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
