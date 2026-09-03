"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import DashboardShell from "@/components/Layouts/DashboardShell";
import Toast from "@/components/ui/Toast";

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

  // Redirect ke billing jika user belum memiliki paket langganan aktif
  useEffect(() => {
    if (
      status === "authenticated" &&
      hasActivePlan === false &&
      session?.user?.role !== "superadmin"
    ) {
      router.replace("/dashboard/billing?notice=no_plan");
    }
  }, [status, hasActivePlan, session, router]);

  const siteActions = useSiteActions({ fetchSites, showToast });
  const { updateLeadStatus, deleteLead } = useLeadActions({ setLeads, showToast });
  const settings = useSettings({ showToast });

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
          onUseTemplate={(templateId) => {
            if (templateId === "classic") {
              siteActions.setNewBusinessType("klinik-gigi");
              siteActions.setNewLayout("classic");
            } else if (templateId === "smilecare") {
              siteActions.setNewBusinessType("klinik-gigi");
              siteActions.setNewLayout("smilecare");
            } else if (templateId === "petcare") {
              siteActions.setNewBusinessType("klinik-hewan");
              siteActions.setNewLayout("petcare");
            } else if (templateId === "vetcare") {
              siteActions.setNewBusinessType("klinik-hewan");
              siteActions.setNewLayout("vetcare");
            } else if (templateId === "lumiere" || templateId === "kuliner") {
              siteActions.setNewBusinessType("kuliner");
              siteActions.setNewLayout("lumiere");
            } else {
              siteActions.setNewBusinessType(templateId);
              siteActions.setNewLayout("classic");
            }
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
          showToast("Landing page berhasil dipublikasikan!");
        }}
        // Unpublish
        siteToUnpublish={siteActions.siteToUnpublish}
        onCloseUnpublish={() => siteActions.setSiteToUnpublish(null)}
        onUnpublished={() => {
          siteActions.setSiteToUnpublish(null);
          fetchSites();
          showToast("Publikasi landing page telah dibatalkan.");
        }}
        // Settings/SEO
        siteToSettings={siteActions.siteToSettings}
        onCloseSettings={() => siteActions.setSiteToSettings(null)}
        onSettingsSaved={() => {
          fetchSites();
          showToast("Pengaturan SEO berhasil disimpan!");
        }}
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
