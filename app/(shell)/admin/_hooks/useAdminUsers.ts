"use client";

import { useState, useEffect } from "react";
import { AdminUser } from "../_types";

export function useAdminUsers() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  // User Edit Modal State
  const [userToEdit, setUserToEdit] = useState<AdminUser | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const query = new URLSearchParams();
      if (search) query.set("search", search);
      if (roleFilter !== "all") query.set("role", roleFilter);

      const res = await fetch(`/api/admin/users?${query.toString()}`);
      const data = await res.json();
      if (res.ok && data.success) {
        setUsers(data.data || []);
      } else {
        setError(data.error?.message || "Gagal memuat daftar pengguna");
      }
    } catch (err) {
      console.error(err);
      setError("Terjadi kesalahan jaringan saat memuat daftar pengguna");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [roleFilter]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    fetchUsers();
  };

  const handleToggleRole = async (userId: string, currentRole: string) => {
    const nextRole = currentRole === "superadmin" ? "user" : "superadmin";
    if (!confirm(`Ubah peran pengguna ini menjadi ${nextRole.toUpperCase()}?`)) return;

    setActionLoading(true);
    try {
      const res = await fetch(`/api/admin/users/${userId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: nextRole }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        fetchUsers();
      } else {
        alert(data.error?.message || "Gagal mengubah peran pengguna");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan");
    } finally {
      setActionLoading(false);
    }
  };

  const handleDeleteUser = async (userId: string, email: string) => {
    if (
      !confirm(
        `PERINGATAN SANGAT PENTING: Hapus pengguna "${email}"? Seluruh situs dan data milik akun ini akan terhapus!`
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
        fetchUsers();
      } else {
        alert(data.error?.message || "Gagal menghapus pengguna");
      }
    } catch (err) {
      console.error(err);
      alert("Terjadi kesalahan jaringan");
    } finally {
      setActionLoading(false);
    }
  };

  return {
    users,
    loading,
    error,
    search, setSearch,
    roleFilter, setRoleFilter,
    userToEdit, setUserToEdit,
    actionLoading,
    fetchUsers,
    handleSearchSubmit,
    handleToggleRole,
    handleDeleteUser,
  };
}
