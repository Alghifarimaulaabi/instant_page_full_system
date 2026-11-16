"use client";

import React, { useState, useEffect, useMemo, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import DashboardShell from "@/components/Layouts/DashboardShell";
import Toast from "@/components/ui/Toast";
import { useSyncedLocalStorage } from "@/lib/use-local-storage-value";

import { DashboardView } from "./_types";
import { useDashboardData } from "./_hooks/useDashboardData";
import { useSiteActions } from "./_hooks/useSiteActions";
import { useLeadActions } from "./_hooks/useLeadActions";
import { useSettings } from "./_hooks/useSettings";

import dynamic from "next/dynamic";
import SiteModals from "./_components/SiteModals";

const OverviewSection  = dynamic(() => import("./_components/OverviewSection"),  { ssr: false });
const PagesSection     = dynamic(() => import("./_components/PagesSection"),     { ssr: false });
const LeadsSection     = dynamic(() => import("./_components/LeadsSection"),     { ssr: false });
const TemplatesSection = dynamic(() => import("./_components/TemplatesSection"), { ssr: false });
const SettingsSection  = dynamic(() => import("./_components/SettingsSection"),  { ssr: false });
const LogsSection      = dynamic(() => import("./_components/LogsSection"),      { ssr: false });

const validViews: DashboardView[] = ["overview", "pages", "leads", "templates", "settings", "logs"];

function DashboardPageInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const tToasts = useTranslations("Dashboard.toasts");

  const [pendingDraftRaw, setPendingDraftRaw] = useSyncedLocalStorage(
    "instanpage-pending-wizard-draft",
    ""
  );
  const pendingDraft = useMemo<{
    title?: string;
    businessTypeId: string;
    layoutId: string;
    themeId: string;
    themeOverrides?: Record<string, unknown>;
  } | null>(() => {
    if (!pendingDraftRaw) return null;
    try {
      return JSON.parse(pendingDraftRaw);
    } catch {
      return null;
    }
  }, [pendingDraftRaw]);
  const autoSavedDraftRef = useRef(false);

  // Baca ?view= dari URL, fallback ke "overview"
  const viewFromUrl = searchParams.get("view") as DashboardView | null;
  const initialView: DashboardView =
    viewFromUrl && validViews.includes(viewFromUrl) ? viewFromUrl : "overview";

  const [activeView, setActiveView] = useState<DashboardView>(initialView);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Sinkronkan activeView saat URL berubah (misal: navigasi dari billing)
  useEffect(() => {
    const v = searchParams.get("view") as DashboardView | null;
    if (v && validViews.includes(v)) {
      setActiveView(v);
    } else if (!v) {
      setActiveView("overview");
    }
  }, [searchParams]);

  // Update URL ketika view berubah secara programatik (klik menu di sidebar)
  const handleViewChange = (view: DashboardView) => {
    // Billing adalah halaman terpisah, bukan view yang dirender di halaman dashboard ini.
    if (view === "billing") {
      router.push("/dashboard/billing");
      return;
    }

    setActiveView(view);
    if (view === "overview") {
      router.replace("/dashboard", { scroll: false });
    } else {
      router.replace(`/dashboard?view=${view}`, { scroll: false });
    }
  };

  const showToast = (msg: string) => setToastMessage(msg);

  // --- Hooks ---
  const {
    session, status,
    sites, leads, activityLogs,
    loading, loadingLogs,
    activePlan, hasActivePlan,
    leadStatusFilter, setLeadStatusFilter,
    leadSearch, setLeadSearch,
    setLeads,
    fetchSites, fetchLeads, fetchActivityLogs,
  } = useDashboardData();

  // Redirect ke login jika session habis / unauthenticated
  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  // User tanpa paket tetap diperbolehkan masuk ke Client Dashboard (empty state & CTA ditampilkan di Overview)

  const siteActions = useSiteActions({ fetchSites, showToast });
  const { updateLeadStatus, deleteLead } = useLeadActions({ setLeads, showToast });
  const settings = useSettings({ showToast });

  // Auto-simpan draft wizard jika user sudah login dan memiliki kuota paket aktif
  useEffect(() => {
    if (
      status !== "authenticated" ||
      loading ||
      !hasActivePlan ||
      !pendingDraft ||
      autoSavedDraftRef.current
    ) {
      return;
    }

    if (sites.length >= activePlan.maxSites) {
      return;
    }

    autoSavedDraftRef.current = true;
    fetch("/api/sites", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(pendingDraft),
    })
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(async ({ ok, json }) => {
        if (ok && json?.success && json?.data?.id) {
          setPendingDraftRaw(null);
          await fetchSites();
          const savedTitle = json.data.title || pendingDraft.title || "Landing Page";
          showToast(
            locale === "en"
              ? `"${savedTitle}" has been saved to your dashboard!`
              : `Website "${savedTitle}" berhasil disimpan ke dashboard Anda!`
          );
        } else {
          autoSavedDraftRef.current = false;
        }
      })
      .catch(() => {
        autoSavedDraftRef.current = false;
      });
  }, [
    status,
    loading,
    hasActivePlan,
    pendingDraft,
    sites.length,
    activePlan.maxSites,
    setPendingDraftRaw,
    fetchSites,
    locale,
  ]);

  // Fetch logs saat pindah ke tab logs
  useEffect(() => {
    if (activeView === "logs" && status === "authenticated") {
      fetchActivityLogs();
    }
  }, [activeView, status]);



  return (
    <DashboardShell activeView={activeView} onViewChange={handleViewChange}>
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      {activeView === "overview" && (
        <OverviewSection
          session={session}
          sites={sites}
          leads={leads}
          loading={loading}
          activePlan={activePlan}
          pendingDraftTitle={pendingDraft?.title || null}
          onCreateClick={() => siteActions.setIsCreateModalOpen(true)}
          onViewChange={handleViewChange}
        />
      )}

      {activeView === "pages" && (
        <PagesSection
          sites={sites}
          loading={loading}
          activePlan={activePlan}
          onCreateClick={() => siteActions.setIsCreateModalOpen(true)}
          onPublish={siteActions.setSiteToPublish}
          onUnpublish={siteActions.setSiteToUnpublish}
          onDelete={siteActions.setSiteToDelete}
          onDuplicate={siteActions.setSiteToDuplicate}
          onSettings={siteActions.setSiteToSettings}
          onSocialMedia={siteActions.setSiteToSocial}
          onArchive={siteActions.setSiteToArchive}
          onViewChange={handleViewChange}
        />
      )}

      {activeView === "leads" && (
        <LeadsSection
          leads={leads}
          leadSearch={leadSearch}
          leadStatusFilter={leadStatusFilter}
          onSearchChange={setLeadSearch}
          onStatusFilterChange={setLeadStatusFilter}
          onRefresh={fetchLeads}
          onDeleteLead={deleteLead}
          onUpdateLeadStatus={updateLeadStatus}
          activePlan={activePlan}
        />
      )}

      {activeView === "templates" && (
        <TemplatesSection
          onUseTemplate={(businessTypeId) => {
            siteActions.setNewBusinessType(businessTypeId);
            siteActions.setIsCreateModalOpen(true);
          }}
        />
      )}

      {activeView === "settings" && (
        <SettingsSection
          profileName={settings.profileName}
          profileEmail={settings.profileEmail}
          newPassword={settings.newPassword}
          currentPassword={settings.currentPassword}
          settingsStatus={settings.settingsStatus}
          settingsError={settings.settingsError}
          settingsLoading={settings.settingsLoading}
          nameLoading={settings.nameLoading}
          leadNotifEnabled={settings.leadNotifEnabled}
          notifToggleLoading={settings.notifToggleLoading}
          hasPassword={settings.hasPassword}
          authProviders={settings.authProviders}
          deletionRequestedAt={settings.deletionRequestedAt}
          onProfileNameChange={settings.setProfileName}
          onNewPasswordChange={settings.setNewPassword}
          onCurrentPasswordChange={settings.setCurrentPassword}
          onUpdateName={settings.handleUpdateName}
          onUpdatePassword={settings.handleUpdatePassword}
          onToggleNotif={settings.handleToggleNotif}
          onExportJSON={settings.handleExportJSON}
          onExportCSV={settings.handleExportLeadsCSV}
          onDeleteAccount={settings.handleDeleteAccount}
          showToast={showToast}
        />
      )}

      {activeView === "logs" && (
        <LogsSection
          activityLogs={activityLogs}
          loadingLogs={loadingLogs}
        />
      )}

      <SiteModals
        // Create
        isCreateModalOpen={siteActions.isCreateModalOpen}
        onCloseCreate={() => siteActions.setIsCreateModalOpen(false)}
        newTitle={siteActions.newTitle}
        newBusinessType={siteActions.newBusinessType}
        newLayout={siteActions.newLayout}
        onNewTitleChange={siteActions.setNewTitle}
        onNewBusinessTypeChange={siteActions.setNewBusinessType}
        onNewLayoutChange={siteActions.setNewLayout}
        creating={siteActions.creating}
        createError={siteActions.createError}
        onCreateSubmit={siteActions.handleCreateSite}
        // Delete
        siteToDelete={siteActions.siteToDelete}
        onCloseDelete={() => siteActions.setSiteToDelete(null)}
        onConfirmDelete={siteActions.handleDeleteSite}
        actionLoading={siteActions.actionLoading}
        // Duplicate
        siteToDuplicate={siteActions.siteToDuplicate}
        onCloseDuplicate={() => siteActions.setSiteToDuplicate(null)}
        onConfirmDuplicate={siteActions.handleDuplicateSite}
        // Archive
        siteToArchive={siteActions.siteToArchive}
        onCloseArchive={() => siteActions.setSiteToArchive(null)}
        onConfirmArchive={siteActions.handleArchiveSite}
        // Publish
        siteToPublish={siteActions.siteToPublish}
        onClosePublish={() => siteActions.setSiteToPublish(null)}
        onPublished={() => {
          siteActions.setSiteToPublish(null);
          fetchSites();
          showToast(tToasts("sitePublished"));
        }}
        // Unpublish
        siteToUnpublish={siteActions.siteToUnpublish}
        onCloseUnpublish={() => siteActions.setSiteToUnpublish(null)}
        onUnpublished={() => {
          siteActions.setSiteToUnpublish(null);
          fetchSites();
          showToast(tToasts("siteUnpublished"));
        }}
        // Settings/SEO
        siteToSettings={
          sites.find((s) => s.id === siteActions.siteToSettings?.id) ??
          siteActions.siteToSettings
        }
        onCloseSettings={() => siteActions.setSiteToSettings(null)}
        onSettingsSaved={() => {
          fetchSites();
          showToast(tToasts("seoSaved"));
        }}
        // Social Media
        siteToSocial={
          sites.find((s) => s.id === siteActions.siteToSocial?.id) ??
          siteActions.siteToSocial
        }
        onCloseSocial={() => siteActions.setSiteToSocial(null)}
        onSocialSaved={() => {
          fetchSites();
          showToast(tToasts("socialSaved"));
        }}
        onOpenFullSettingsFromSocial={(s) => {
          siteActions.setSiteToSocial(null);
          siteActions.setSiteToSettings(s);
        }}
        showBrandingMark={!activePlan?.noBranding}
      />
    </DashboardShell>
  );
}

export default function DashboardPage() {
  return (
    <Suspense fallback={null}>
      <DashboardPageInner />
    </Suspense>
  );
}
