"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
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
} from "lucide-react";

interface DashboardShellProps {
  children: React.ReactNode;
  activeView?: "overview" | "pages" | "leads" | "templates" | "billing" | "settings" | "logs";
}

export default function DashboardShell({
  children,
  activeView = "billing",
}: DashboardShellProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();

  // Layout & Theme State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [language, setLanguage] = useState<"id" | "en">("id");
  const [globalSearch, setGlobalSearch] = useState("");

  // Plan Quota State
  const [activePlan, setActivePlan] = useState<{
    name: string;
    maxSites: number;
    currentSites: number;
  }>({ name: "Starter", maxSites: 1, currentSites: 0 });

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

        if (subJson.success && subJson.data?.plan) {
          setActivePlan({
            name: subJson.data.plan.name,
            maxSites: subJson.data.plan.maxSites,
            currentSites: siteJson.success && Array.isArray(siteJson.data) ? siteJson.data.length : 0,
          });
        }
      } catch (e) {
        console.error("Gagal memuat kuota sidebar:", e);
      }
    };
    fetchQuota();
  }, [pathname]);

  const handleNavClick = (href: string) => {
    setSidebarOpen(false);
    router.push(href);
  };

  const isBillingActive = pathname === "/dashboard/billing" || activeView === "billing";

  return (
    <div className="dashboard-app min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <div className="client-dashboard-shell">
        {/* SIDEBAR PERSISTEN */}
        <aside className={`client-sidebar ${sidebarOpen ? "open" : ""}`}>
          <div className="client-sidebar-head">
            <Link href="/dashboard" className="brand">
              <span className="text-xl font-black tracking-tight text-[var(--ink)]">
                instan<span className="text-emerald-500">.page</span>
              </span>
            </Link>
            <button
              className="client-sidebar-close flex items-center justify-center"
              type="button"
              onClick={() => setSidebarOpen(false)}
              aria-label="Tutup menu"
            >
              <X className="w-5 h-5 text-[var(--muted)]" />
            </button>
          </div>

          <nav className="client-sidebar-nav">
            <button
              type="button"
              className={!isBillingActive && activeView === "overview" ? "active" : ""}
              onClick={() => handleNavClick("/dashboard")}
            >
              <div>
                <span>
                  <LayoutDashboard className="w-4 h-4" />
                </span>
                <b>Overview</b>
              </div>
            </button>

            <button
              type="button"
              className={!isBillingActive && activeView === "pages" ? "active" : ""}
              onClick={() => handleNavClick("/dashboard")}
            >
              <div>
                <span>
                  <Globe className="w-4 h-4" />
                </span>
                <b>Landing Pages</b>
              </div>
            </button>

            <button
              type="button"
              className={!isBillingActive && activeView === "leads" ? "active" : ""}
              onClick={() => handleNavClick("/dashboard")}
            >
              <div>
                <span>
                  <Users className="w-4 h-4" />
                </span>
                <b>Leads & WA</b>
              </div>
            </button>

            <button
              type="button"
              className={!isBillingActive && activeView === "templates" ? "active" : ""}
              onClick={() => handleNavClick("/dashboard")}
            >
              <div>
                <span>
                  <LayoutTemplate className="w-4 h-4" />
                </span>
                <b>Template Library</b>
              </div>
            </button>

            <button
              type="button"
              className={isBillingActive ? "active" : ""}
              onClick={() => handleNavClick("/dashboard/billing")}
            >
              <div>
                <span>
                  <CreditCard className="w-4 h-4" />
                </span>
                <b>Paket & Billing</b>
              </div>
            </button>

            <button
              type="button"
              className={!isBillingActive && activeView === "settings" ? "active" : ""}
              onClick={() => handleNavClick("/dashboard")}
            >
              <div>
                <span>
                  <Settings className="w-4 h-4" />
                </span>
                <b>Pengaturan Akun</b>
              </div>
            </button>

            <button
              type="button"
              className={!isBillingActive && activeView === "logs" ? "active" : ""}
              onClick={() => handleNavClick("/dashboard")}
            >
              <div>
                <span>
                  <Activity className="w-4 h-4" />
                </span>
                <b>Activity Logs</b>
              </div>
            </button>

            {session?.user?.role === "superadmin" && (
              <Link
                href="/admin"
                className="flex items-center justify-between px-3.5 py-2.5 text-xs font-bold text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700/50 rounded-xl hover:bg-amber-100 transition mt-2"
              >
                <div className="flex items-center gap-2">
                  <Shield className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  <span>Superadmin Panel</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            )}
          </nav>

          {/* SIDEBAR PREFERENCES */}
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
                className="client-sidebar-theme flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] text-xs font-semibold text-[var(--ink)] hover:border-emerald-500 transition"
                type="button"
                onClick={toggleTheme}
              >
                {theme === "light" ? (
                  <>
                    <Sun className="w-3.5 h-3.5 text-amber-500" />
                    <span>Light</span>
                  </>
                ) : (
                  <>
                    <Moon className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Dark</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* PLAN QUOTA RING WIDGET */}
          <div className="client-sidebar-plan border border-[var(--line)] bg-[var(--surface-soft)] rounded-2xl p-3.5 mt-auto">
            <div className="flex items-center gap-3">
              <div className="client-plan-ring w-12 h-12 rounded-full border-4 border-emerald-500 border-r-[var(--line)] flex items-center justify-center font-extrabold text-sm text-[var(--ink)] shrink-0">
                <span>{activePlan.currentSites}</span>
                <small className="text-[10px] text-[var(--muted)]">/{activePlan.maxSites}</small>
              </div>
              <div className="min-w-0 flex-1">
                <strong className="block text-xs font-bold text-[var(--ink)] truncate">
                  Paket {activePlan.name}
                </strong>
                <span className="text-[11px] text-[var(--muted)] block truncate">
                  {activePlan.currentSites} dari {activePlan.maxSites} slot aktif
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => handleNavClick("/dashboard/billing")}
              className="w-full mt-3 py-2 px-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Tingkatkan Paket
            </button>
          </div>
        </aside>

        {/* MOBILE SIDEBAR BACKDROP */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-[110] bg-black/50 backdrop-blur-xs md:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MAIN DASHBOARD CONTENT */}
        <div className="client-dashboard-content min-w-0">
          {/* TOPBAR HEADER */}
          <header className="client-topbar sticky top-0 z-40 bg-[var(--surface)]/90 backdrop-blur-md border-b border-[var(--line)] px-4 md:px-8 py-3.5 flex items-center justify-between gap-4">
            <button
              className="md:hidden p-2 rounded-xl border border-[var(--line)] text-[var(--ink)] bg-[var(--surface-soft)]"
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Global Search Input */}
            <div className="client-search flex-1 max-w-md bg-[var(--surface-soft)] border border-[var(--line)] rounded-xl px-3 py-2 flex items-center gap-2">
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
              {/* Notification Menu */}
              <div className="relative" ref={notifMenuRef}>
                <button
                  className="p-2.5 rounded-xl border border-[var(--line)] text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-emerald-500/10 transition relative"
                  type="button"
                  onClick={() => setNotifMenuOpen(!notifMenuOpen)}
                  aria-label="Notifikasi"
                >
                  <Bell className="w-4 h-4 text-[var(--ink)]" />
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-emerald-500 rounded-full" />
                </button>

                {notifMenuOpen && (
                  <div className="absolute right-0 top-full mt-2 w-72 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xl p-4 z-50 text-xs space-y-3">
                    <div className="flex justify-between items-center border-b border-[var(--line)] pb-2">
                      <strong className="text-[var(--ink)] font-bold">Notifikasi Sistem</strong>
                      <span className="text-[10px] text-[var(--muted)]">Semua Dibaca</span>
                    </div>
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-900 dark:text-emerald-200 border border-emerald-500/20">
                        🎉 <strong>Selamat Datang!</strong> Akun InstanPage Anda aktif dengan Paket {activePlan.name}.
                      </div>
                      <div className="p-2.5 rounded-xl bg-[var(--surface-soft)] text-[var(--muted)] border border-[var(--line)]">
                        📌 Selesaikan setup domain untuk performa SEO terbaik.
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* User Account Menu */}
              <div className="client-account relative" ref={accountMenuRef}>
                <button
                  className="client-account-button flex items-center gap-2 px-3 py-1.5 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] text-xs font-semibold hover:border-emerald-500 transition"
                  type="button"
                  onClick={() => setAccountMenuOpen(!accountMenuOpen)}
                >
                  <div className="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-extrabold text-xs">
                    {session?.user?.name?.[0]?.toUpperCase() || "U"}
                  </div>
                  <span className="hidden sm:inline max-w-[100px] truncate">{session?.user?.name || "User"}</span>
                </button>

                {accountMenuOpen && (
                  <div className="client-account-menu absolute right-0 top-full mt-2 w-48 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xl p-2 z-50 text-xs space-y-1">
                    <button
                      onClick={() => {
                        setAccountMenuOpen(false);
                        handleNavClick("/dashboard");
                      }}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-[var(--surface-soft)] text-[var(--ink)] font-medium transition flex items-center gap-2"
                    >
                      <User className="w-3.5 h-3.5 text-[var(--muted)]" />
                      Profil & Pengaturan
                    </button>
                    <button
                      onClick={() => signOut({ callbackUrl: "/login" })}
                      className="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400 font-semibold transition flex items-center gap-2"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      Keluar (Sign Out)
                    </button>
                  </div>
                )}
              </div>
            </div>
          </header>

          {/* MAIN CONTENT AREA */}
          <main className="client-main px-4 md:px-8 py-6 md:py-8">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
