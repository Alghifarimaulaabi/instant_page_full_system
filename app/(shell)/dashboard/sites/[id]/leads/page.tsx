"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { ArrowLeft, Download, Trash2, Phone, RefreshCw } from "lucide-react";
import DashboardShell from "@/components/Layouts/DashboardShell";
import Badge, { BadgeVariant } from "@/components/ui/Badge";
import EmptyState from "@/components/ui/EmptyState";
import LoadingState from "@/components/ui/LoadingState";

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

  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [leadExportAllowed, setLeadExportAllowed] = useState<boolean>(true);

  useEffect(() => {
    fetchLeads();
    fetchSubscription();
  }, [siteId]);

  const fetchSubscription = async () => {
    try {
      const res = await fetch("/api/billing/subscription");
      const json = await res.json();
      if (res.ok && json.data?.plan) {
        setLeadExportAllowed(!!json.data.plan.leadExportAllowed);
      }
    } catch {
      // fallback keep state
    }
  };

  const fetchLeads = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/sites/${siteId}/leads`);
      const json = await res.json();
      if (json.success) {
        setLeads(json.data);
      } else {
        setError(json.error?.message || "Gagal memuat data leads");
      }
    } catch (err) {
      setError("Terjadi kesalahan jaringan");
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (id: string, status: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      if (res.ok) {
        setLeads(leads.map((l) => (l.id === id ? { ...l, status: status as any } : l)));
        alert("Status prospek berhasil diperbarui!");
      } else {
        alert("Gagal memperbarui status prospek.");
      }
    } catch (error) {
      console.error("Gagal update status", error);
      alert("Terjadi kesalahan koneksi saat memperbarui status.");
    }
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Hapus lead ini secara permanen?")) return;
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads(leads.filter((l) => l.id !== id));
        alert("Prospek berhasil dihapus!");
      } else {
        alert("Gagal menghapus prospek.");
      }
    } catch (error) {
      console.error("Gagal hapus lead", error);
      alert("Terjadi kesalahan koneksi saat menghapus.");
    }
  };

  const exportCSV = () => {
    if (!leadExportAllowed) {
      alert("Fitur Ekspor CSV hanya tersedia untuk paket Growth dan Pro. Silakan upgrade paket langganan Anda.");
      return;
    }
    const headers = ["ID", "Nama", "Telepon", "Pesan", "Status", "Tanggal"];
    const rows = leads.map((l) => [
      l.id,
      `"${l.name || ""}"`,
      `"${l.phone || ""}"`,
      `"${(l.message || "").replace(/"/g, '""')}"`,
      l.status,
      new Date(l.createdAt).toLocaleString("id-ID"),
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `leads_${siteId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <DashboardShell activeView="leads">
      <div className="space-y-6 animate-in fade-in duration-200">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
          <div>
            <button
              onClick={() => router.back()}
              className="inline-flex items-center text-xs font-bold text-[var(--muted)] hover:text-[var(--ink)] mb-2 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 mr-1" />
              Kembali ke Daftar Situs
            </button>
            <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight">Leads & WA Situs</h1>
            <p className="text-xs text-[var(--muted)] mt-0.5">
              Kelola data prospek & kontak pengunjung yang dikirim dari landing page ini.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={exportCSV}
              disabled={leads.length === 0}
              className="inline-flex items-center justify-center rounded-xl text-xs font-bold border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] px-4 py-2 hover:bg-[var(--line)] transition disabled:opacity-50 cursor-pointer shadow-xs"
            >
              <Download className="w-3.5 h-3.5 mr-1.5" />
              Export CSV
            </button>
            <button
              onClick={fetchLeads}
              className="p-2 border border-[var(--line)] rounded-xl bg-[var(--surface-soft)] text-[var(--ink)] hover:bg-[var(--line)] transition cursor-pointer"
              title="Refresh"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Content Area */}
        {loading ? (
          <LoadingState label="Memuat data prospek..." />
        ) : error ? (
          <div className="p-4 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl border border-rose-500/20 text-xs font-bold">
            {error}
          </div>
        ) : leads.length === 0 ? (
          <EmptyState
            title="Belum ada data leads"
            description="Belum ada pengunjung yang mengisi formulir kontak di landing page ini."
          />
        ) : (
          <div className="border border-[var(--line)] rounded-2xl overflow-hidden bg-[var(--surface)] shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-[var(--ink)]">
                <thead className="bg-[var(--surface-soft)] border-b border-[var(--line)] text-[10px] uppercase tracking-wider text-[var(--muted)] font-extrabold">
                  <tr>
                    <th className="px-5 py-3.5">Status</th>
                    <th className="px-5 py-3.5">Nama Kontak</th>
                    <th className="px-5 py-3.5">Pesan</th>
                    <th className="px-5 py-3.5">Tanggal</th>
                    <th className="px-5 py-3.5 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--line)]">
                  {leads.map((lead) => (
                    <tr key={lead.id} className="hover:bg-[var(--surface-soft)]/50 transition">
                      <td className="px-5 py-3.5">
                        <select
                          value={lead.status}
                          onChange={(e) => updateStatus(lead.id, e.target.value)}
                          className="text-xs font-bold px-2.5 py-1 rounded-xl border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] cursor-pointer outline-hidden"
                        >
                          <option value="new">Baru</option>
                          <option value="contacted">Sudah Dihubungi</option>
                          <option value="closed">Selesai</option>
                        </select>
                      </td>
                      <td className="px-5 py-3.5">
                        <div className="font-bold text-[var(--ink)]">{lead.name || "Anonim"}</div>
                        {lead.phone && (
                          <a
                            href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, "")}`}
                            target="_blank"
                            rel="noreferrer"
                            onClick={() => {
                              if (lead.status === "new") {
                                updateStatus(lead.id, "contacted");
                              }
                            }}
                            className="inline-flex items-center text-xs text-emerald-600 dark:text-emerald-400 font-semibold hover:underline mt-0.5"
                          >
                            <Phone className="w-3 h-3 mr-1" />
                            {lead.phone}
                          </a>
                        )}
                      </td>
                      <td className="px-5 py-3.5 max-w-xs truncate text-[var(--muted)]">
                        {lead.message || "-"}
                      </td>
                      <td className="px-5 py-3.5 text-[var(--muted)] text-[11px] whitespace-nowrap">
                        {new Date(lead.createdAt).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "short",
                          year: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </td>
                      <td className="px-5 py-3.5 text-right">
                        <button
                          onClick={() => deleteLead(lead.id)}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-500/10 transition cursor-pointer"
                          title="Hapus Lead"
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
    </DashboardShell>
  );
}
