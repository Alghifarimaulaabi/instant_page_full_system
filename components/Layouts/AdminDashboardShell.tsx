"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { useTranslations } from "next-intl";
import { useDashboardLocale } from "@/components/providers/DashboardIntlProvider";
import { useSyncedLocalStorage } from "@/lib/use-local-storage-value";
import {
  LayoutDashboard,
  Users,
  Globe,
  Settings,
  Shield,
  Menu,
  X,
  Bell,
  User,
  LogOut,
  Sun,
  Moon,
  ArrowLeft,
  ChevronUp,
  Languages,
} from "lucide-react";

export type AdminViewType = "dashboard" | "users" | "website" | "settings";

interface AdminDashboardShellProps {
  children: React.ReactNode;
  activeView?: AdminViewType;
  onViewChange?: (view: AdminViewType) => void;
}

export default function AdminDashboardShell({
  children,
  activeView = "dashboard",
  onViewChange,
}: AdminDashboardShellProps) {
  const router = useRouter();
  const { data: session } = useSession();

  // Layout & Theme State
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [storedCollapsed, setStoredCollapsed] = useSyncedLocalStorage("ip-admin-sidebar-collapsed", "false");
  const isCollapsed = storedCollapsed === "true";
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [notifMenuOpen, setNotifMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [storedTheme, setStoredTheme] = useSyncedLocalStorage("ip-theme", "light");
  const theme: "light" | "dark" = storedTheme === "dark" ? "dark" : "light";
  const t = useTranslations("Admin");
  const { locale, setLocale } = useDashboardLocale();

  const accountMenuRef = useRef<HTMLDivElement>(null);
  const notifMenuRef = useRef<HTMLDivElement>(null);

  const NOTIF_STORAGE_KEY = "ip-admin-notifications-read";
  const ADMIN_NOTIFICATIONS = [
    {
      id: "superadmin-mode",
      title: t("notificationTitle"),
      message: t("notificationMessage"),
    },
  ];
  const [storedReadNotifs, setStoredReadNotifs] = useSyncedLocalStorage(NOTIF_STORAGE_KEY, "[]");
  const readNotifIds = useMemo<Set<string>>(() => {
    try {
      const parsed = JSON.parse(storedReadNotifs);
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }, [storedReadNotifs]);

  const unreadCount = ADMIN_NOTIFICATIONS.filter((n) => !readNotifIds.has(n.id)).length;

  const markNotifRead = (id: string) => {
    const next = new Set(readNotifIds);
    next.add(id);
    setStoredReadNotifs(JSON.stringify([...next]));
  };

  const markAllNotifsRead = () => {
    const allIds = ADMIN_NOTIFICATIONS.map((n) => n.id);
    setStoredReadNotifs(JSON.stringify(allIds));
  };

  const toggleCollapse = () => {
    setStoredCollapsed(String(!isCollapsed));
  };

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
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setStoredTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
  };

  const handleNavClick = (view: AdminViewType) => {
    setSidebarOpen(false);
    setAccountMenuOpen(false);
    setNotifMenuOpen(false);
    if (onViewChange) {
      onViewChange(view);
    } else {
      router.push(`/admin?view=${view}`);
    }
  };

  return (
    <div className="admin-app min-h-screen bg-[var(--bg)] text-[var(--ink)] font-sans antialiased">
      <div className={`client-dashboard-shell ${isCollapsed ? "collapsed" : ""}`}>
        {/* SUPER ADMIN SIDEBAR */}
        <aside className={`client-sidebar ${sidebarOpen ? "open" : ""} ${isCollapsed ? "collapsed" : ""} bg-[var(--surface)] border-r border-[var(--line)] flex flex-col justify-between`}>
          <div>
            <div className="client-sidebar-head flex items-center justify-between">
              <Link href="/admin" className="brand flex items-center group" title="instan.page Admin">
                {/* Logo penuh saat expanded */}
                <div className="brand-full flex items-center gap-2">
                  <Image
                    src={theme === "dark" ? "/assets/logo/logo-light.svg" : "/assets/logo/logo-dark.svg"}
                    alt="instan.page"
                    width={110}
                    height={26}
                    className="h-6 w-auto object-contain"
                    priority
                  />
                  <span className="px-2 py-0.5 text-[9px] font-extrabold tracking-wider uppercase bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 rounded-md shrink-0 flex items-center gap-1">
                    <Shield className="w-2.5 h-2.5 text-amber-500" />
                    Admin
                  </span>
                </div>
                {/* Logo ikon saat collapsed */}
                <div className="brand-compact items-center justify-center hidden">
                  <Image
                    src="/assets/logo/fav-icon.svg"
                    alt="instan.page"
                    width={32}
                    height={32}
                    className="w-8 h-8 object-contain"
                    priority
                  />
                </div>
              </Link>

              {/* Desktop Collapse Toggle (3 lines inside sidebar) */}
              <button
                className="client-sidebar-collapse-btn p-2 rounded-xl border border-[var(--line)] text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-emerald-500/10 hover:border-emerald-500 transition cursor-pointer shrink-0"
                type="button"
                onClick={toggleCollapse}
                aria-label={isCollapsed ? "Perluas Sidebar" : "Perkecil Sidebar"}
                title={isCollapsed ? "Perluas Sidebar" : "Perkecil Sidebar"}
              >
                <Menu className="w-4 h-4 text-[var(--ink)]" />
              </button>

              {/* Close Button Mobile */}
              <button
                className="client-sidebar-close flex items-center justify-center p-2 rounded-xl text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)] transition focus-visible:ring-2 focus-visible:ring-emerald-500"
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Tutup menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* SUPER ADMIN NAVIGATION ITEMS ONLY: Dashboard, Kelola User, Website, Settings */}
            <nav className="client-sidebar-nav space-y-1">
              <button
                type="button"
                className={activeView === "dashboard" ? "active" : ""}
                onClick={() => handleNavClick("dashboard")}
                title="Dashboard"
              >
                <span className="nav-icon">
                  <LayoutDashboard className="w-4 h-4" />
                </span>
                <b className="sidebar-label whitespace-nowrap">{t("navDashboard")}</b>
              </button>

              <button
                type="button"
                className={activeView === "users" ? "active" : ""}
                onClick={() => handleNavClick("users")}
                title={t("navUsers")}
              >
                <span className="nav-icon">
                  <Users className="w-4 h-4" />
                </span>
                <b className="sidebar-label whitespace-nowrap">{t("navUsers")}</b>
              </button>

              <button
                type="button"
                className={activeView === "website" ? "active" : ""}
                onClick={() => handleNavClick("website")}
                title={t("navWebsite")}
              >
                <span className="nav-icon">
                  <Globe className="w-4 h-4" />
                </span>
                <b className="sidebar-label whitespace-nowrap">{t("navWebsite")}</b>
              </button>

              <button
                type="button"
                className={activeView === "settings" ? "active" : ""}
                onClick={() => handleNavClick("settings")}
                title={t("navSettings")}
              >
                <span className="nav-icon">
                  <Settings className="w-4 h-4" />
                </span>
                <b className="sidebar-label whitespace-nowrap">{t("navSettings")}</b>
              </button>
            </nav>
          </div>

          <div>
            {/* LINK BACK TO CLIENT DASHBOARD */}
            <div className="mb-4">
              <Link
                href="/dashboard"
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-xs font-bold text-[var(--ink)] hover:border-emerald-500 hover:text-emerald-600 transition"
                title={t("backToDashboard")}
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
                <span className="sidebar-label whitespace-nowrap">{t("backToDashboard")}</span>
              </Link>
            </div>

            {/* PREFERENCES */}
            <div className="client-sidebar-preferences pt-4 border-t border-[var(--line)]">
              <span className="client-sidebar-preferences-title text-[10px] font-extrabold uppercase tracking-wider text-[var(--muted)] block mb-2">
                {t("preferences")}
              </span>
              <div className="preferences-wrapper flex items-center justify-between gap-2">
                <button
                  className="language-toggle flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] text-xs font-bold text-[var(--ink)] hover:border-emerald-500 transition cursor-pointer"
                  type="button"
                  onClick={() => setLocale(locale === "id" ? "en" : "id")}
                  title={t("languageTitle", { language: locale.toUpperCase() })}
                >
                  <Languages className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  <span>{locale.toUpperCase()}</span>
                </button>

                <button
                  className="client-sidebar-theme flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg border border-[var(--line)] bg-[var(--surface-soft)] text-xs font-semibold text-[var(--ink)] hover:border-emerald-500 transition cursor-pointer"
                  type="button"
                  onClick={toggleTheme}
                  title={t("themeTitle", { theme })}
                >
                  {theme === "light" ? (
                    <>
                      <Sun className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                      <span className="sidebar-label">{t("light")}</span>
                    </>
                  ) : (
                    <>
                      <Moon className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span className="sidebar-label">{t("dark")}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* SUPERADMIN ACCOUNT & LOGOUT IN SIDEBAR */}
            <div className="client-sidebar-account mt-3 pt-3 border-t border-[var(--line)]" ref={accountMenuRef}>
              <button
                className="client-sidebar-account-btn w-full flex items-center justify-between gap-2.5 p-2 rounded-xl border border-amber-500/30 bg-amber-500/10 text-[var(--ink)] hover:border-amber-500 transition cursor-pointer"
                type="button"
                onClick={() => {
                  setNotifMenuOpen(false);
                  setAccountMenuOpen(!accountMenuOpen);
                }}
                title={isCollapsed ? session?.user?.name || "Admin" : undefined}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="w-8 h-8 rounded-lg bg-amber-600 text-white flex items-center justify-center font-extrabold text-xs shrink-0">
                    {session?.user?.name?.[0]?.toUpperCase() || "A"}
                  </div>
                  <div className="sidebar-account-details flex flex-col text-left min-w-0">
                    <span className="text-xs font-bold text-[var(--ink)] truncate leading-tight">
                      {session?.user?.name || "Admin"}
                    </span>
                    <span className="text-[9px] text-amber-700 dark:text-amber-400 font-extrabold uppercase leading-none mt-0.5">
                      Superadmin
                    </span>
                  </div>
                </div>
                <ChevronUp
                  className={`sidebar-account-chevron w-4 h-4 text-[var(--muted)] shrink-0 transition-transform duration-150 ${
                    accountMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {accountMenuOpen && (
                <div className="client-sidebar-account-menu bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xl p-2 text-xs space-y-1 animate-in zoom-in-95 duration-150">
                  <div className="px-3 py-1.5 border-b border-[var(--line)] mb-1">
                    <div className="font-bold text-[var(--ink)] truncate">
                      {session?.user?.name || "Admin"}
                    </div>
                    {session?.user?.email && (
                      <div className="text-[10px] text-[var(--muted)] truncate">
                        {session.user.email}
                      </div>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      handleNavClick("settings");
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-[var(--surface-soft)] text-[var(--ink)] font-medium transition flex items-center gap-2 cursor-pointer"
                  >
                    <Settings className="w-3.5 h-3.5 text-[var(--muted)]" />
                    {t("adminSettings")}
                  </button>
                  <Link
                    href="/dashboard"
                    onClick={() => setAccountMenuOpen(false)}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-[var(--surface-soft)] text-[var(--ink)] font-medium transition flex items-center gap-2 cursor-pointer"
                  >
                    <User className="w-3.5 h-3.5 text-[var(--muted)]" />
                    {t("clientDashboard")}
                  </Link>
                  <hr className="my-1 border-[var(--line)]" />
                  <button
                    type="button"
                    onClick={() => {
                      setAccountMenuOpen(false);
                      setShowLogoutModal(true);
                    }}
                    className="w-full text-left px-3 py-2 rounded-xl hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold transition flex items-center gap-2 cursor-pointer"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    {t("logout")}
                  </button>
                </div>
              )}
            </div>
          </div>
        </aside>

        {/* MOBILE BACKDROP */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 z-[110] bg-black/60 backdrop-blur-xs min-[981px]:hidden"
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* MAIN DASHBOARD CONTENT */}
        <div className="client-dashboard-content min-w-0">
          {/* FLOATING NOTIFICATION & MOBILE DRAWER TRIGGER (TANPA TOPBAR) */}
          <div className="client-floating-topbar sticky top-0 z-40 pointer-events-none px-4 md:px-8 pt-4 flex items-center justify-between gap-4">
            <button
              className="client-mobile-menu-btn pointer-events-auto p-2.5 rounded-xl border border-[var(--line)] text-[var(--ink)] bg-[var(--surface)]/95 backdrop-blur-md shadow-xs hover:bg-[var(--surface-soft)] transition cursor-pointer"
              type="button"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              aria-label={t("navDashboard")}
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Notification Menu (dipertahankan di kanan atas) */}
            <div className="relative ml-auto pointer-events-auto" ref={notifMenuRef}>
              <button
                className="p-2.5 rounded-xl border border-[var(--line)] text-[var(--ink)] bg-[var(--surface)]/95 backdrop-blur-md shadow-xs hover:bg-emerald-500/10 hover:border-emerald-500 transition relative cursor-pointer"
                type="button"
                onClick={() => {
                  setAccountMenuOpen(false);
                  setNotifMenuOpen(!notifMenuOpen);
                }}
                aria-label={t("notifications")}
                title={t("notifications")}
              >
                <Bell className="w-4 h-4 text-[var(--ink)]" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-amber-600 rounded-full" />
                )}
              </button>

              {notifMenuOpen && (
                <div className="absolute right-0 top-full mt-2 w-72 bg-[var(--surface)] border border-[var(--line)] rounded-2xl shadow-xl p-4 z-50 text-xs space-y-3 animate-in zoom-in-95 duration-150">
                  <div className="flex justify-between items-center border-b border-[var(--line)] pb-2">
                    <strong className="text-[var(--ink)] font-bold">{t("notifications")}</strong>
                    {unreadCount > 0 ? (
                      <button
                        type="button"
                        onClick={markAllNotifsRead}
                        className="text-[10px] text-amber-700 dark:text-amber-400 font-bold hover:underline cursor-pointer"
                      >
                        {t("markAllRead")}
                      </button>
                    ) : (
                      <span className="text-[10px] text-[var(--muted)]">{t("allRead")}</span>
                    )}
                  </div>
                  <div className="space-y-2">
                    {ADMIN_NOTIFICATIONS.map((notif) => {
                      const isRead = readNotifIds.has(notif.id);
                      return (
                        <button
                          key={notif.id}
                          type="button"
                          onClick={() => markNotifRead(notif.id)}
                          className={`w-full text-left p-2.5 rounded-xl border flex items-start gap-2 transition cursor-pointer ${
                            isRead
                              ? "bg-[var(--surface-soft)] text-[var(--muted)] border-[var(--line)]"
                              : "bg-amber-500/10 text-amber-900 dark:text-amber-200 border-amber-500/20"
                          }`}
                        >
                          <Shield
                            className={`w-4 h-4 shrink-0 mt-0.5 ${isRead ? "text-[var(--muted)]" : "text-amber-500"}`}
                          />
                          <div>
                            {!isRead && (
                              <span className="inline-block w-1.5 h-1.5 bg-amber-500 rounded-full mr-1.5 align-middle" />
                            )}
                            <strong>{notif.title}</strong> {notif.message}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* MAIN CONTENT AREA */}
          <main className="client-main px-4 md:px-8 py-4 md:py-5">
            {children}
          </main>
        </div>
      </div>

      {/* MODAL POPUP KONFIRMASI LOGOUT */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-[var(--surface)] border border-[var(--line)] w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4 text-left">
            <div className="flex items-center gap-3 text-rose-600 dark:text-rose-400">
              <div className="p-2 rounded-xl bg-rose-500/10 border border-rose-500/20">
                <LogOut className="w-5 h-5" />
              </div>
              <h3 className="text-base font-black text-[var(--ink)] tracking-tight">
                {t("logoutConfirmTitle")}
              </h3>
            </div>

            <p className="text-xs text-[var(--muted)] leading-relaxed font-medium">
              {t("logoutConfirmMessage")}
            </p>

            <div className="flex items-center justify-end gap-2 pt-3 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setShowLogoutModal(false)}
                className="px-4 py-2 text-xs font-bold border border-[var(--line)] rounded-xl text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)] transition cursor-pointer"
              >
                {t("cancel")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowLogoutModal(false);
                  signOut({ callbackUrl: `/${locale}/login?loggedOut=1` });
                }}
                className="px-4 py-2 text-xs font-bold rounded-xl text-white bg-rose-600 hover:bg-rose-700 transition cursor-pointer"
              >
                {t("logout")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
