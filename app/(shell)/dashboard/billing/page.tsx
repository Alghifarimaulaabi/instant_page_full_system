"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  CreditCard,
  Zap,
  Check,
  CheckCircle2,
  AlertCircle,
  Clock,
  ExternalLink,
  Loader2,
  ShieldCheck,
  ArrowRight,
  Globe,
  Sparkles,
  Layers,
} from "lucide-react";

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
    price: 0,
    interval: "month",
    description: "Cocok untuk mencoba dan membangun landing page pertama Anda",
    maxSites: 1,
    maxPublishedSites: 1,
    customDomainAllowed: false,
    leadExportAllowed: false,
    prioritySupport: false,
    maxMediaStorageMb: 50,
  },
  {
    id: "growth",
    name: "Growth",
    price: 99000,
    interval: "month",
    description: "Ideal untuk UMKM dan bisnis berkembang yang butuh beberapa landing page",
    maxSites: 5,
    maxPublishedSites: 5,
    customDomainAllowed: true,
    leadExportAllowed: true,
    prioritySupport: false,
    maxMediaStorageMb: 500,
  },
  {
    id: "pro",
    name: "Pro",
    price: 249000,
    interval: "month",
    description: "Untuk agensi & bisnis profesional tanpa batasan kuota berlebihan",
    maxSites: 20,
    maxPublishedSites: 20,
    customDomainAllowed: true,
    leadExportAllowed: true,
    prioritySupport: true,
    maxMediaStorageMb: 2000,
  },
];

export default function BillingDashboardPage() {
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

  useEffect(() => {
    fetchBillingData();
  }, []);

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
    } catch (err) {
      console.error("Error fetching billing data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectPlan = async (plan: PlanConfig) => {
    setErrorMessage(null);
    if (!data) return;

    const currentPlanId = data.plan.id;
    if (plan.id === currentPlanId) return;

    // ALUR UPGRADE (Bayar Paket Baru)
    if (plan.price > data.plan.price) {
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

        const { snapUrl } = result.data;
        if (snapUrl) {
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

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="w-8 h-8 text-emerald-600 animate-spin mb-3" />
        <p className="text-gray-500 text-sm font-medium">Memuat data tagihan & langganan...</p>
      </div>
    );
  }

  const currentPlan = data?.plan || ALL_PLANS[0];

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-100 pb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
            <CreditCard className="w-7 h-7 text-emerald-600" />
            Billing & Paket Langganan
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Kelola paket langganan Anda, kuota pemakaian situs, dan riwayat tagihan pembayaran Midtrans.
          </p>
        </div>
        <button
          onClick={() => setShowPlanModal(true)}
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold rounded-xl transition shadow-sm hover:shadow"
        >
          <Sparkles className="w-4 h-4" />
          Ubah / Tingkatkan Paket
        </button>
      </div>

      {/* Alert Messages */}
      {successMessage && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800 text-sm flex items-start gap-3">
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div className="flex-1">{successMessage}</div>
          <button onClick={() => setSuccessMessage(null)} className="text-emerald-600 font-bold">
            ×
          </button>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-rose-50 border border-rose-200 rounded-xl text-rose-800 text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1">{errorMessage}</div>
          <button onClick={() => setErrorMessage(null)} className="text-rose-600 font-bold">
            ×
          </button>
        </div>
      )}

      {/* Grid Status Paket & Kuota Pemakaian */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1: Paket Aktif */}
        <div className="bg-gradient-to-br from-emerald-950 to-forest-900 text-white rounded-2xl p-6 shadow-md relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
            <Zap className="w-40 h-40 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-500/30">
                Paket Aktif
              </span>
              <span className="text-sm text-emerald-200 font-medium">
                {currentPlan.price === 0 ? "Gratis" : `${formatRupiah(currentPlan.price)}/bln`}
              </span>
            </div>
            <h3 className="text-3xl font-extrabold text-white mb-2">{currentPlan.name}</h3>
            <p className="text-emerald-100/80 text-xs leading-relaxed mb-6">{currentPlan.description}</p>
          </div>

          <div className="border-t border-white/10 pt-4 mt-auto">
            <div className="flex items-center justify-between text-xs text-emerald-200">
              <span>Status Masa Aktif</span>
              <span className="font-semibold text-white">
                {data?.subscription?.currentPeriodEnd
                  ? new Date(data.subscription.currentPeriodEnd).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  : "Selamanya (Starter)"}
              </span>
            </div>
          </div>
        </div>

        {/* Card 2: Kuota Total Situs */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-600" />
                Kuota Total Situs
              </span>
              <span className="text-xs font-bold text-gray-500">
                {data?.siteQuota.currentCount} / {data?.siteQuota.limit} Situs
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 mb-4 overflow-hidden">
              <div
                className="bg-emerald-600 h-3 rounded-full transition-all duration-500"
                style={{
                  width: `${Math.min(
                    100,
                    ((data?.siteQuota.currentCount || 0) / (data?.siteQuota.limit || 1)) * 100
                  )}%`,
                }}
              />
            </div>
            <p className="text-xs text-gray-500">
              Situs yang disimpan sebagai draf atau dipublikasikan di akun Anda.
            </p>
          </div>
          {!data?.siteQuota.allowed && (
            <div className="mt-4 p-2.5 bg-amber-50 text-amber-800 text-xs rounded-lg border border-amber-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>Kuota pembuatan situs penuh.</span>
            </div>
          )}
        </div>

        {/* Card 3: Kuota Situs Published (Online) */}
        <div className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-semibold text-gray-700 flex items-center gap-2">
                <Globe className="w-4 h-4 text-emerald-600" />
                Kuota Situs Online
              </span>
              <span className="text-xs font-bold text-gray-500">
                {data?.publishQuota.currentPublishedCount} / {data?.publishQuota.limit} Online
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3 mb-4 overflow-hidden">
              <div
                className="bg-emerald-500 h-3 rounded-full transition-all duration-500"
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
            <p className="text-xs text-gray-500">
              Situs yang aktif dapat diakses oleh publik via URL <code className="text-emerald-700 bg-emerald-50 px-1 rounded">instan.page/&lt;slug&gt;</code>.
            </p>
          </div>
          {!data?.publishQuota.allowed && (
            <div className="mt-4 p-2.5 bg-amber-50 text-amber-800 text-xs rounded-lg border border-amber-200 flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-amber-600" />
              <span>Kuota publikasi online penuh.</span>
            </div>
          )}
        </div>
      </div>

      {/* Section: Tabel Riwayat Tagihan / Invoice */}
      <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-emerald-600" />
              Riwayat Tagihan & Invoice
            </h2>
            <p className="text-xs text-gray-500 mt-0.5">
              Daftar transaksi pembayaran langganan Midtrans Anda.
            </p>
          </div>
        </div>

        {invoices.length === 0 ? (
          <div className="p-12 text-center text-gray-400 text-sm">
            <CreditCard className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            Belum ada riwayat transaksi pembayaran.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-600">
              <thead className="bg-gray-50 text-xs uppercase font-semibold text-gray-500 border-b border-gray-200">
                <tr>
                  <th className="py-3.5 px-6">Order ID</th>
                  <th className="py-3.5 px-6">Tanggal</th>
                  <th className="py-3.5 px-6">Paket</th>
                  <th className="py-3.5 px-6">Nominal</th>
                  <th className="py-3.5 px-6">Status</th>
                  <th className="py-3.5 px-6 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {invoices.map((inv) => (
                  <tr key={inv.id} className="hover:bg-gray-50/50 transition">
                    <td className="py-4 px-6 font-mono text-xs text-gray-900 font-semibold">
                      {inv.midtransOrderId}
                    </td>
                    <td className="py-4 px-6 text-xs text-gray-500">
                      {new Date(inv.createdAt).toLocaleString("id-ID", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </td>
                    <td className="py-4 px-6 font-medium text-gray-900 capitalize">
                      {inv.plan}
                    </td>
                    <td className="py-4 px-6 font-semibold text-gray-900">
                      {formatRupiah(inv.amount)}
                    </td>
                    <td className="py-4 px-6">
                      {inv.status === "paid" && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Lunas
                        </span>
                      )}
                      {inv.status === "pending" && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800">
                          <Clock className="w-3.5 h-3.5 text-amber-600" />
                          Menunggu
                        </span>
                      )}
                      {inv.status === "failed" && (
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-100 text-rose-800">
                          <AlertCircle className="w-3.5 h-3.5 text-rose-600" />
                          Gagal / Kedaluwarsa
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-6 text-right">
                      {inv.status === "pending" && inv.snapUrl ? (
                        <a
                          href={inv.snapUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-lg transition"
                        >
                          Bayar Sekarang
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-gray-400 text-xs">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* MODAL 1: PERBANDINGAN & PEMILIHAN PAKET (UPGRADE / DOWNGRADE) */}
      {showPlanModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative">
            <button
              onClick={() => setShowPlanModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-xl font-bold"
            >
              ×
            </button>

            <div className="text-center max-w-lg mx-auto mb-8">
              <span className="text-xs uppercase font-bold tracking-wider px-3 py-1 bg-emerald-100 text-emerald-800 rounded-full">
                Pilihan Paket Langganan
              </span>
              <h2 className="text-2xl font-extrabold text-gray-900 mt-2">
                Tingkatkan Potensi Bisnis Anda
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                Pilih paket yang sesuai dengan kebutuhan landing page dan pertumbuhan bisnis Anda.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {ALL_PLANS.map((plan) => {
                const isCurrent = currentPlan.id === plan.id;
                const isProcessing = checkoutLoading === plan.id;

                return (
                  <div
                    key={plan.id}
                    className={`rounded-2xl p-6 border transition flex flex-col justify-between relative ${
                      isCurrent
                        ? "border-emerald-600 bg-emerald-50/40 ring-2 ring-emerald-600"
                        : "border-gray-200 hover:border-emerald-500 bg-white"
                    }`}
                  >
                    {isCurrent && (
                      <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-emerald-600 text-white text-[10px] font-bold uppercase rounded-full tracking-wider shadow">
                        Paket Anda
                      </span>
                    )}

                    <div>
                      <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                      <p className="text-xs text-gray-500 min-h-[36px] mt-1">{plan.description}</p>

                      <div className="my-4">
                        <span className="text-3xl font-extrabold text-gray-900">
                          {plan.price === 0 ? "Rp 0" : formatRupiah(plan.price)}
                        </span>
                        <span className="text-xs text-gray-500 font-medium"> / bulan</span>
                      </div>

                      <ul className="space-y-2.5 text-xs text-gray-600 my-6 border-t border-gray-100 pt-4">
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Max <strong>{plan.maxSites}</strong> Situs Total</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check className="w-4 h-4 text-emerald-600 shrink-0" />
                          <span>Max <strong>{plan.maxPublishedSites}</strong> Situs Online</span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check
                            className={`w-4 h-4 shrink-0 ${
                              plan.customDomainAllowed ? "text-emerald-600" : "text-gray-300"
                            }`}
                          />
                          <span className={plan.customDomainAllowed ? "font-semibold text-gray-800" : "text-gray-400"}>
                            Custom Domain (CNAME)
                          </span>
                        </li>
                        <li className="flex items-center gap-2">
                          <Check
                            className={`w-4 h-4 shrink-0 ${
                              plan.leadExportAllowed ? "text-emerald-600" : "text-gray-300"
                            }`}
                          />
                          <span className={plan.leadExportAllowed ? "font-semibold text-gray-800" : "text-gray-400"}>
                            Ekspor Data Lead (CSV)
                          </span>
                        </li>
                      </ul>
                    </div>

                    <button
                      disabled={isCurrent || isProcessing}
                      onClick={() => handleSelectPlan(plan)}
                      className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-2 ${
                        isCurrent
                          ? "bg-gray-200 text-gray-500 cursor-not-allowed"
                          : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm"
                      }`}
                    >
                      {isProcessing ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          Memproses...
                        </>
                      ) : isCurrent ? (
                        "Paket Saat Ini"
                      ) : (
                        <>
                          Pilih Paket {plan.name}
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
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-xl w-full p-6 md:p-8 shadow-2xl relative">
            <button
              onClick={() => setShowDowngradeModal(false)}
              className="absolute top-6 right-6 text-gray-400 hover:text-gray-600 text-xl font-bold"
            >
              ×
            </button>

            <div className="flex items-center gap-3 text-amber-600 mb-3">
              <AlertCircle className="w-7 h-7 shrink-0" />
              <h2 className="text-xl font-bold text-gray-900">
                Pilihan Situs Aktif (Downgrade Site Selector - FR-12)
              </h2>
            </div>

            <p className="text-sm text-gray-600 mb-4 leading-relaxed">
              Anda sedang mengubah paket ke <strong>{targetDowngradePlan.name}</strong> yang memiliki kuota maksimal{" "}
              <strong>{targetDowngradePlan.maxPublishedSites} situs online</strong>. Silakan pilih situs mana yang tetap{" "}
              <span className="text-emerald-700 font-bold">Online</span>. Situs yang tidak dipilih akan diubah menjadi{" "}
              <span className="text-gray-700 font-bold">Offline (offline_downgraded)</span> secara aman tanpa menghapus data Anda.
            </p>

            <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 max-h-60 overflow-y-auto space-y-2 mb-6">
              {userSites
                .filter((s) => s.status === "published")
                .map((site) => {
                  const isChecked = selectedSiteIds.includes(site.id);
                  const isMaxReached =
                    selectedSiteIds.length >= targetDowngradePlan.maxPublishedSites && !isChecked;

                  return (
                    <label
                      key={site.id}
                      className={`flex items-center justify-between p-3 rounded-lg border transition cursor-pointer ${
                        isChecked
                          ? "bg-emerald-50 border-emerald-300 text-emerald-950"
                          : isMaxReached
                          ? "opacity-50 cursor-not-allowed bg-gray-100 border-gray-200"
                          : "bg-white border-gray-200 hover:border-gray-300"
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
                          <div className="font-semibold text-sm">{site.title}</div>
                          <div className="text-xs text-gray-500">instan.page/{site.slug}</div>
                        </div>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2 py-0.5 rounded ${
                          isChecked
                            ? "bg-emerald-200 text-emerald-800"
                            : "bg-gray-200 text-gray-600"
                        }`}
                      >
                        {isChecked ? "Tetap Online" : "Akan Offline"}
                      </span>
                    </label>
                  );
                })}
            </div>

            <div className="flex items-center justify-between text-xs text-gray-500 mb-6">
              <span>
                Terpilih: <strong>{selectedSiteIds.length}</strong> / {targetDowngradePlan.maxPublishedSites} Situs
              </span>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowDowngradeModal(false)}
                className="flex-1 py-2.5 px-4 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-xl transition"
              >
                Batal
              </button>
              <button
                disabled={downgradeSubmitting || selectedSiteIds.length === 0}
                onClick={handleConfirmDowngradeSelection}
                className="flex-1 py-2.5 px-4 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold rounded-xl transition flex items-center justify-center gap-2 shadow-sm"
              >
                {downgradeSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Menyimpan...
                  </>
                ) : (
                  "Konfirmasi Perubahan Status"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
