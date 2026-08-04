"use client";

import React from "react";
import { FolderOpen } from "lucide-react";

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  action?: React.ReactNode;
}

export default function EmptyState({
  icon = <FolderOpen className="w-10 h-10 text-[var(--muted)]" />,
  title,
  description,
  action,
}: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 sm:p-12 border border-dashed border-[var(--line)] rounded-2xl bg-[var(--surface-soft)]/50 space-y-4">
      <div className="p-4 rounded-2xl bg-[var(--surface)] border border-[var(--line)] shadow-xs">
        {icon}
      </div>
      <div className="max-w-md space-y-1">
        <h4 className="text-base font-bold text-[var(--ink)]">{title}</h4>
        <p className="text-xs text-[var(--muted)] leading-relaxed">{description}</p>
      </div>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
