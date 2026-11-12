"use client";

import { useTranslations } from "next-intl";
import { Lead } from "../_types";

interface UseLeadActionsProps {
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  showToast: (msg: string) => void;
}

export function useLeadActions({ setLeads, showToast }: UseLeadActionsProps) {
  const t = useTranslations("Dashboard.toasts");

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
        showToast(t("leadStatusUpdated"));
      } else {
        showToast(t("leadStatusUpdateFailed"));
      }
    } catch (err) {
      console.error(err);
      showToast(t("networkError"));
    }
  };

  const deleteLead = async (id: string) => {
    try {
      const res = await fetch(`/api/leads/${id}`, { method: "DELETE" });
      if (res.ok) {
        setLeads((prev) => prev.filter((l) => l.id !== id));
        showToast(t("leadDeleted"));
      } else {
        showToast(t("leadDeleteFailed"));
      }
    } catch (err) {
      console.error(err);
      showToast(t("networkError"));
    }
  };

  return { updateLeadStatus, deleteLead };
}
