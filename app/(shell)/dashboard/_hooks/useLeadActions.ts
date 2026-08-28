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
      } else {
        showToast("Gagal memperbarui status prospek");
      }
    } catch (err) {
      console.error(err);
      showToast("Terjadi kesalahan jaringan");
    }
  };

  const deleteLead = async (id: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== id));
        showToast("Prospek berhasil dihapus");
      } else {
        showToast("Gagal menghapus prospek");
      }
    } catch (err) {
      console.error(err);
      showToast("Terjadi kesalahan jaringan");
    }
  };

  return { updateLeadStatus, deleteLead };
}
