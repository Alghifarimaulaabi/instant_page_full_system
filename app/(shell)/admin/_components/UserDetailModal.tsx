"use client";

import React, { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import useSWR from "swr";
import {
  X,
  Shield,
  CreditCard,
  Globe,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Clock,
  Ban,
  RefreshCw,
  Loader2,
  Mail,
} from "lucide-react";
import LoadingState from "@/components/ui/LoadingState";

interface UserDetailData {
  user: {
    id: string;
    name: string | null;
    email: string;
    phone: string | null;
    role: string;
    emailVerified: string | null;
    leadNotifEnabled: boolean;
    createdAt: string;
    sitesCount: number;
  };
  subscriptions: Array<{
    id: string;
    plan: string;
    status: string;
    currentPeriodEnd: string | null;
    createdAt: string;
  }>;
  invoices: Array<{
    id: string;
    midtransOrderId: string;
    amount: number;
    status: string;
    paidAt: string | null;
    createdAt: string;
    subscription: {
      plan: string;
      status: string;
    };
  }>;
}

interface UserDetailModalProps {
  userId: string | null;
  onClose: () => void;
  onRefreshParent: () => void;
}

export default function UserDetailModal({
  userId,
  onClose,
  onRefreshParent,
}: UserDetailModalProps) {
    const t = useTranslations("Admin");
    const locale = useLocale();
  const {
    data,
    error,
    isLoading,
    mutate,
  } = useSWR<UserDetailData>(
    userId ? `/api/admin/users/${userId}/details` : null,
    { revalidateOnFocus: false }
  );

  // Form states for updating subscription (user overrides over fetched defaults)
  const [planOverride, setPlanOverride] = useState<{ userId: string | null; value: string } | null>(null);
  const [subStatusOverride, setSubStatusOverride] = useState<{ userId: string | null; value: string } | null>(null);
  const [subActionLoading, setSubActionLoading] = useState(false);

  // Invoice action state
  const [invoiceActionLoading, setInvoiceActionLoading] = useState<string | null>(null);

  // Confirmation dialog state
  const [confirmDialog, setConfirmDialog] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    type: "subscription" | "invoice_status" | "cancel_order";
    targetId?: string;
    payload?: Record<string, unknown>;
  }>({
    isOpen: false,
    title: "",
    message: "",
    type: "subscription",
  });

  if (!userId) return null;

  const user = data?.user;
  const currentSub = data?.subscriptions[0];
  const invoices = data?.invoices || [];

  const derivedPlan = (() => {
    if (!currentSub) return "Pro";
    const rawPlan = currentSub.plan ? currentSub.plan.toLowerCase() : "starter";
    if (rawPlan === "growth") return "Growth";
    if (rawPlan === "pro" || rawPlan === "business" || rawPlan === "enterprise") return "Pro";
    return "Starter";
  })();

  const selectedPlan = planOverride?.userId === userId ? planOverride.value : derivedPlan;
  const selectedSubStatus =
    subStatusOverride?.userId === userId ? subStatusOverride.value : currentSub?.status || "active";

  const setSelectedPlan = (value: string) => setPlanOverride({ userId, value });
  const setSelectedSubStatus = (value: string) => setSubStatusOverride({ userId, value });

  // Handle trigger subscription update confirmation
  const triggerUpdateSubscription = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmDialog({
      isOpen: true,
      title: t("confirmSubscriptionTitle"),
      message: t("confirmSubscriptionMessage", { user: user?.name || user?.email || "", plan: selectedPlan, status: selectedSubStatus.toUpperCase() }),
      type: "subscription",
      payload: { plan: selectedPlan, status: selectedSubStatus },
    });
  };

  // Handle trigger invoice status update confirmation
  const triggerUpdateInvoiceStatus = (invoiceId: string, newStatus: string) => {
    setConfirmDialog({
      isOpen: true,
      title: t("confirmInvoiceTitle"),
      message: t("confirmInvoiceMessage", { status: newStatus.toUpperCase() }),
      type: "invoice_status",
      targetId: invoiceId,
      payload: { status: newStatus },
    });
  };

  // Handle trigger cancel order / package confirmation
  const triggerCancelOrder = (invoiceId: string) => {
    setConfirmDialog({
      isOpen: true,
      title: t("confirmCancelTitle"),
      message: t("confirmCancelMessage"),
      type: "cancel_order",
      targetId: invoiceId,
      payload: { status: "cancelled" },
    });
  };

  // Execute confirmed action
  const executeConfirmedAction = async () => {
    if (!confirmDialog.type) return;

    if (confirmDialog.type === "subscription") {
      setSubActionLoading(true);
      try {
        const res = await fetch(`/api/admin/users/${userId}/subscription`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(confirmDialog.payload),
        });
        const resData = await res.json();
        if (res.ok && resData.success) {
          mutate();
          onRefreshParent();
        } else {
          alert(resData.error?.message || "Gagal memperbarui paket");
                  alert(resData.error?.message || t("updatePlanFailed"));
        }
      } catch (err) {
        console.error(err);
        alert("Terjadi kesalahan koneksi");
        alert(t("networkError"));
      } finally {
        setSubActionLoading(false);
      }
    } else if (confirmDialog.type === "invoice_status" || confirmDialog.type === "cancel_order") {
      const invoiceId = confirmDialog.targetId;
      if (!invoiceId) return;
      setInvoiceActionLoading(invoiceId);
      try {
        const res = await fetch(`/api/admin/invoices/${invoiceId}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(confirmDialog.payload),
        });
        const resData = await res.json();
        if (res.ok && resData.success) {
          mutate();
          onRefreshParent();
        } else {
          alert(resData.error?.message || t("updateInvoiceFailed"));
          alert(t("networkError"));
        }
      } catch (err) {
        console.error(err);
        alert("Terjadi kesalahan koneksi");
      } finally {
        setInvoiceActionLoading(null);
      }
    }

    setConfirmDialog((prev) => ({ ...prev, isOpen: false }));
  };

  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "paid":
      case "active":
        return (
          <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30 rounded-lg inline-flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-emerald-600" />
            {status}
          </span>
        );
      case "pending":
        return (
          <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 rounded-lg inline-flex items-center gap-1">
            <Clock className="w-3 h-3 text-amber-600" />
            {status}
          </span>
        );
      case "failed":
      case "expired":
        return (
          <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-rose-500/15 text-rose-800 dark:text-rose-300 border border-rose-500/30 rounded-lg inline-flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-rose-600" />
            {status}
          </span>
        );
      case "cancelled":
        return (
          <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-slate-500/15 text-slate-800 dark:text-slate-300 border border-slate-500/30 rounded-lg inline-flex items-center gap-1">
            <XCircle className="w-3 h-3 text-slate-600" />
            {status}
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-slate-500/10 text-slate-700 dark:text-slate-300 border border-slate-500/20 rounded-lg">
            {status}
          </span>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-[var(--surface)] border border-[var(--line)] w-full max-w-4xl rounded-3xl shadow-2xl overflow-hidden my-8 relative flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="p-6 border-b border-[var(--line)] bg-[var(--surface-soft)] flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-600 font-black flex items-center justify-center text-sm border border-emerald-500/30">
              {user?.name?.[0]?.toUpperCase() || user?.email[0].toUpperCase() || "U"}
            </div>
            <div>
              <h2 className="text-lg font-black text-[var(--ink)] tracking-tight flex items-center gap-2">
                <span>{user?.name || "Tanpa Nama"}</span>
                {user?.role === "superadmin" ? (
                  <span className="px-2 py-0.5 text-[9px] font-black bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30 rounded-md">SUPERADMIN</span>
                ) : (
                  <span className="px-2 py-0.5 text-[9px] font-black bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/20 rounded-md">CLIENT</span>
                )}
              </h2>
              <p className="text-xs font-mono text-[var(--muted)]">{user?.email}</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--line)] rounded-xl transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {isLoading ? (
            <LoadingState label={t("userDetailLoading")} minHeight="min-h-[250px]" />
          ) : error ? (
            <div className="p-4 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl border border-rose-500/20 text-xs font-bold">
              {error.message || "Gagal memuat detail pengguna"}
            </div>
          ) : (
            <>
              {/* User Overview Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="p-4 bg-[var(--surface-soft)] border border-[var(--line)] rounded-2xl flex items-center gap-3">
                  <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase font-bold text-[var(--muted)]">{t("emailStatus")}</p>
                    <p className="text-xs font-mono font-bold text-[var(--ink)] truncate">{user?.email}</p>
                    <p className="text-[10px] text-emerald-600 dark:text-emerald-400 font-semibold mt-0.5">
                      {user?.emailVerified ? `✓ ${t("verified")}` : t("notVerified")}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[var(--surface-soft)] border border-[var(--line)] rounded-2xl flex items-center gap-3">
                  <Globe className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[var(--muted)]">{t("landingPage")}</p>
                    <p className="text-xs font-black text-[var(--ink)]">{user?.sitesCount} {t("sitesCreated")}</p>
                    <p className="text-[10px] text-[var(--muted)] mt-0.5">
                      {t("registered")} {new Date(user?.createdAt || "").toLocaleDateString(locale === "id" ? "id-ID" : "en-US", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>
                </div>

                <div className="p-4 bg-[var(--surface-soft)] border border-[var(--line)] rounded-2xl flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-emerald-500 shrink-0" />
                  <div>
                    <p className="text-[10px] uppercase font-bold text-[var(--muted)]">Status Paket Aktif</p>
                    <p className="text-[10px] uppercase font-bold text-[var(--muted)]">{t("activePlanStatus")}</p>
                    <p className="text-xs font-black text-[var(--ink)]">{t("planPrefix")} {currentSub?.plan || "Starter"}</p>
                    <div className="mt-1">{getStatusBadge(currentSub?.status || "active")}</div>
                  </div>
                </div>
              </div>

              {/* Form Ubah Status Paket / Langganan */}
              <div className="p-5 border border-[var(--line)] bg-[var(--surface-soft)] rounded-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-[var(--line)] pb-3">
                  <h3 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                    <Shield className="w-4 h-4 text-emerald-500" />
                    Ubah Status Pembayaran & Paket User
                                      {t("changePlan")}
                  </h3>
                  <span className="text-[11px] text-[var(--muted)] font-medium">Hanya Superadmin</span>
                                  <span className="text-[11px] text-[var(--muted)] font-medium">{t("superadminOnly")}</span>
                </div>

                <form onSubmit={triggerUpdateSubscription} className="flex flex-col sm:flex-row gap-3 items-end">
                  <div className="flex-1 w-full space-y-1">
                    <label className="text-[11px] font-extrabold text-[var(--ink)]">Pilih Paket:</label>
                                        <label className="text-[11px] font-extrabold text-[var(--ink)]">{t("choosePlan")}</label>
                    <select
                      value={selectedPlan}
                      onChange={(e) => setSelectedPlan(e.target.value)}
                      className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-xs rounded-xl font-bold outline-hidden focus:border-emerald-500 transition cursor-pointer"
                    >
                      <option value="Starter">Paket Starter (Gratis / 1 Landing Page)</option>
                      <option value="Growth">Paket Growth (Professional / 5 Landing Page)</option>
                      <option value="Pro">Paket Pro (Agensi / 20 Landing Page)</option>
                    </select>
                  </div>

                  <div className="flex-1 w-full space-y-1">
                    <label className="text-[11px] font-extrabold text-[var(--ink)]">Pilih Status Langganan:</label>
                                        <label className="text-[11px] font-extrabold text-[var(--ink)]">{t("chooseSubscription")}</label>
                    <select
                      value={selectedSubStatus}
                      onChange={(e) => setSelectedSubStatus(e.target.value)}
                      className="w-full px-3 py-2 border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] text-xs rounded-xl font-bold outline-hidden focus:border-emerald-500 transition cursor-pointer"
                    >
                      <option value="active">Active (Aktif)</option>
                      <option value="expired">Expired (Kadaluarsa)</option>
                      <option value="cancelled">Cancelled (Dibatalkan)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={subActionLoading}
                    className="w-full sm:w-auto px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl transition inline-flex items-center justify-center gap-1.5 cursor-pointer shrink-0 disabled:opacity-50"
                  >
                    {subActionLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                    <span>Simpan Perubahan Paket</span>
                                      <span>{t("savePlan")}</span>
                  </button>
                </form>
              </div>

              {/* Tabel Tagihan & Invoice */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black text-[var(--ink)] uppercase tracking-wider flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-emerald-500" />
                    Riwayat Tagihan & Invoice ({invoices.length})
                                      {t("invoiceHistory", { count: invoices.length })}
                  </h3>
                </div>

                {invoices.length === 0 ? (
                  <div className="p-6 bg-[var(--surface-soft)] border border-[var(--line)] rounded-2xl text-center">
                    <p className="text-xs text-[var(--muted)] font-bold">Belum ada riwayat transaksi atau invoice untuk pengguna ini.</p>
                                      <p className="text-xs text-[var(--muted)] font-bold">{t("noInvoices")}</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs">
                    <table className="w-full text-left border-collapse text-xs text-[var(--ink)]">
                      <thead className="bg-[var(--surface-soft)] border-b border-[var(--line)] text-[10px] uppercase tracking-wider text-[var(--muted)] font-extrabold">
                        <tr>
                          <th className="p-3.5">Order ID</th>
                          <th className="p-3.5">Paket</th>
                          <th className="p-3.5">Nominal</th>
                          <th className="p-3.5">{t("amount")}</th>
                          <th className="p-3.5">{t("paymentStatus")}</th>
                          <th className="p-3.5">{t("date")}</th>
                          <th className="p-3.5 text-right">Aksi Kelola</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--line)]">
                        {invoices.map((inv) => {
                          const isLoadingThisInv = invoiceActionLoading === inv.id;
                          return (
                            <tr key={inv.id} className="hover:bg-[var(--surface-soft)]/50 transition">
                              <td className="p-3.5 font-mono font-bold text-[var(--ink)]">
                                {inv.midtransOrderId}
                              </td>
                              <td className="p-3.5 font-bold">
                                Paket {inv.subscription?.plan || "Pro"}
                              </td>
                              <td className="p-3.5 font-mono font-extrabold text-emerald-600 dark:text-emerald-400">
                                Rp {inv.amount.toLocaleString(locale === "id" ? "id-ID" : "en-US")}
                              </td>
                              <td className="p-3.5">
                                {getStatusBadge(inv.status)}
                              </td>
                              <td className="p-3.5 text-[11px] text-[var(--muted)]">
                                {new Date(inv.createdAt).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </td>
                              <td className="p-3.5 text-right">
                                <div className="flex items-center justify-end gap-2">
                                  {/* Quick Status Select */}
                                  <select
                                    value={inv.status}
                                    disabled={isLoadingThisInv}
                                    onChange={(e) => triggerUpdateInvoiceStatus(inv.id, e.target.value)}
                                    className="px-2 py-1 text-[11px] font-bold border border-[var(--line)] bg-[var(--surface-soft)] rounded-lg text-[var(--ink)] cursor-pointer outline-hidden focus:border-emerald-500"
                                  >
                                    <option value="pending">Pending</option>
                                    <option value="paid">Paid (Lunas)</option>
                                    <option value="failed">Failed</option>
                                    <option value="cancelled">Cancelled</option>
                                  </select>

                                  {/* Batalkan Pembayaran / Paket Button */}
                                  {inv.status !== "cancelled" && (
                                    <button
                                      type="button"
                                      disabled={isLoadingThisInv}
                                      onClick={() => triggerCancelOrder(inv.id)}
                                      className="px-2.5 py-1 text-[11px] font-extrabold text-rose-600 dark:text-rose-400 border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 rounded-lg transition inline-flex items-center gap-1 cursor-pointer shrink-0"
                                      title="Batalkan Pemesanan / Pembayaran Ini"
                                    >
                                      <Ban className="w-3 h-3" />
                                      <span>Batalkan</span>
                                                                          <span>{t("cancelPayment")}</span>
                                    </button>
                                  )}
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Confirmation Dialog Overlay */}
      {confirmDialog.isOpen && (
        <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-[var(--surface)] border border-[var(--line)] w-full max-w-md rounded-2xl p-6 shadow-2xl space-y-4 text-left">
            <div className="flex items-center gap-3 text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-6 h-6 shrink-0" />
              <h3 className="text-base font-black text-[var(--ink)] tracking-tight">
                {confirmDialog.title}
              </h3>
            </div>

            <p className="text-xs text-[var(--muted)] leading-relaxed font-semibold">
              {confirmDialog.message}
            </p>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--line)]">
              <button
                type="button"
                onClick={() => setConfirmDialog((prev) => ({ ...prev, isOpen: false }))}
                className="px-4 py-2 text-xs font-bold border border-[var(--line)] rounded-xl text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)] transition cursor-pointer"
              >
                Batal
                              {t("cancel")}
              </button>
              <button
                type="button"
                onClick={executeConfirmedAction}
                className="px-4 py-2 text-xs font-bold rounded-xl text-white bg-emerald-600 hover:bg-emerald-700 transition cursor-pointer"
              >
                Ya, Konfirmasi
                              {t("yesConfirm")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
