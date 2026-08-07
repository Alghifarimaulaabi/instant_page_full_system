"use client";

import React from "react";
import { Loader2 } from "lucide-react";

interface LoadingStateProps {
  label?: string;
  minHeight?: string;
}

export default function LoadingState({
  label = "Memuat data...",
  minHeight = "min-h-[240px]",
}: LoadingStateProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center p-8 ${minHeight} text-center space-y-3`}
    >
      <Loader2 className="w-8 h-8 text-emerald-500 animate-spin" />
      <span className="text-xs font-semibold text-[var(--muted)] animate-pulse">
        {label}
      </span>
    </div>
  );
}
