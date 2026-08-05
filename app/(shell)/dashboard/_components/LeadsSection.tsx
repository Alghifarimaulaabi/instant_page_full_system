"use client";

import React from "react";
import { Search, RefreshCw, MessageSquare, Trash2 } from "lucide-react";
import Badge, { BadgeVariant } from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import { Lead } from "../_types";

interface LeadsSectionProps {
  leads: Lead[];
  leadSearch: string;
  leadStatusFilter: string;
  onSearchChange: (val: string) => void;
  onStatusFilterChange: (val: string) => void;
  onRefresh: () => void;
  onDeleteLead: (id: string) => void;
  onUpdateLeadStatus: (id: string, status: string) => void;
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
  return (
    <section className="space-y-6 animate-in fade-in duration-200">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <h1 className="text-2xl font-black text-[var(--ink)]">Data Leads & WhatsApp</h1>
          <p className="text-xs text-[var(--muted)] mt-0.5">
            Daftar pesan & kontak pelanggan yang dikirim via formulir landing page Anda.
          </p>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="p-3 border border-[var(--line)] rounded-2xl bg-[var(--surface)] flex flex-col md:flex-row items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto w-full md:w-auto">
          {[
            { id: "all", label: "Semua Status" },
            { id: "new", label: "Baru" },
            { id: "contacted", label: "Sudah Dihubungi" },
            { id: "closed", label: "Selesai" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => onStatusFilterChange(tab.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer whitespace-nowrap ${
                leadStatusFilter === tab.id
                  ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                  : "text-[var(--muted)] hover:text-[var(--ink)] hover:bg-[var(--surface-soft)]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative flex-1 md:w-60">
            <Search className="w-3.5 h-3.5 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Cari nama / WA..."
              value={leadSearch}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 text-xs border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl outline-hidden"
            />
          </div>
          <button
            onClick={onRefresh}
            className="p-2 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--line)]"
            title="Refresh"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Leads Table */}
      {leads.length === 0 ? (
        <EmptyState
          title="Belum ada data prospek"
          description="Prospek yang mengisi formulir kontak di landing page akan otomatis tercatat di sini."
        />
      ) : (
        <div className="border border-[var(--line)] rounded-2xl bg-[var(--surface)] overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-[var(--ink)]">
              <thead className="bg-[var(--surface-soft)] border-b border-[var(--line)] text-[10px] uppercase tracking-wider text-[var(--muted)] font-extrabold">
                <tr>
                  <th className="p-3.5">Nama Kontak</th>
                  <th className="p-3.5">Nomor WhatsApp</th>
                  <th className="p-3.5">Pesan</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">Tanggal</th>
                  <th className="p-3.5 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--line)]">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-[var(--surface-soft)]/50 transition">
                    <td className="p-3.5 font-bold">{lead.name || "Anonim"}</td>
                    <td className="p-3.5 font-mono text-emerald-600 dark:text-emerald-400 font-semibold">
                      {lead.phone || "-"}
                    </td>
                    <td className="p-3.5 max-w-xs truncate text-[var(--muted)]">
                      {lead.message || "-"}
                    </td>
                    <td className="p-3.5">
                      <Badge variant={lead.status as BadgeVariant}>{lead.status.toUpperCase()}</Badge>
                    </td>
                    <td className="p-3.5 text-[var(--muted)] text-[11px]">
                      {new Date(lead.createdAt).toLocaleDateString("id-ID")}
                    </td>
                    <td className="p-3.5 text-right space-x-2">
                      {lead.phone && (
                        <a
                          href={`https://wa.me/${lead.phone.replace(/\D/g, "").replace(/^0/, "62")}`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-2.5 py-1 bg-emerald-600 text-white font-bold rounded-lg hover:bg-emerald-700 text-[11px] inline-flex items-center gap-1"
                        >
                          <MessageSquare className="w-3 h-3" /> WA
                        </a>
                      )}
                      <button
                        onClick={() => onDeleteLead(lead.id)}
                        className="p-1 rounded-lg text-rose-600 hover:bg-rose-500/10 transition"
                        title="Hapus"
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
    </section>
  );
}
