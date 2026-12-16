"use client";

import { useState, useEffect, useCallback } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Download, Trash2, Phone, RefreshCw, AlertTriangle } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import DashboardShell from "@/components/Layouts/DashboardShell";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";
import Toast from "@/components/ui/Toast";
import Modal from "@/components/ui/Modal";

type Lead = {
  id: string;
  name: string | null;
  phone: string | null;
  message: string | null;
  status: "new" | "contacted" | "closed";
  createdAt: string;
};

export default function LeadsPage() {
  const params = useParams();
  const router = useRouter();
  const siteId = params.id as string;
  const t = useTranslations("Dashboard.leads");
  const locale = useLocale();

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [leadExportAllowed, setLeadExportAllowed] = useState<boolean>(true);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const fetchLeads = useCallback(
    async (signal?: AbortSignal) => {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(`/api/sites/${siteId}/leads`, { signal });
        const json = await res.json();
        if (signal?.aborted) return;
        if (json.success) {
          setLeads(json.data);
        } else {
          setError(json.error?.message || t("loadError"));
        }
      } catch (err) {
        if (signal?.aborted || (err instanceof Error && err.name === "AbortError")) {
          return;
        }
        setError(t("networkError"));
      } finally {
        if (!signal?.aborted) {
          setLoading(false);
        }
      }
    },
    [siteId, t]
  );

  useEffect(() => {
    const controller = new AbortController();
    queueMicrotask(() => {
      if (!controller.signal.aborted) {
        void fetchLeads(controller.signal);
      }
    });

    fetch("/api/billing/subscription", { signal: controller.signal })
      .then((res) => res.json().then((json) => ({ ok: res.ok, json })))
      .then(({ ok, json }) => {
        if (!controller.signal.aborted && ok && json.data?.plan) {
          setLeadExportAllowed(!!json.data.plan.leadExportAllowed);
        }
      })
      .catch(() => {
        // fallback keep state
      });

    return () => {
      controller.abort();
    };
  }, [fetchLeads]);

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setLeads(leads.map((l) => (l.id === id ? { ...l, status: status as Lead["status"] } : l)));
        showToast(t("statusUpdatedToast"));
      } else {
        showToast(t("statusUpdateFailedToast"));
      }
    } catch (err) {
      console.error("Gagal update status", err);
      showToast(t("statusUpdateNetworkToast"));
    }
  };

  const deleteLead = async (id: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads(leads.filter((l) => l.id !== id));
        showToast(t("leadDeletedToast"));
      } else {
        showToast(t("leadDeleteFailedToast"));
      }
    } catch (err) {
      console.error("Gagal hapus lead", err);
      showToast(t("leadDeleteNetworkToast"));
    }
  };

  const exportCSV = () => {
    const headers = [
      t("csvHeaderId"),
      t("csvHeaderName"),
      t("csvHeaderPhone"),
      t("csvHeaderMessage"),
      t("csvHeaderStatus"),
      t("csvHeaderDate"),
    ];
    const rows = leads.map((l) => [
      l.id,
      `"${l.name || ""}"`,
      `"${l.phone || ""}"`,
      `"${(l.message || "").replace(/"/g, '""')}"`,
      l.status,
      new Date(l.createdAt).toLocaleString(locale === "id" ? "id-ID" : "en-US"),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `leads_site_${siteId}_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(t("csvExportedToast"));
  };

  return (
    <DashboardShell activeView="pages">
      <Toast message={toastMessage} onClose={() => setToastMessage(null)} />

      <div className="space-y-6">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[var(--line)]">
          <div className="flex items-center gap-3">
            <button
              onClick={() => router.push("/dashboard")}
              className="p-2 border border-[var(--line)] rounded-xl hover:bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer"
              title={t("backToDashboard")}
              aria-label={t("backToDashboard")}
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-xl font-bold text-[var(--ink)]">{t("siteLeadsTitle")}</h1>
              <p className="text-xs text-[var(--muted)]">{t("siteLeadsSubtitle")}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => void fetchLeads()}
              className="p-2 border border-[var(--line)] rounded-xl hover:bg-[var(--surface-soft)] text-[var(--muted)] hover:text-[var(--ink)] transition cursor-pointer"
              title={t("refreshTitle")}
              aria-label={t("refreshAria")}
            >
              <RefreshCw className="w-4 h-4" />
            </button>

            {leadExportAllowed ? (
              <button
                onClick={exportCSV}
                disabled={leads.length === 0}
                className="inline-flex items-center justify-center rounded-xl text-xs font-bold border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] px-4 py-2 hover:bg-[var(--line)] transition disabled:opacity-50 cursor-pointer shadow-xs"
              >
                <Download className="w-4 h-4 mr-1.5" />
                {t("exportCsv")}
              </button>
            ) : (
              <button
                onClick={() => router.push("/dashboard/billing")}
                className="inline-flex items-center justify-center rounded-xl text-xs font-bold border border-purple-500/30 bg-purple-500/10 text-purple-700 dark:text-purple-300 px-4 py-2 hover:bg-purple-500/20 transition cursor-pointer"
                title={t("exportCsvUpgradeTitle")}
              >
                <Download className="w-4 h-4 mr-1.5 text-purple-500" />
                {t("exportCsvUpgrade")}
              </button>
            )}
          </div>
        </div>

        {/* Content Area */}
        {loading ? (
          <LoadingState label={t("loadingLeads")} />
        ) : error ? (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl text-rose-600 text-xs font-medium">
            {error}
          </div>
        ) : leads.length === 0 ? (
          <EmptyState
            title={t("siteEmptyTitle")}
            description={t("siteEmptyDesc")}
          />
        ) : (
          <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[var(--ink)]">
                <thead className="bg-[var(--surface-soft)] border-b border-[var(--line)] text-[10px] uppercase tracking-wider text-[var(--muted)] font-extrabold">
                  <tr>
                    <th className="px-5 py-3.5">{t("colStatus")}</th>
                    <th className="px-5 py-3.5">{t("colName")}</th>
                    <th className="px-5 py-3.5">{t("colWhatsapp")}</th>
                    <th className="px-5 py-3.5">{t("colMessage")}</th>
                    <th className="px-5 py-3.5">{t("colSubmittedAt")}</th>
                    <th className="px-5 py-3.5 text-right">{t("colActions")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-[var(--surface-soft)]/40 transition">
                      <td className="px-5 py-3.5">
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead.id, e.target.value)}
                          className="text-xs font-bold px-2 py-1 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] cursor-pointer outline-hidden focus:border-emerald-500"
                        >
                          <option value="new">{t("statusNew")}</option>
                          <option value="contacted">{t("statusContacted")}</option>
                          <option value="closed">{t("statusClosed")}</option>
                        </select>
                      </td>
                      <td className="px-5 py-3.5 font-bold">{lead.name || t("anonymous")}</td>
                      <td className="px-5 py-3.5">
                        {lead.phone ? (
                          <a
                            href={`https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^0/, "62")}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => {
                              if (lead.status === "new") {
                                updateStatus(lead.id, "contacted");
                              }
                            }}
                            className="inline-flex items-center text-emerald-600 hover:text-emerald-700 font-semibold font-mono"
                          >
                            <Phone className="w-3 h-3 mr-1" />
                            {lead.phone}
                          </a>
                        ) : (
                          <span className="text-[var(--muted)] font-mono">-</span>
                        )}
                      </td>
                      <td className="px-5 py-3.5 max-w-xs truncate text-[var(--muted)]" title={lead.message || ""}>
                        {lead.message || "-"}
                      </td>
                      <td className="px-5 py-3.5 text-[var(--muted)] text-[11px] whitespace-nowrap">
                        {new Date(lead.createdAt).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          type="button"
                          onClick={() => setLeadToDelete(lead)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-500/10 transition cursor-pointer"
                          title={t("deleteTitle")}
                          aria-label={t("deleteAria", { name: lead.name || t("anonymous") })}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Delete Lead Confirmation Modal */}
      {leadToDelete && (
        <Modal
          isOpen={!!leadToDelete}
          onClose={() => setLeadToDelete(null)}
          title={t("deleteModalTitle")}
          description={t("deleteModalDesc", {
            name: leadToDelete.name || leadToDelete.phone || t("anonymous"),
          })}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{t("deleteModalWarning")}</span>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
              <button
                type="button"
                onClick={() => setLeadToDelete(null)}
                className="px-4 py-2 border border-[var(--line)] text-[var(--muted)] hover:text-[var(--ink)] bg-[var(--surface)] hover:bg-[var(--surface-soft)] rounded-xl font-semibold transition cursor-pointer"
              >
                {t("cancel")}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (leadToDelete) {
                    deleteLead(leadToDelete.id);
                    setLeadToDelete(null);
                  }
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>{t("deleteConfirmBtn")}</span>
              </button>
            </div>
          </div>
        </Modal>
      )}
    </DashboardShell>
  );
}
