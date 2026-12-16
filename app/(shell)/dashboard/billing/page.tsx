"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSWRConfig } from "swr";
import {
  CreditCard,
  Zap,
  Check,
  CheckCircle2,
  AlertCircle,
  Clock,
  ExternalLink,
  Loader2,
  ArrowRight,
  Globe,
  Sparkles,
  Layers,
  RefreshCw,
  X,
  XCircle,
} from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import DashboardShell from "@/components/Layouts/DashboardShell";

interface PlanConfig {
  id: "starter" | "growth" | "pro";
  name: string;
  price: number;
  interval: string;
  description: string;
  maxSites: number;
  maxPublishedSites: number;
  customDomainAllowed: boolean;
  leadExportAllowed: boolean;
  analyticsAllowed?: boolean;
  prioritySupport: boolean;
  maxMediaStorageMb: number;
}

interface SubscriptionData {
  plan: PlanConfig;
  subscription: {
    id: string;
    plan: string;
    status: string;
    currentPeriodEnd: string | null;
    createdAt: string;
  } | null;
  siteQuota: {
    currentCount: number;
    limit: number;
    allowed: boolean;
  };
  publishQuota: {
    currentPublishedCount: number;
    limit: number;
    allowed: boolean;
  };
}

interface InvoiceItem {
  id: string;
  midtransOrderId: string;
  plan: string;
  amount: number;
  status: string;
  snapToken: string | null;
  snapUrl: string | null;
  paidAt: string | null;
  createdAt: string;
}

interface SiteItem {
  id: string;
  title: string;
  slug: string;
  status: string;
}

function getAllPlans(locale: string): PlanConfig[] {
  const isEn = locale === "en";
  return [
    {
      id: "starter",
      name: "Starter",
      price: 99000,
      interval: isEn ? "3 months" : "3 bulan",
      description: isEn
        ? "Perfect for testing and building your first business landing page"
        : "Cocok untuk mencoba dan membangun landing page pertama Anda",
      maxSites: 1,
      maxPublishedSites: 1,
      customDomainAllowed: false,
      leadExportAllowed: true,
      analyticsAllowed: false,
      prioritySupport: false,
      maxMediaStorageMb: 100,
    },
    {
      id: "growth",
      name: "Growth",
      price: 249000,
      interval: isEn ? "3 months" : "3 bulan",
      description: isEn
        ? "Ideal for growing businesses that need multiple active landing pages"
        : "Ideal untuk UMKM dan bisnis berkembang yang butuh beberapa landing page",
      maxSites: 5,
      maxPublishedSites: 5,
      customDomainAllowed: true,
      leadExportAllowed: true,
      analyticsAllowed: true,
      prioritySupport: false,
      maxMediaStorageMb: 500,
    },
    {
      id: "pro",
      name: "Pro",
      price: 799000,
      interval: isEn ? "year" : "tahun",
      description: isEn
        ? "For agencies & scaling enterprises requiring high capacity and priority support"
        : "Untuk agensi & bisnis profesional tanpa batasan kuota berlebihan",
      maxSites: 20,
      maxPublishedSites: 20,
      customDomainAllowed: true,
      leadExportAllowed: true,
      analyticsAllowed: true,
      prioritySupport: true,
      maxMediaStorageMb: 2000,
    },
  ];
}

declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        options?: {
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

export default function BillingDashboardPage() {
  const t = useTranslations("Dashboard.billing");
  const locale = useLocale();
  const ALL_PLANS = getAllPlans(locale);
  const { mutate } = useSWRConfig();
  const [data, setData] = useState<SubscriptionData | null>(null);
  const [invoices, setInvoices] = useState<InvoiceItem[]>([]);
  const [userSites, setUserSites] = useState<SiteItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [checkoutLoading, setCheckoutLoading] = useState<string | null>(null);

  // Modal State
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showDowngradeModal, setShowDowngradeModal] = useState(false);
  const [targetDowngradePlan, setTargetDowngradePlan] = useState<PlanConfig | null>(null);
  const [selectedSiteIds, setSelectedSiteIds] = useState<string[]>([]);
  const [downgradeSubmitting, setDowngradeSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(() => {
    if (typeof window === "undefined") return null;
    const urlParams = new URLSearchParams(window.location.search);
    const status = urlParams.get("status");
    const notice = urlParams.get("notice");
    if (notice === "no_plan") {
      return locale === "en"
        ? "You do not have an active subscription. Please choose a plan to access the dashboard and manage your sites."
        : "Anda belum memiliki paket langganan aktif. Silakan pilih paket langganan untuk mulai menggunakan dashboard dan mengelola situs.";
    }
    if (status === "unfinish") {
      return locale === "en"
        ? "Payment has not been completed. Please proceed with your payment."
        : "Pembayaran belum diselesaikan. Silakan lanjutkan pembayaran Anda.";
    }
    if (status === "error") {
      return locale === "en"
        ? "Payment failed or was cancelled."
        : "Pembayaran gagal atau dibatalkan.";
    }
    return null;
  });
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // State Pembatalan Order
  const [cancelModalInvoice, setCancelModalInvoice] = useState<InvoiceItem | null>(null);
  const [cancelLoading, setCancelLoading] = useState(false);
  const didInitRef = useRef(false);

  const fetchBillingData = useCallback(async () => {
    try {
      const [subRes, invRes, siteRes] = await Promise.all([
        fetch("/api/billing/subscription"),
        fetch("/api/billing/invoices"),
        fetch("/api/sites"),
      ]);

      const subJson = await subRes.json();
      const invJson = await invRes.json();
      const siteJson = await siteRes.json();

      if (subJson.success) setData(subJson.data);
      if (invJson.success) setInvoices(invJson.data);
      if (siteJson.success) setUserSites(siteJson.data);

      // Revalidate global SWR caches so dashboard overview and shell sidebar update instantly
      mutate("/api/dashboard/overview");
      mutate("/api/billing/subscription");
    } catch (err) {
      console.error("Error fetching billing data:", err);
    } finally {
      setLoading(false);
    }
  }, [mutate]);

  const syncStatusAndRefresh = useCallback(
    async (orderId?: string, customSuccessMsg?: string, callbackResult?: unknown) => {
      let syncOk = false;
      let syncedStatus: string | undefined;
      try {
        const res = await fetch("/api/billing/sync-status", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ orderId, callbackResult }),
        });
        const json = await res.json().catch(() => null);
        syncOk = Boolean(res.ok && json?.success);
        syncedStatus = json?.data?.status;
      } catch (e) {
        console.error("Error syncing status:", e);
      } finally {
        await fetchBillingData();
        if (customSuccessMsg && syncOk && (!orderId || syncedStatus === "paid")) {
          setSuccessMessage(customSuccessMsg);
        }
      }
    },
    [fetchBillingData]
  );

  useEffect(() => {
    if (didInitRef.current) return;
    didInitRef.current = true;
    void fetchBillingData();

    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const orderId = urlParams.get("order_id");
      const status = urlParams.get("status");

      if (orderId || status) {
        if (status === "unfinish" || status === "error") {
          void syncStatusAndRefresh(orderId || undefined);
        } else if (status === "success" || status === "finish" || status === "settlement" || orderId) {
          // Tetap berada di /dashboard/billing, segarkan data billing & status paket
          void syncStatusAndRefresh(
            orderId || undefined,
            locale === "en"
              ? "Payment successfully processed and subscription is now active!"
              : "Pembayaran berhasil diproses dan paket langganan aktif!"
          );
        }
        window.history.replaceState({}, "", window.location.pathname);
      }
    }
  }, [fetchBillingData, syncStatusAndRefresh, locale]);

  const handleConfirmCancelInvoice = async () => {
    if (!cancelModalInvoice) return;
    try {
      setCancelLoading(true);
      const res = await fetch(`/api/billing/invoices/${cancelModalInvoice.id}/cancel`, {
        method: "POST",
      });
      const json = await res.json();
      if (!res.ok || !json.success) {
        setErrorMessage(json.error?.message || (locale === "en" ? "Failed to cancel order." : "Gagal membatalkan pesanan."));
        return;
      }
      setSuccessMessage(
        locale === "en"
          ? `Order ${cancelModalInvoice.midtransOrderId} was successfully cancelled.`
          : `Pesanan ${cancelModalInvoice.midtransOrderId} berhasil dibatalkan.`
      );
      setCancelModalInvoice(null);
      await fetchBillingData();
    } catch (e: unknown) {
      setErrorMessage(
        e instanceof Error
          ? e.message
          : locale === "en"
          ? "An error occurred while cancelling order."
          : "Terjadi kesalahan saat membatalkan pesanan."
      );
    } finally {
      setCancelLoading(false);
    }
  };

  const loadSnapScript = async (): Promise<boolean> => {
    if (typeof window === "undefined") return false;
    if (window.snap) return true;

    try {
      const res = await fetch("/api/billing/config");
      const json = await res.json();
      if (!json.success) return false;

      const { clientKey, snapScriptUrl } = json.data;

      return new Promise<boolean>((resolve) => {
        const existingScript = document.getElementById("midtrans-snap-script");
        if (existingScript) {
          resolve(true);
          return;
        }

        const script = document.createElement("script");
        script.id = "midtrans-snap-script";
        script.src = snapScriptUrl;
        script.setAttribute("data-client-key", clientKey);
        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);
        document.body.appendChild(script);
      });
    } catch (err) {
      console.error("Gagal memuat Snap script:", err);
      return false;
    }
  };

  const handleSelectPlan = async (plan: PlanConfig) => {
    setErrorMessage(null);

    const currentPlanId = data?.plan?.id;
    if (data?.plan && plan.id === currentPlanId) return;

    // ALUR UPGRADE / PEMBELIAN BARU (Jika belum punya paket ATAU paket baru lebih mahal)
    if (!data?.plan || plan.price > (data.plan?.price || 0)) {
      try {
        setCheckoutLoading(plan.id);
        const res = await fetch("/api/billing/checkout", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ plan: plan.id }),
        });

        const result = await res.json();
        if (!result.success) {
          setErrorMessage(result.error?.message || t("checkoutFailed"));
          return;
        }

        const { snapToken, snapUrl, orderId } = result.data;
        const scriptLoaded = await loadSnapScript();

        if (scriptLoaded && window.snap && snapToken) {
          setShowPlanModal(false);
          window.snap.pay(snapToken, {
            onSuccess: async (result: unknown) => {
              await syncStatusAndRefresh(orderId, t("paymentSuccessPlan", { plan: plan.name }), result);
            },
            onPending: async (result: unknown) => {
              await syncStatusAndRefresh(orderId, undefined, result);
              setErrorMessage(t("paymentPending"));
            },
            onError: async (result: unknown) => {
              await syncStatusAndRefresh(orderId, undefined, result);
              setErrorMessage(t("paymentFailed"));
            },
            onClose: async () => {
              await syncStatusAndRefresh(orderId);
            },
          });
        } else if (snapUrl) {
          window.location.assign(snapUrl);
        }
      } catch (err: unknown) {
        setErrorMessage(err instanceof Error ? err.message : t("connectionError"));
      } finally {
        setCheckoutLoading(null);
      }
      return;
    }

    // ALUR DOWNGRADE (FR-12)
    const publishedSites = userSites.filter((s) => s.status === "published");
    if (publishedSites.length > plan.maxPublishedSites) {
      setTargetDowngradePlan(plan);
      // Pre-select situs pertama sebanyak kuota paket baru
      setSelectedSiteIds(publishedSites.slice(0, plan.maxPublishedSites).map((s) => s.id));
      setShowPlanModal(false);
      setShowDowngradeModal(true);
    } else {
      // Jika situs published tidak melebihi kuota paket baru, eksekusi otomatis
      try {
        setCheckoutLoading(plan.id);
        const activeIds = publishedSites.map((s) => s.id);
        const res = await fetch("/api/billing/downgrade-selection", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ activeSiteIds: activeIds }),
        });
        const result = await res.json();
        if (result.success) {
          setSuccessMessage(t("downgradeSuccess", { plan: plan.name }));
          setShowPlanModal(false);
          fetchBillingData();
        } else {
          setErrorMessage(result.error?.message || t("downgradeFailed"));
        }
      } catch (err: unknown) {
        setErrorMessage(err instanceof Error ? err.message : t("genericError"));
      } finally {
        setCheckoutLoading(null);
      }
    }
  };

  const handlePayInvoice = async (inv: InvoiceItem) => {
    if (inv.snapToken) {
      const scriptLoaded = await loadSnapScript();
      if (scriptLoaded && window.snap) {
        window.snap.pay(inv.snapToken, {
          onSuccess: async (result: unknown) => {
            await syncStatusAndRefresh(inv.midtransOrderId, t("paymentSuccess"), result);
          },
          onPending: async (result: unknown) => {
            await syncStatusAndRefresh(inv.midtransOrderId, undefined, result);
          },
          onError: async (result: unknown) => {
            await syncStatusAndRefresh(inv.midtransOrderId, undefined, result);
          },
          onClose: async () => {
            await syncStatusAndRefresh(inv.midtransOrderId);
          },
        });
        return;
      }
    }
    if (inv.snapUrl) {
      window.location.assign(inv.snapUrl);
    }
  };

  const handleConfirmDowngradeSelection = async () => {
    if (!targetDowngradePlan) return;
    setDowngradeSubmitting(true);
    setErrorMessage(null);

    try {
      const res = await fetch("/api/billing/downgrade-selection", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ activeSiteIds: selectedSiteIds }),
      });

      const result = await res.json();
      if (result.success) {
        setSuccessMessage(
          t("downgradeSelectionSuccess", {
            online: result.data.onlineSites,
            offline: result.data.offlineSites,
          })
        );
        setShowDowngradeModal(false);
        fetchBillingData();
      } else {
        setErrorMessage(result.error?.message || t("downgradeSelectionFailed"));
      }
    } catch (err: unknown) {
      setErrorMessage(err instanceof Error ? err.message : t("genericError"));
    } finally {
      setDowngradeSubmitting(false);
    }
  };

  const toggleSiteSelection = (siteId: string) => {
    if (!targetDowngradePlan) return;
    if (selectedSiteIds.includes(siteId)) {
      setSelectedSiteIds(selectedSiteIds.filter((id) => id !== siteId));
    } else {
      if (selectedSiteIds.length < targetDowngradePlan.maxPublishedSites) {
        setSelectedSiteIds([...selectedSiteIds, siteId]);
      }
    }
  };

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  const currentPlan = data?.plan
    ? {
        ...data.plan,
        description: ALL_PLANS.find((p) => p.id === data.plan.id)?.description || data.plan.description,
        interval: ALL_PLANS.find((p) => p.id === data.plan.id)?.interval || data.plan.interval,
      }
    : null;

  return (
    <DashboardShell activeView="billing">
      <div className="client-view max-w-6xl mx-auto space-y-8">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--line)]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 rounded-full border border-emerald-500/20 text-xs font-bold uppercase tracking-wider mb-2">
              <CreditCard className="w-3.5 h-3.5" />
              <span>{t("badge")}</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[var(--ink)] tracking-tight">
              {t("title")}
            </h1>
            <p className="text-[var(--muted)] text-xs md:text-sm mt-1">
              {t("subtitle")}
            </p>
          </div>
          <button
            onClick={() => setShowPlanModal(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs md:text-sm font-bold rounded-xl transition shadow-xs hover:shadow-md cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t("choosePlan")}</span>
          </button>
        </div>

        {/* ALERT MESSAGES */}
        {successMessage && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-emerald-900 dark:text-emerald-200 text-xs md:text-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
            <div className="flex-1 font-medium">{successMessage}</div>
            <button onClick={() => setSuccessMessage(null)} className="text-emerald-700 dark:text-emerald-300 font-bold p-1 hover:opacity-75">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {errorMessage && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/30 rounded-2xl text-rose-900 dark:text-rose-200 text-xs md:text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
            <div className="flex-1 font-medium">{errorMessage}</div>
            <button onClick={() => setErrorMessage(null)} className="text-rose-700 dark:text-rose-300 font-bold p-1 hover:opacity-75">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* LOADING STATE */}
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[300px] border border-[var(--line)] bg-[var(--surface)] rounded-3xl p-8">
            <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mb-3" />
            <p className="text-[var(--muted)] text-xs font-semibold">{t("loadingData")}</p>
          </div>
        ) : (
          <>
            {/* GRID STATUS PAKET & KUOTA PEMAKAIAN */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Card 1: Paket Aktif (Gradient Forest Theme) */}
              <div className="bg-gradient-to-br from-[#071a17] via-[#0e2621] to-[#12352a] text-white rounded-3xl p-6 border border-[var(--line)] shadow-xl relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                  <Zap className="w-40 h-40 text-emerald-400" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 bg-white/10 text-emerald-300 rounded-full border border-white/20 backdrop-blur-xs">
                      {currentPlan ? t("activePlan") : t("noPlan")}
                    </span>
                    <span className="text-xs text-emerald-200 font-bold">
                      {currentPlan ? `${formatRupiah(currentPlan.price)} / ${currentPlan.interval}` : "-"}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tight mb-2">
                    {currentPlan ? currentPlan.name : t("noPlan")}
                  </h3>
                  <p className="text-emerald-100/80 text-xs leading-relaxed mb-6">
                    {currentPlan ? currentPlan.description : t("noPlanDesc")}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 mt-auto">
                  <div className="flex items-center justify-between text-xs text-emerald-200">
                    <span>{t("periodStatus")}</span>
                    <span className="font-bold text-white">
                      {data?.subscription?.currentPeriodEnd
                        ? new Date(data.subscription.currentPeriodEnd).toLocaleDateString(locale === "en" ? "en-US" : "id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })
                        : t("statusInactive")}
                    </span>
                  </div>
                </div>
              </div>

              {/* Card 2: Kuota Total Situs */}
              <div className="bg-[var(--surface)] border border-[var(--line)] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Layers className="w-4 h-4" />
                      </div>
                      {t("siteQuota")}
                    </span>
                    <span className="text-xs font-black text-[var(--ink)]">
                      {data?.siteQuota.currentCount} / {data?.siteQuota.limit} {locale === "en" ? "Sites" : "Situs"}
                    </span>
                  </div>
                  <div className="w-full bg-[var(--surface-soft)] rounded-full h-2.5 mb-4 overflow-hidden border border-[var(--line)]">
                    <div
                      className="bg-emerald-600 h-2.5 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          100,
                          ((data?.siteQuota.currentCount || 0) / (data?.siteQuota.limit || 1)) * 100
                        )}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {t("siteQuotaSub")}
                  </p>
                </div>
                {!data?.siteQuota.allowed && (
                  <div className="mt-4 p-2.5 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs rounded-xl border border-amber-500/20 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                    <span>{t("siteQuotaFull")}</span>
                  </div>
                )}
              </div>

              {/* Card 3: Kuota Situs Published (Online) */}
              <div className="bg-[var(--surface)] border border-[var(--line)] rounded-3xl p-6 shadow-xs flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-[var(--ink)] flex items-center gap-2">
                      <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                        <Globe className="w-4 h-4" />
                      </div>
                      {t("publishQuota")}
                    </span>
                    <span className="text-xs font-black text-[var(--ink)]">
                      {data?.publishQuota.currentPublishedCount} / {data?.publishQuota.limit} {locale === "en" ? "Live" : "Online"}
                    </span>
                  </div>
                  <div className="w-full bg-[var(--surface-soft)] rounded-full h-2.5 mb-4 overflow-hidden border border-[var(--line)]">
                    <div
                      className="bg-emerald-500 h-2.5 rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(
                          100,
                          ((data?.publishQuota.currentPublishedCount || 0) /
                            (data?.publishQuota.limit || 1)) *
                            100
                        )}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-[var(--muted)] leading-relaxed">
                    {t("publishQuotaSub")}
                  </p>
                </div>
                {!data?.publishQuota.allowed && (
                  <div className="mt-4 p-2.5 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs rounded-xl border border-amber-500/20 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                    <span>{t("publishQuotaFull")}</span>
                  </div>
                )}
              </div>
            </div>

            {/* TABEL RIWAYAT TAGIHAN & INVOICE */}
            <div className="bg-[var(--surface)] border border-[var(--line)] rounded-3xl shadow-xs overflow-hidden">
              <div className="p-6 border-b border-[var(--line)] flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-bold text-[var(--ink)] flex items-center gap-2">
                    <Clock className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    {t("invoicesTitle")}
                  </h2>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    {t("invoicesSub")}
                  </p>
                </div>
                <button
                  onClick={() => syncStatusAndRefresh(undefined, t("syncSuccess"))}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-[var(--surface-soft)] hover:bg-emerald-500/10 text-[var(--ink)] hover:text-emerald-600 text-xs font-semibold rounded-xl border border-[var(--line)] transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t("syncMidtrans")}</span>
                </button>
              </div>

              {invoices.length === 0 ? (
                <div className="p-12 text-center text-[var(--muted)] text-xs">
                  <CreditCard className="w-10 h-10 text-[var(--muted)] mx-auto mb-3 opacity-50" />
                  {t("noInvoicesDesc")}
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-[var(--ink)]">
                    <thead className="bg-[var(--surface-soft)] text-[var(--muted)] text-[11px] uppercase font-bold tracking-wider border-b border-[var(--line)]">
                      <tr>
                        <th className="py-4 px-6">{t("orderId")}</th>
                        <th className="py-4 px-6">{t("date")}</th>
                        <th className="py-4 px-6">{t("plan")}</th>
                        <th className="py-4 px-6">{t("totalBill")}</th>
                        <th className="py-4 px-6">{t("paymentStatus")}</th>
                        <th className="py-4 px-6 text-right">{t("action")}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line)]">
                      {invoices.map((inv) => (
                        <tr key={inv.id} className="hover:bg-[var(--surface-soft)] transition">
                          <td className="py-4 px-6 font-mono text-xs font-semibold text-[var(--ink)]">
                            {inv.midtransOrderId}
                          </td>
                          <td className="py-4 px-6 text-xs text-[var(--muted)]">
                            {new Date(inv.createdAt).toLocaleString(locale === "en" ? "en-US" : "id-ID", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </td>
                          <td className="py-4 px-6 font-bold text-[var(--ink)] capitalize">
                            {inv.plan}
                          </td>
                          <td className="py-4 px-6 font-extrabold text-[var(--ink)]">
                            {formatRupiah(inv.amount)}
                          </td>
                          <td className="py-4 px-6">
                            {inv.status === "paid" && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                {t("paid")}
                              </span>
                            )}
                            {inv.status === "pending" && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                                <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                                {t("pending")}
                              </span>
                            )}
                            {inv.status === "cancelled" && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-500/15 text-slate-700 dark:text-slate-300 border border-slate-500/30">
                                <XCircle className="w-3.5 h-3.5 text-slate-500" />
                                {t("cancelled")}
                              </span>
                            )}
                            {inv.status === "failed" && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30">
                                <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                                {t("failed")}
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-6 text-right">
                            {inv.status === "pending" ? (
                              <div className="flex items-center justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => handlePayInvoice(inv)}
                                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-xs cursor-pointer"
                                >
                                  <span>{t("payNow")}</span>
                                  <ExternalLink className="w-3 h-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setCancelModalInvoice(inv)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-transparent hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 text-xs font-bold rounded-xl border border-rose-500/30 hover:border-rose-500 transition cursor-pointer"
                                  title={t("cancelOrder")}
                                >
                                  <X className="w-3.5 h-3.5" />
                                  <span>{t("cancelOrder")}</span>
                                </button>
                              </div>
                            ) : (
                              <span className="text-[var(--muted)] text-xs font-semibold">-</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </>
        )}

        {/* MODAL 1: PERBANDINGAN & PEMILIHAN PAKET (UPGRADE / DOWNGRADE) */}
        {showPlanModal && (
          <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
            <div className="bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative my-auto animate-in zoom-in-95 duration-200">
              <button
                onClick={() => setShowPlanModal(false)}
                className="absolute top-6 right-6 text-[var(--muted)] hover:text-[var(--ink)] p-2 rounded-full hover:bg-[var(--surface-soft)] transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="text-center max-w-lg mx-auto mb-8">
                <span className="text-[10px] uppercase font-bold tracking-wider px-3 py-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 rounded-full border border-emerald-500/20">
                  {t("plansModalBadge")}
                </span>
                <h2 className="text-2xl font-black text-[var(--ink)] tracking-tight mt-3">
                  {t("plansModalTitle")}
                </h2>
                <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
                  {t("plansModalSub")}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {ALL_PLANS.map((plan) => {
                  const isCurrent = currentPlan?.id === plan.id;
                  const isProcessing = checkoutLoading === plan.id;

                  return (
                    <div
                      key={plan.id}
                      className={`rounded-2xl p-6 border transition flex flex-col justify-between relative ${
                        isCurrent
                          ? "border-emerald-500 bg-emerald-500/10 ring-2 ring-emerald-500"
                          : "border-[var(--line)] hover:border-emerald-500 bg-[var(--surface)]"
                      }`}
                    >
                      {isCurrent && (
                        <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-emerald-600 text-white text-[10px] font-bold uppercase rounded-full tracking-wider shadow-xs">
                          {t("currentPlanBadge")}
                        </span>
                      )}

                      <div>
                        <h3 className="text-xl font-bold text-[var(--ink)]">{plan.name}</h3>
                        <p className="text-xs text-[var(--muted)] min-h-[36px] mt-1 leading-relaxed">{plan.description}</p>

                        <div className="my-4">
                          <span className="text-3xl font-extrabold text-[var(--ink)]">
                            {formatRupiah(plan.price)}
                          </span>
                          <span className="text-xs text-[var(--muted)] font-medium">
                            {" "} / {plan.interval}
                          </span>
                        </div>

                        <ul className="space-y-2.5 text-xs text-[var(--muted)] my-6 border-t border-[var(--line)] pt-4">
                          <li className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Max <strong className="text-[var(--ink)]">{plan.maxSites}</strong> {locale === "en" ? "Total Sites" : "Situs Total"}</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Max <strong className="text-[var(--ink)]">{plan.maxPublishedSites}</strong> {locale === "en" ? "Live Sites" : "Situs Online"}</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check
                              className={`w-4 h-4 shrink-0 ${
                                plan.customDomainAllowed ? "text-emerald-600" : "text-[var(--muted)] opacity-40"
                              }`}
                            />
                            <span className={plan.customDomainAllowed ? "font-semibold text-[var(--ink)]" : "text-[var(--muted)] opacity-60"}>
                              Custom Domain (CNAME)
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check
                              className={`w-4 h-4 shrink-0 ${
                                plan.leadExportAllowed ? "text-emerald-600" : "text-[var(--muted)] opacity-40"
                              }`}
                            />
                            <span className={plan.leadExportAllowed ? "font-semibold text-[var(--ink)]" : "text-[var(--muted)] opacity-60"}>
                              {locale === "en" ? "Lead Data Export (CSV)" : "Ekspor Data Lead (CSV)"}
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check
                              className={`w-4 h-4 shrink-0 ${
                                plan.analyticsAllowed ? "text-emerald-600" : "text-[var(--muted)] opacity-40"
                              }`}
                            />
                            <span className={plan.analyticsAllowed ? "font-semibold text-[var(--ink)]" : "text-[var(--muted)] opacity-60"}>
                              {locale === "en" ? "Visitor Insights & Analytics" : "Insight & Analitik Pengunjung"}
                            </span>
                          </li>
                        </ul>
                      </div>

                      <button
                        disabled={isCurrent || isProcessing}
                        onClick={() => handleSelectPlan(plan)}
                        className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-2 cursor-pointer ${
                          isCurrent
                            ? "bg-[var(--surface-soft)] text-[var(--muted)] cursor-not-allowed border border-[var(--line)]"
                            : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs"
                        }`}
                      >
                        {isProcessing ? (
                          <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>{t("processing")}</span>
                          </>
                        ) : isCurrent ? (
                          t("currentPlanBadge")
                        ) : (
                          <>
                            <span>{t("selectPlan", { name: plan.name })}</span>
                            <ArrowRight className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* MODAL 2: DOWNGRADE SITE SELECTION (FR-12) */}
        {showDowngradeModal && targetDowngradePlan && (
          <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto animate-in fade-in duration-200">
            <div className="bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative my-auto animate-in zoom-in-95 duration-200">
              <button
                onClick={() => setShowDowngradeModal(false)}
                className="absolute top-6 right-6 text-[var(--muted)] hover:text-[var(--ink)] p-2 rounded-full hover:bg-[var(--surface-soft)] transition"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 text-amber-500 mb-3">
                <AlertCircle className="w-7 h-7 shrink-0" />
                <h2 className="text-xl font-bold text-[var(--ink)]">
                  {locale === "en" ? "Active Sites Selection (Downgrade)" : "Pilihan Situs Aktif (Downgrade Site Selector)"}
                </h2>
              </div>

              <p className="text-xs text-[var(--muted)] mb-4 leading-relaxed">
                {locale === "en" ? (
                  <>
                    You are switching your plan to <strong>{targetDowngradePlan.name}</strong> with a limit of{" "}
                    <strong className="text-[var(--ink)]">{targetDowngradePlan.maxPublishedSites} live sites</strong>. Please choose which sites will stay{" "}
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">Online</span>. Unselected sites will safely become{" "}
                    <span className="text-[var(--ink)] font-bold">Offline</span> without losing any content or leads.
                  </>
                ) : (
                  <>
                    Anda sedang mengubah paket ke <strong>{targetDowngradePlan.name}</strong> yang memiliki kuota maksimal{" "}
                    <strong className="text-[var(--ink)]">{targetDowngradePlan.maxPublishedSites} situs online</strong>. Silakan pilih situs mana yang tetap{" "}
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">Online</span>. Situs yang tidak dipilih akan diubah menjadi{" "}
                    <span className="text-[var(--ink)] font-bold">Offline</span> secara aman tanpa menghapus data Anda.
                  </>
                )}
              </p>

              <div className="bg-[var(--surface-soft)] border border-[var(--line)] rounded-2xl p-4 max-h-60 overflow-y-auto space-y-2 mb-6">
                {userSites
                  .filter((s) => s.status === "published")
                  .map((site) => {
                    const isChecked = selectedSiteIds.includes(site.id);
                    const isMaxReached =
                      selectedSiteIds.length >= targetDowngradePlan.maxPublishedSites && !isChecked;

                    return (
                      <label
                        key={site.id}
                        className={`flex items-center justify-between p-3 rounded-xl border transition cursor-pointer ${
                          isChecked
                            ? "bg-emerald-500/10 border-emerald-500/40 text-[var(--ink)]"
                            : isMaxReached
                            ? "opacity-50 cursor-not-allowed bg-[var(--surface)] border-[var(--line)]"
                            : "bg-[var(--surface)] border-[var(--line)] hover:border-emerald-500"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            disabled={isMaxReached}
                            checked={isChecked}
                            onChange={() => toggleSiteSelection(site.id)}
                            className="w-4 h-4 text-emerald-600 rounded focus:ring-emerald-500"
                          />
                          <div>
                            <div className="font-semibold text-xs text-[var(--ink)]">{site.title}</div>
                            <div className="text-[11px] text-[var(--muted)]">instan.page/{site.slug}</div>
                          </div>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            isChecked
                              ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300"
                              : "bg-[var(--surface-soft)] text-[var(--muted)]"
                          }`}
                        >
                          {isChecked
                            ? locale === "en" ? "Keep Live" : "Tetap Online"
                            : locale === "en" ? "Will Go Offline" : "Akan Offline"}
                        </span>
                      </label>
                    );
                  })}
              </div>

              <div className="flex items-center justify-between text-xs text-[var(--muted)] mb-6">
                <span>
                  {locale === "en" ? "Selected: " : "Terpilih: "}<strong className="text-[var(--ink)]">{selectedSiteIds.length}</strong> / {targetDowngradePlan.maxPublishedSites} {locale === "en" ? "Sites" : "Situs"}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowDowngradeModal(false)}
                  className="flex-1 py-2.5 px-4 bg-[var(--surface-soft)] hover:bg-[var(--line)] text-[var(--ink)] text-xs font-semibold rounded-xl transition cursor-pointer"
                >
                  {t("back")}
                </button>
                <button
                  disabled={downgradeSubmitting || selectedSiteIds.length === 0}
                  onClick={handleConfirmDowngradeSelection}
                  className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  {downgradeSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{locale === "en" ? "Saving..." : "Menyimpan..."}</span>
                    </>
                  ) : (
                    locale === "en" ? "Confirm Status Changes" : "Konfirmasi Perubahan Status"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL KONFIRMASI PEMBATALAN ORDER */}
        {cancelModalInvoice && (
          <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
            <div className="bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-3xl max-w-md w-full p-6 shadow-2xl relative my-auto animate-in zoom-in-95 duration-200 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-rose-500/10 text-rose-600 flex items-center justify-center shrink-0">
                  <AlertCircle className="w-5 h-5 text-rose-600" />
                </div>
                <div>
                  <h3 className="text-base font-black text-[var(--ink)]">
                    {t("cancelModalTitle")}
                  </h3>
                  <p className="text-xs text-[var(--muted)]">
                    {t("cancelModalDesc", { id: cancelModalInvoice.midtransOrderId })}
                  </p>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)] text-xs space-y-1.5">
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">{t("plan")}:</span>
                  <span className="font-bold capitalize text-[var(--ink)]">{cancelModalInvoice.plan}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[var(--muted)]">{t("totalBill")}:</span>
                  <span className="font-bold text-[var(--ink)]">{formatRupiah(cancelModalInvoice.amount)}</span>
                </div>
              </div>

              <p className="text-[11px] text-[var(--muted)]">
                {t("cancelModalNote")}
              </p>

              <div className="flex items-center justify-end gap-2.5 pt-2">
                <button
                  type="button"
                  disabled={cancelLoading}
                  onClick={() => setCancelModalInvoice(null)}
                  className="px-4 py-2 text-xs font-bold rounded-xl border border-[var(--line)] hover:bg-[var(--surface-soft)] transition text-[var(--ink)] cursor-pointer"
                >
                  {t("back")}
                </button>
                <button
                  type="button"
                  disabled={cancelLoading}
                  onClick={handleConfirmCancelInvoice}
                  className="px-4 py-2 text-xs font-bold rounded-xl bg-rose-600 hover:bg-rose-700 text-white transition shadow-xs flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                >
                  {cancelLoading ? (
                    <>
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      <span>{t("cancelling")}</span>
                    </>
                  ) : (
                    <span>{t("cancelConfirm")}</span>
                  )}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
