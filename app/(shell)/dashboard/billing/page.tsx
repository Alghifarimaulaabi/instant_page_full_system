"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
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
  CheckSquare,
  Square,
} from "lucide-react";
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

const ALL_PLANS: PlanConfig[] = [
  {
    id: "starter",
    name: "Starter",
    price: 99000,
    interval: "3 bulan",
    description: "Cocok untuk mencoba dan membangun landing page pertama Anda",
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
    interval: "3 bulan",
    description: "Ideal untuk UMKM dan bisnis berkembang yang butuh beberapa landing page",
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
    interval: "tahun",
    description: "Untuk agensi & bisnis profesional tanpa batasan kuota berlebihan",
    maxSites: 20,
    maxPublishedSites: 20,
    customDomainAllowed: true,
    leadExportAllowed: true,
    analyticsAllowed: true,
    prioritySupport: true,
    maxMediaStorageMb: 2000,
  },
];

declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        options?: {
          onSuccess?: (result: any) => void;
          onPending?: (result: any) => void;
          onError?: (result: any) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

export default function BillingDashboardPage() {
  const router = useRouter();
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
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Created Site From Wizard Draft State
  const [createdSiteFromDraft, setCreatedSiteFromDraft] = useState<any>(null);
  const [showCreatedSiteModal, setShowCreatedSiteModal] = useState(false);

  useEffect(() => {
    fetchBillingData();

    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      const orderId = urlParams.get("order_id");
      const status = urlParams.get("status");

      if (orderId || status) {
        if (status === "unfinish") {
          syncStatusAndRefresh(orderId || undefined);
          setErrorMessage("Pembayaran belum diselesaikan. Silakan lanjutkan pembayaran Anda.");
        } else if (status === "error") {
          syncStatusAndRefresh(orderId || undefined);
          setErrorMessage("Pembayaran gagal atau dibatalkan.");
        } else if (status === "success" || status === "finish" || status === "settlement" || orderId) {
          syncStatusAndRefresh(orderId || undefined, "Pembayaran berhasil diproses dan paket langganan aktif!");

          // Check if there is a pending wizard draft and auto-create the site, then redirect to editor
          const savedDraftStr = localStorage.getItem("instanpage-pending-wizard-draft");
          if (savedDraftStr) {
            try {
              const draftPayload = JSON.parse(savedDraftStr);
              fetch("/api/sites", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(draftPayload),
              })
                .then((r) => r.json())
                .then((json) => {
                  if (json.success && json.data?.id) {
                    localStorage.removeItem("instanpage-pending-wizard-draft");
                    window.location.href = `/editor/${json.data.id}`;
                  }
                })
                .catch((e) => console.error("Error creating site from draft in billing page:", e));
            } catch (e) {
              console.error("Failed to parse draft in billing page", e);
            }
          } else {
            // Fallback: If no draft exists, redirect to editor of user's latest site or create default site
            fetch("/api/sites")
              .then((r) => r.json())
              .then((json) => {
                if (json.success && Array.isArray(json.data) && json.data.length > 0) {
                  window.location.href = `/editor/${json.data[0].id}`;
                } else {
                  fetch("/api/sites", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                      title: "Landing Page Saya",
                      businessTypeId: "klinik-hewan",
                      layoutId: "petcare",
                      themeId: "warm-terracotta",
                      themeOverrides: {
                        primary: "#CD8560",
                        secondary: "#2C1A0E",
                        background: "#FAF8F5",
                        layoutAlignment: "left",
                        templateVersion: "v1",
                      },
                    }),
                  })
                    .then((r) => r.json())
                    .then((res) => {
                      if (res.success && res.data?.id) {
                        window.location.href = `/editor/${res.data.id}`;
                      }
                    });
                }
              })
              .catch((e) => console.error("Error fetching user sites in billing page:", e));
          }
        }
        window.history.replaceState({}, "", window.location.pathname);
      }
    }
  }, []);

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

  const { mutate } = useSWRConfig();

  const syncStatusAndRefresh = async (orderId?: string, customSuccessMsg?: string, callbackResult?: any) => {
    try {
      await fetch("/api/billing/sync-status", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderId, callbackResult }),
      });
    } catch (e) {
      console.error("Error syncing status:", e);
    } finally {
      await fetchBillingData();
      if (customSuccessMsg) {
        setSuccessMessage(customSuccessMsg);
      }
    }
  };

  const fetchBillingData = async () => {
    try {
      setLoading(true);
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
          setErrorMessage(result.error?.message || "Gagal memproses checkout");
          return;
        }

        const { snapToken, snapUrl, orderId } = result.data;
        const scriptLoaded = await loadSnapScript();

        if (scriptLoaded && window.snap && snapToken) {
          setShowPlanModal(false);
          window.snap.pay(snapToken, {
            onSuccess: async (result: any) => {
              await syncStatusAndRefresh(orderId, `Pembayaran paket ${plan.name} berhasil!`, result);
            },
            onPending: async (result: any) => {
              await syncStatusAndRefresh(orderId, undefined, result);
              setErrorMessage("Pembayaran pending. Silakan selesaikan pembayaran Anda.");
            },
            onError: async (result: any) => {
              await syncStatusAndRefresh(orderId, undefined, result);
              setErrorMessage("Pembayaran gagal atau dibatalkan.");
            },
            onClose: async () => {
              await syncStatusAndRefresh(orderId);
            },
          });
        } else if (snapUrl) {
          window.location.href = snapUrl;
        }
      } catch (err: any) {
        setErrorMessage(err.message || "Terjadi kesalahan koneksi");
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
          setSuccessMessage(`Berhasil mengubah paket ke ${plan.name}`);
          setShowPlanModal(false);
          fetchBillingData();
        } else {
          setErrorMessage(result.error?.message || "Gagal memproses downgrade");
        }
      } catch (err: any) {
        setErrorMessage(err.message || "Terjadi kesalahan");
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
          onSuccess: async (result: any) => {
            await syncStatusAndRefresh(inv.midtransOrderId, "Pembayaran berhasil!", result);
          },
          onPending: async (result: any) => {
            await syncStatusAndRefresh(inv.midtransOrderId, undefined, result);
          },
          onError: async (result: any) => {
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
      window.location.href = inv.snapUrl;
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
          `Berhasil memperbarui paket! ${result.data.onlineSites} situs tetap online dan ${result.data.offlineSites} situs diubah ke offline.`
        );
        setShowDowngradeModal(false);
        fetchBillingData();
      } else {
        setErrorMessage(result.error?.message || "Gagal menyimpan pilihan situs");
      }
    } catch (err: any) {
      setErrorMessage(err.message || "Terjadi kesalahan");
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

  const currentPlan = data?.plan || null;

  return (
    <DashboardShell activeView="billing">
      <div className="client-view max-w-6xl mx-auto space-y-8">
        {/* HEADER SECTION */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[var(--line)]">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 rounded-full border border-emerald-500/20 text-xs font-bold uppercase tracking-wider mb-2">
              <CreditCard className="w-3.5 h-3.5" />
              <span>Paket & Billing</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-extrabold text-[var(--ink)] tracking-tight">
              Billing & Paket Langganan
            </h1>
            <p className="text-[var(--muted)] text-xs md:text-sm mt-1">
              Kelola paket langganan Anda, kuota pemakaian situs, dan riwayat tagihan pembayaran Midtrans.
            </p>
          </div>
          <button
            onClick={() => setShowPlanModal(true)}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs md:text-sm font-bold rounded-xl transition shadow-xs hover:shadow-md cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Pilih / Tingkatkan Paket</span>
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
            <p className="text-[var(--muted)] text-xs font-semibold">Memuat data tagihan & langganan...</p>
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
                      {currentPlan ? "Paket Aktif" : "Belum Berlangganan"}
                    </span>
                    <span className="text-xs text-emerald-200 font-bold">
                      {currentPlan ? `${formatRupiah(currentPlan.price)} / ${currentPlan.interval === "year" || currentPlan.interval === "tahun" ? "thn" : "3 bln"}` : "-"}
                    </span>
                  </div>
                  <h3 className="text-3xl font-black text-white tracking-tight mb-2">
                    {currentPlan ? currentPlan.name : "Belum Ada Paket"}
                  </h3>
                  <p className="text-emerald-100/80 text-xs leading-relaxed mb-6">
                    {currentPlan
                      ? currentPlan.description
                      : "Anda belum berlangganan paket. Pilih paket langganan untuk mulai mengaktifkan situs Anda."}
                  </p>
                </div>

                <div className="border-t border-white/10 pt-4 mt-auto">
                  <div className="flex items-center justify-between text-xs text-emerald-200">
                    <span>Status Masa Aktif</span>
                    <span className="font-bold text-white">
                      {data?.subscription?.currentPeriodEnd
                        ? new Date(data.subscription.currentPeriodEnd).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                          })
                        : "Tidak Aktif"}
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
                      Kuota Total Situs
                    </span>
                    <span className="text-xs font-black text-[var(--ink)]">
                      {data?.siteQuota.currentCount} / {data?.siteQuota.limit} Situs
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
                    Situs yang disimpan sebagai draf atau dipublikasikan di akun Anda.
                  </p>
                </div>
                {!data?.siteQuota.allowed && (
                  <div className="mt-4 p-2.5 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs rounded-xl border border-amber-500/20 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                    <span>Kuota pembuatan situs penuh.</span>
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
                      Kuota Situs Online
                    </span>
                    <span className="text-xs font-black text-[var(--ink)]">
                      {data?.publishQuota.currentPublishedCount} / {data?.publishQuota.limit} Online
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
                    Situs yang aktif dapat diakses publik via URL <code className="text-emerald-600 dark:text-emerald-400 font-mono bg-emerald-500/10 px-1 py-0.5 rounded">instan.page/&lt;slug&gt;</code>.
                  </p>
                </div>
                {!data?.publishQuota.allowed && (
                  <div className="mt-4 p-2.5 bg-amber-500/10 text-amber-800 dark:text-amber-300 text-xs rounded-xl border border-amber-500/20 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
                    <span>Kuota publikasi online penuh.</span>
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
                    Riwayat Tagihan & Invoice
                  </h2>
                  <p className="text-xs text-[var(--muted)] mt-0.5">
                    Daftar transaksi pembayaran langganan Midtrans Anda.
                  </p>
                </div>
                <button
                  onClick={() => syncStatusAndRefresh(undefined, "Status tagihan berhasil disinkronkan!")}
                  className="inline-flex items-center gap-2 px-3.5 py-2 bg-[var(--surface-soft)] hover:bg-emerald-500/10 text-[var(--ink)] hover:text-emerald-600 text-xs font-semibold rounded-xl border border-[var(--line)] transition cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Sinkronkan Status Midtrans</span>
                </button>
              </div>

              {invoices.length === 0 ? (
                <div className="p-12 text-center text-[var(--muted)] text-xs">
                  <CreditCard className="w-10 h-10 text-[var(--muted)] mx-auto mb-3 opacity-50" />
                  Belum ada riwayat transaksi pembayaran.
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-[var(--ink)]">
                    <thead className="bg-[var(--surface-soft)] text-[var(--muted)] text-[11px] uppercase font-bold tracking-wider border-b border-[var(--line)]">
                      <tr>
                        <th className="py-4 px-6">Order ID</th>
                        <th className="py-4 px-6">Tanggal</th>
                        <th className="py-4 px-6">Paket</th>
                        <th className="py-4 px-6">Nominal</th>
                        <th className="py-4 px-6">Status</th>
                        <th className="py-4 px-6 text-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--line)]">
                      {invoices.map((inv) => (
                        <tr key={inv.id} className="hover:bg-[var(--surface-soft)] transition">
                          <td className="py-4 px-6 font-mono text-xs font-semibold text-[var(--ink)]">
                            {inv.midtransOrderId}
                          </td>
                          <td className="py-4 px-6 text-xs text-[var(--muted)]">
                            {new Date(inv.createdAt).toLocaleString("id-ID", {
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
                                Lunas
                              </span>
                            )}
                            {inv.status === "pending" && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                                <Clock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                                Menunggu
                              </span>
                            )}
                            {inv.status === "failed" && (
                              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30">
                                <AlertCircle className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                                Gagal / Kedaluwarsa
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-6 text-right">
                            {inv.status === "pending" ? (
                              <button
                                onClick={() => handlePayInvoice(inv)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition shadow-xs cursor-pointer"
                              >
                                <span>Bayar Sekarang</span>
                                <ExternalLink className="w-3 h-3" />
                              </button>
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
                  Pilihan Paket Langganan
                </span>
                <h2 className="text-2xl font-black text-[var(--ink)] tracking-tight mt-3">
                  Tingkatkan Potensi Bisnis Anda
                </h2>
                <p className="text-xs text-[var(--muted)] mt-1 leading-relaxed">
                  Pilih paket yang sesuai dengan kebutuhan landing page dan pertumbuhan bisnis Anda.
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
                          Paket Anda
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
                            {" "} / {plan.interval === "tahun" || plan.interval === "year" ? "tahun" : "3 bulan"}
                          </span>
                        </div>

                        <ul className="space-y-2.5 text-xs text-[var(--muted)] my-6 border-t border-[var(--line)] pt-4">
                          <li className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Max <strong className="text-[var(--ink)]">{plan.maxSites}</strong> Situs Total</span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                            <span>Max <strong className="text-[var(--ink)]">{plan.maxPublishedSites}</strong> Situs Online</span>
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
                              Ekspor Data Lead (CSV)
                            </span>
                          </li>
                          <li className="flex items-center gap-2">
                            <Check
                              className={`w-4 h-4 shrink-0 ${
                                plan.analyticsAllowed ? "text-emerald-600" : "text-[var(--muted)] opacity-40"
                              }`}
                            />
                            <span className={plan.analyticsAllowed ? "font-semibold text-[var(--ink)]" : "text-[var(--muted)] opacity-60"}>
                              Insight & Analitik Pengunjung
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
                            <span>Memproses...</span>
                          </>
                        ) : isCurrent ? (
                          "Paket Saat Ini"
                        ) : (
                          <>
                            <span>Pilih Paket {plan.name}</span>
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
                  Pilihan Situs Aktif (Downgrade Site Selector)
                </h2>
              </div>

              <p className="text-xs text-[var(--muted)] mb-4 leading-relaxed">
                Anda sedang mengubah paket ke <strong>{targetDowngradePlan.name}</strong> yang memiliki kuota maksimal{" "}
                <strong className="text-[var(--ink)]">{targetDowngradePlan.maxPublishedSites} situs online</strong>. Silakan pilih situs mana yang tetap{" "}
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">Online</span>. Situs yang tidak dipilih akan diubah menjadi{" "}
                <span className="text-[var(--ink)] font-bold">Offline</span> secara aman tanpa menghapus data Anda.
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
                          {isChecked ? "Tetap Online" : "Akan Offline"}
                        </span>
                      </label>
                    );
                  })}
              </div>

              <div className="flex items-center justify-between text-xs text-[var(--muted)] mb-6">
                <span>
                  Terpilih: <strong className="text-[var(--ink)]">{selectedSiteIds.length}</strong> / {targetDowngradePlan.maxPublishedSites} Situs
                </span>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setShowDowngradeModal(false)}
                  className="flex-1 py-2.5 px-4 bg-[var(--surface-soft)] hover:bg-[var(--line)] text-[var(--ink)] text-xs font-semibold rounded-xl transition cursor-pointer"
                >
                  Batal
                </button>
                <button
                  disabled={downgradeSubmitting || selectedSiteIds.length === 0}
                  onClick={handleConfirmDowngradeSelection}
                  className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-2 shadow-xs cursor-pointer"
                >
                  {downgradeSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Menyimpan...</span>
                    </>
                  ) : (
                    "Konfirmasi Perubahan Status"
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: SUKSES PEMBUATAN SITUS DARI DRAFT WIZARD */}
        {showCreatedSiteModal && createdSiteFromDraft && (
          <div className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
            <div className="bg-[var(--surface)] text-[var(--ink)] border border-[var(--line)] rounded-3xl max-w-md w-full p-6 md:p-8 shadow-2xl relative my-auto animate-in zoom-in-95 duration-200 text-center space-y-5">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center mx-auto ring-8 ring-emerald-500/5">
                <Sparkles className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <h3 className="text-xl font-black text-[var(--ink)]">
                  Pembayaran Berhasil & Landing Page Siap! 🎉
                </h3>
                <p className="text-xs text-[var(--muted)]">
                  Situs <strong className="text-[var(--ink)]">"{createdSiteFromDraft.title}"</strong> telah berhasil dibuat sesuai template pilihan Anda.
                </p>
              </div>

              {createdSiteFromDraft.slug && (
                <div className="p-3 rounded-xl bg-[var(--surface-soft)] border border-[var(--line)] text-xs font-mono text-emerald-700 dark:text-emerald-300">
                  instan.page/{createdSiteFromDraft.slug}
                </div>
              )}

              <div className="space-y-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => router.push(`/editor/${createdSiteFromDraft.id}`)}
                  className="w-full py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm rounded-xl transition shadow-xl flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Edit Halaman di Editor Situs →</span>
                </button>

                <button
                  type="button"
                  onClick={() => setShowCreatedSiteModal(false)}
                  className="w-full py-2.5 bg-transparent hover:bg-[var(--surface-soft)] text-[var(--ink)] font-bold text-xs rounded-xl border border-[var(--line)] transition flex items-center justify-center cursor-pointer"
                >
                  <span>Tetap di Dashboard Billing</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
