"use client";

import React, { useState } from "react";
import { Search, RefreshCw, MessageSquare, Trash2, Download, AlertTriangle } from "lucide-react";
import { useTranslations, useLocale } from "next-intl";
import EmptyState from "@/components/ui/EmptyState";
import Modal from "@/components/ui/Modal";
import { Lead, ActivePlan } from "../_types";

interface LeadsSectionProps {
  leads: Lead[];
  leadSearch: string;
  leadStatusFilter: string;
  onSearchChange: (val: string) => void;
  onStatusFilterChange: (val: string) => void;
  onRefresh: () => void;
  onDeleteLead: (id: string) => void;
  onUpdateLeadStatus: (id: string, status: string) => void;
  activePlan?: ActivePlan;
}

export default function LeadsSection({
  leads,
  leadSearch,
  leadStatusFilter,
  onSearchChange,
  onStatusFilterChange,
  onRefresh,
  onDeleteLead,
  onUpdateLeadStatus,
}: LeadsSectionProps) {
  const t = useTranslations("Dashboard.leads");
  const locale = useLocale();
  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null);

  const exportCSV = () => {
    const headers = ["ID", t("colName"), t("colPhone"), t("colMessage"), t("colStatus"), t("colDate")];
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
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", `leads_all_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight">{t("title")}</h1>
          <p className="text-xs text-[var(--muted)] mt-0.5">
            {t("subtitle")}
          </p>
        </div>
        <button
          onClick={exportCSV}
          disabled={leads.length === 0}
          className="inline-flex items-center justify-center rounded-xl text-xs font-bold border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] px-4 py-2 hover:bg-[var(--line)] transition disabled:opacity-50 cursor-pointer shadow-2xs"
        >
          <Download className="w-3.5 h-3.5 mr-1.5" />
          {t("exportCsv")}
        </button>
      </div>

      {/* Filter Bar */}
      <div className="p-3 border border-[var(--line)] rounded-2xl bg-[var(--surface)] flex flex-col md:flex-row items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto pb-1 md:pb-0">
          {[
            { id: "all", label: t("filterAll") },
            { id: "new", label: t("filterNew") },
            { id: "contacted", label: t("filterContacted") },
            { id: "closed", label: t("filterClosed") },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onStatusFilterChange(tab.id)}
              className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer whitespace-nowrap ${
                leadStatusFilter === tab.id
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t("searchPlaceholder")}
              value={leadSearch}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl outline-hidden focus:border-emerald-500 transition"
            />
          </div>
          <button
            onClick={onRefresh}
            className="p-2 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--line)] transition cursor-pointer"
            title="Refresh data"
            aria-label="Refresh data prospek"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Leads Table */}
      {leads.length === 0 ? (
        <EmptyState
          title={t("emptyTitle")}
          description={t("emptyDesc")}
        />
      ) : (
        <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-2xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[var(--ink)]">
              <thead className="bg-[var(--surface-soft)] border-b border-[var(--line)] text-[10px] uppercase tracking-wider text-[var(--muted)] font-extrabold">
                <tr>
                  <th className="p-3.5">{t("colName")}</th>
                  <th className="p-3.5">{t("colPhone")}</th>
                  <th className="p-3.5">{t("colMessage")}</th>
                  <th className="p-3.5">{t("colStatus")}</th>
                  <th className="p-3.5">{t("colDate")}</th>
                  <th className="p-3.5 text-right">{t("colActions")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[var(--surface-soft)]/40 transition">
                    <td className="p-3.5 font-bold">{lead.name || t("anonymous")}</td>
                    <td className="p-3.5 font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                      {lead.phone || "-"}
                    </td>
                    <td className="p-3.5 max-w-xs truncate text-[var(--muted)]" title={lead.message || ""}>
                      {lead.message || "-"}
                    </td>
                    <td className="p-3.5">
                      <select
                        value={lead.status}
                        onChange={(e) => onUpdateLeadStatus(lead.id, e.target.value)}
                        className="text-xs font-bold px-2.5 py-1 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] cursor-pointer outline-hidden focus:border-emerald-500 transition"
                      >
                        <option value="new">{t("statusNew")}</option>
                        <option value="contacted">{t("statusContacted")}</option>
                        <option value="closed">{t("statusClosed")}</option>
                      </select>
                    </td>
                    <td className="p-3.5 text-[var(--muted)] text-[11px]">
                      {new Date(lead.createdAt).toLocaleDateString(locale === "id" ? "id-ID" : "en-US")}
                    </td>
                    <td className="p-3.5 text-right space-x-2">
                      {lead.phone && (
                        <a
                          href={`https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^0/, "62")}`}
                          target="_blank"
                          rel="noreferrer"
                          onClick={() => {
                            if (lead.status === "new") {
                              onUpdateLeadStatus(lead.id, "contacted");
                            }
                          }}
                          className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 text-[11px] inline-flex items-center gap-1 transition"
                        >
                          <MessageSquare className="w-3 h-3" /> {t("whatsapp")}
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setLeadToDelete(lead)}
                        className="p-1 rounded-lg text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition cursor-pointer"
                        title="Hapus prospek"
                        aria-label={`Hapus prospek dari ${lead.name || "Anonim"}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Delete Lead Confirmation Modal */}
      {leadToDelete && (
        <Modal
          isOpen={!!leadToDelete}
          onClose={() => setLeadToDelete(null)}
          title="Hapus Prospek / Lead?"
          description={`Apakah Anda yakin ingin menghapus data prospek dari "${leadToDelete.name || leadToDelete.phone || "Anonim"}"?`}
        >
          <div className="space-y-4 text-xs">
            <div className="p-3.5 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/50 rounded-xl text-rose-800 dark:text-rose-300 font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-700 dark:text-rose-400 shrink-0" />
              <span>Data kontak dan pesan prospek ini akan dihapus secara permanen dari database.</span>
            </div>
            <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-[var(--line)] w-full">
              <button
                type="button"
                onClick={() => setLeadToDelete(null)}
                className="px-4 py-2 border border-slate-300 dark:border-[var(--line)] text-slate-800 dark:text-[var(--ink)] bg-slate-100 hover:bg-slate-200 dark:bg-[var(--surface)] dark:hover:bg-[var(--surface-soft)] rounded-xl font-bold transition cursor-pointer"
              >
                {t("cancel", { fallback: "Batal" })}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (leadToDelete) {
                    onDeleteLead(leadToDelete.id);
                    setLeadToDelete(null);
                  }
                }}
                className="px-5 py-2 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Permanen</span>
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  );
}
