"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, Download, Trash2, Mail, Phone } from "lucide-react";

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

  useEffect(() => {
    fetchLeads();
  }, [siteId]);

  const fetchLeads = async () => {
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
      }
    } catch (error) {
      console.error("Gagal update status", error);
    }
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Hapus lead ini?")) return;
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads(leads.filter((l) => l.id !== id));
      }
    } catch (error) {
      console.error("Gagal hapus lead", error);
    }
  };

  const exportCSV = () => {
    const headers = ["ID", "Nama", "Telepon", "Pesan", "Status", "Tanggal"];
    const rows = leads.map(l => [
      l.id,
      `"${l.name || ''}"`,
      `"${l.phone || ''}"`,
      `"${(l.message || '').replace(/"/g, '""')}"`,
      l.status,
      new Date(l.createdAt).toLocaleString()
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `leads_${siteId}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (loading) {
    return (
      <div className="p-6 md:p-10 max-w-6xl mx-auto flex items-center justify-center min-h-[50vh]">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="p-6 md:p-10 max-w-6xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <button 
            onClick={() => router.back()}
            className="flex items-center text-sm text-gray-500 hover:text-gray-900 mb-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Kembali
          </button>
          <h1 className="text-2xl font-bold tracking-tight">Leads / Form Pengunjung</h1>
          <p className="text-muted-foreground mt-1">Kelola data pengunjung yang mengisi form di situs Anda.</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={exportCSV}
            disabled={leads.length === 0}
            className="inline-flex items-center justify-center rounded-md text-sm font-medium border bg-white px-4 py-2 hover:bg-gray-50 disabled:opacity-50"
          >
            <Download className="w-4 h-4 mr-2" />
            Export CSV
          </button>
        </div>
      </div>

      {error ? (
        <div className="p-4 bg-red-50 text-red-600 rounded-lg border border-red-100">
          {error}
        </div>
      ) : leads.length === 0 ? (
        <div className="text-center py-16 px-4 border rounded-xl border-dashed bg-gray-50">
          <h3 className="text-lg font-medium text-gray-900 mb-2">Belum ada leads</h3>
          <p className="text-gray-500 mb-6 max-w-sm mx-auto">
            Belum ada pengunjung yang mengisi form. Anda bisa menambahkan komponen "Form Lead" ke halaman Anda.
          </p>
        </div>
      ) : (
        <div className="border rounded-xl overflow-hidden bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 border-b text-gray-600 uppercase text-xs font-semibold">
                <tr>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Kontak</th>
                  <th className="px-6 py-4">Pesan</th>
                  <th className="px-6 py-4">Tanggal</th>
                  <th className="px-6 py-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {leads.map((lead) => (
                  <tr key={lead.id} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-6 py-4">
                      <select
                        value={lead.status}
                        onChange={(e) => updateStatus(lead.id, e.target.value)}
                        className={`text-xs font-medium px-2.5 py-1.5 rounded-full border-0 cursor-pointer focus:ring-2
                          ${lead.status === 'new' ? 'bg-blue-100 text-blue-700' : ''}
                          ${lead.status === 'contacted' ? 'bg-amber-100 text-amber-700' : ''}
                          ${lead.status === 'closed' ? 'bg-green-100 text-green-700' : ''}
                        `}
                      >
                        <option value="new">Baru</option>
                        <option value="contacted">Dihubungi</option>
                        <option value="closed">Selesai</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-gray-900">{lead.name || "-"}</div>
                      <div className="flex flex-col gap-1 mt-1">
                        {lead.phone && (
                          <a href={`https://wa.me/${lead.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="flex items-center text-xs text-primary hover:underline">
                            <Phone className="w-3 h-3 mr-1" />
                            {lead.phone}
                          </a>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 min-w-[200px]">
                      <p className="text-gray-600 line-clamp-3">{lead.message || "-"}</p>
                    </td>
                    <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                      {new Date(lead.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric', month: 'short', year: 'numeric',
                        hour: '2-digit', minute: '2-digit'
                      })}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button
                        onClick={() => deleteLead(lead.id)}
                        className="text-gray-400 hover:text-red-600 transition-colors p-2 rounded-md hover:bg-red-50"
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
  );
}
