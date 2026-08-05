"use client";

import React from "react";

export type BadgeVariant =
  | "live"
  | "draft"
  | "expired"
  | "archived"
  | "suspended"
  | "new"
  | "contacted"
  | "closed"
  | "primary"
  | "secondary"
  | "outline";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
}

export default function Badge({
  variant = "primary",
  children,
  className = "",
  icon,
}: BadgeProps) {
  const variantStyles: Record<BadgeVariant, string> = {
    live: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    draft: "bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30",
    expired: "bg-orange-500/15 text-orange-700 dark:text-orange-300 border-orange-500/30",
    archived: "bg-slate-500/15 text-slate-700 dark:text-slate-300 border-slate-500/30",
    suspended: "bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30",
    new: "bg-blue-500/15 text-blue-700 dark:text-blue-300 border-blue-500/30",
    contacted: "bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border-indigo-500/30",
    closed: "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30",
    primary: "bg-[var(--ip-primary)] text-white border-transparent",
    secondary: "bg-[var(--surface-soft)] text-[var(--ink)] border-[var(--line)]",
    outline: "bg-transparent text-[var(--ink)] border-[var(--line)]",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold rounded-full border transition-colors whitespace-nowrap ${variantStyles[variant]} ${className}`}
    >
      {icon}
      <span>{children}</span>
    </span>
  );
}
