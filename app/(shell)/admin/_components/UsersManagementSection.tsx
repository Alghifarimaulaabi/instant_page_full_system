"use client";

import React from "react";
import { useTranslations, useLocale } from "next-intl";
import {
  Users,
  Search,
  Filter,
  Shield,
  User,
  Trash2,
  Globe,
  Loader2,
  RefreshCw,
  Eye,
} from "lucide-react";
import Badge from "@/components/ui/Badge";
import LoadingState from "@/components/ui/LoadingState";
import { useAdminUsers } from "../_hooks/useAdminUsers";
import UserDetailModal from "./UserDetailModal";

export default function UsersManagementSection() {
  const t = useTranslations("Admin");
  const locale = useLocale();
  const {
    users,
    loading,
    error,
    search, setSearch,
    roleFilter, setRoleFilter,
    selectedUserDetail, setSelectedUserDetail,
    actionLoading,
    fetchUsers,
    handleSearchSubmit,
    handleToggleRole,
    handleDeleteUser,
  } = useAdminUsers();

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[var(--line)] pb-4">
        <div>
          <h1 className="text-2xl font-black text-[var(--ink)] tracking-tight flex items-center gap-2">
            <Users className="w-6 h-6 text-emerald-500" />
            {t("usersTitle")}
          </h1>
          <p className="text-xs text-[var(--muted)] mt-1">
            {t("usersDescription")}
          </p>
        </div>

        <button
          onClick={fetchUsers}
          className="px-3 py-2 border border-[var(--line)] rounded-xl text-xs font-bold text-[var(--ink)] bg-[var(--surface-soft)] hover:bg-[var(--line)] transition inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{t("refreshList")}</span>
        </button>
      </div>

      {/* Controls Bar: Search & Role Filter */}
      <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between bg-[var(--surface)] p-4 border border-[var(--line)] rounded-2xl shadow-xs">
        <form onSubmit={handleSearchSubmit} className="flex-1 max-w-md flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[var(--muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder={t("searchUsersPlaceholder")}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] rounded-xl text-xs outline-hidden focus:border-emerald-500 transition"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition cursor-pointer shrink-0"
          >
            {t("search")}
          </button>
        </form>

        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-[var(--muted)] shrink-0" />
          <span className="text-xs font-bold text-[var(--ink)] shrink-0">{t("roleFilter")}</span>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="px-3 py-2 border border-[var(--line)] bg-[var(--surface-soft)] text-[var(--ink)] text-xs rounded-xl font-semibold outline-hidden focus:border-emerald-500 transition cursor-pointer"
          >
            <option value="all">{t("allRoles")}</option>
            <option value="user">{t("clientUser")}</option>
            <option value="superadmin">{t("superAdmin")}</option>
          </select>
        </div>
      </div>

      {/* User Data Table */}
      {loading ? (
        <LoadingState label={t("usersLoading")} minHeight="min-h-[300px]" />
      ) : error ? (
        <div className="p-4 bg-rose-500/10 text-rose-600 dark:text-rose-400 rounded-xl border border-rose-500/20 text-xs font-bold">
          {error}
        </div>
      ) : users.length === 0 ? (
        <div className="p-8 bg-[var(--surface)] border border-[var(--line)] rounded-2xl text-center space-y-2">
          <Users className="w-8 h-8 text-[var(--muted)] mx-auto" />
          <p className="text-xs text-[var(--muted)] font-bold">{t("noUsers")}</p>
        </div>
      ) : (
        <div className="overflow-x-auto border border-[var(--line)] rounded-2xl bg-[var(--surface)] shadow-xs">
          <table className="w-full text-left border-collapse text-xs text-[var(--ink)]">
            <thead className="bg-[var(--surface-soft)] border-b border-[var(--line)] text-[10px] uppercase tracking-wider text-[var(--muted)] font-extrabold">
              <tr>
                <th className="p-4">{t("user")}</th>
                <th className="p-4">{t("roleAccess")}</th>
                <th className="p-4">{t("planSites")}</th>
                <th className="p-4">{t("registeredDate")}</th>
                <th className="p-4 text-right">{t("manageAction")}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--line)]">
              {users.map((u) => {
                const isSuperAdmin = u.role === "superadmin";
                return (
                  <tr key={u.id} className="hover:bg-[var(--surface-soft)]/50 transition">
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-xl font-bold flex items-center justify-center text-xs shrink-0 ${
                          isSuperAdmin ? "bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30" : "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                        }`}>
                          {u.name?.[0]?.toUpperCase() || u.email[0].toUpperCase()}
                        </div>
                        <div>
                          <p className="font-extrabold text-[var(--ink)]">{u.name || "Tanpa Nama"}</p>
                          <p className="text-[11px] text-[var(--muted)] font-mono">{u.email}</p>
                        </div>
                      </div>
                    </td>

                    <td className="p-4">
                      {isSuperAdmin ? (
                        <span className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider bg-amber-500/15 text-amber-800 dark:text-amber-300 border border-amber-500/30 rounded-lg inline-flex items-center gap-1">
                          <Shield className="w-3 h-3 text-amber-600" />
                          {t("superAdmin")}
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/20 rounded-lg inline-flex items-center gap-1">
                          <User className="w-3 h-3 text-emerald-600" />
                          {t("clientUser")}
                        </span>
                      )}
                    </td>

                    <td className="p-4">
                      <p className="font-extrabold text-[var(--ink)]">{t("planPrefix")} {u.subscription?.plan || "Starter"}</p>
                      <p className="text-[11px] text-[var(--muted)] flex items-center gap-1 mt-0.5">
                        <Globe className="w-3 h-3 text-emerald-500" />
                        <span>{u.sitesCount} {t("landingPage")}</span>
                      </p>
                    </td>

                    <td className="p-4 text-[11px] text-[var(--muted)]">
                      {new Date(u.createdAt).toLocaleDateString(locale === "id" ? "id-ID" : "en-US", {
                        day: "numeric",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        {/* Lihat Detail Button */}
                        <button
                          onClick={() => setSelectedUserDetail(u.id)}
                          className="px-3 py-1.5 rounded-lg text-xs font-bold border border-emerald-500/30 bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-500/25 transition cursor-pointer inline-flex items-center gap-1"
                          title={t("viewDetails")}
                        >
                          <Eye className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                          <span>{t("viewDetails")}</span>
                        </button>

                        <button
                          onClick={() => handleToggleRole(u.id, u.role)}
                          disabled={actionLoading}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold border transition cursor-pointer ${
                            isSuperAdmin
                              ? "bg-slate-500/10 text-slate-700 dark:text-slate-300 border-slate-500/30 hover:bg-slate-500/20"
                              : "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500/25"
                          }`}
                          title={isSuperAdmin ? t("makeUser") : t("makeAdmin")}
                        >
                          {isSuperAdmin ? t("demote") : t("makeAdmin")}
                        </button>

                        <button
                          onClick={() => handleDeleteUser(u.id, u.email)}
                          disabled={actionLoading}
                          className="p-1.5 rounded-lg text-rose-600 hover:bg-rose-500/10 border border-rose-500/20 transition cursor-pointer"
                          title={t("deleteUser")}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* User Detail Modal */}
      {selectedUserDetail && (
        <UserDetailModal
          userId={selectedUserDetail}
          onClose={() => setSelectedUserDetail(null)}
          onRefreshParent={fetchUsers}
        />
      )}
    </div>
  );
}
