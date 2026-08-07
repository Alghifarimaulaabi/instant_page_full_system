"use client";

import { Lead } from "../_types";

interface UseLeadActionsProps {
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  showToast: (msg: string) => void;
}

export function useLeadActions({ setLeads, showToast }: UseLeadActionsProps) {
  const updateLeadStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setLeads((prev) =>
          prev.map((l) => (l.id === id ? { ...l, status: newStatus } : l))
        );
        showToast("Status prospek berhasil diperbarui!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  const deleteLead = async (id: string) => {
    if (!confirm("Yakin ingin menghapus prospek ini secara permanen?")) return;
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== id));
        showToast("Prospek berhasil dihapus");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return { updateLeadStatus, deleteLead };
}
