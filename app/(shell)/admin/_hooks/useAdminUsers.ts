"use client";

import { useState } from "react";
import useSWR from "swr";
import { useTranslations } from "next-intl";
import { AdminUser } from "../_types";

export function useAdminUsers() {
  const t = useTranslations("Admin");
  // Filters
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  // User Detail & Edit Modal State
  const [selectedUserDetail, setSelectedUserDetail] = useState<string | null>(null);
  const [userToEdit, setUserToEdit] = useState<AdminUser | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  // Construct SWR Key dynamically
  const queryParams = new URLSearchParams();
  if (search) queryParams.set("search", search);
  if (roleFilter !== "all") queryParams.set("role", roleFilter);
  const swrKey = `/api/admin/users?${queryParams.toString()}`;

  const { data: usersData, error, isLoading, mutate } = useSWR<AdminUser[]>(
    swrKey,
    {
      revalidateOnFocus: false,
      dedupingInterval: 5000,
    }
  );

  const users = usersData || [];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate();
  };

  const handleToggleRole = async (userId: string, currentRole: string) => {
    const nextRole = currentRole === "superadmin" ? "user" : "superadmin";
    if (!confirm(`${t("confirm")}: ${nextRole.toUpperCase()}?`)) return;

    setActionLoading(true);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: nextRole }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        mutate();
      } else {
        alert(data.error?.message || t("actionFailed"));
      }
    } catch (err) {
      console.error(err);
      alert(t("networkError"));
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string, email: string) => {
    if (
      !confirm(
        `${t("deleteWarning")} "${email}"?`
      )
    )
      return;

    setActionLoading(true);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        mutate();
      } else {
        alert(data.error?.message || t("deleteFailed"));
      }
    } catch (err) {
      console.error(err);
      alert(t("networkError"));
    } finally {
      setActionLoading(false);
    }
  };

  return {
    users,
    loading: isLoading,
    error: error ? error.message || "Gagal memuat daftar pengguna" : null,
    search, setSearch,
    roleFilter, setRoleFilter,
    selectedUserDetail, setSelectedUserDetail,
    userToEdit, setUserToEdit,
    actionLoading,
    fetchUsers: () => mutate(),
    handleSearchSubmit,
    handleToggleRole,
    handleDeleteUser,
  };
}
