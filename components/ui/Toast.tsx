"use client";

import React, { useEffect } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export type ToastType = "success" | "error" | "info";

interface ToastProps {
  message: string | null;
  type?: ToastType;
  onClose: () => void;
  duration?: number;
}

export default function Toast({
  message,
  type = "success",
  onClose,
  duration = 3500,
}: ToastProps) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, duration);
    return () => clearTimeout(timer);
  }, [message, duration, onClose]);

  if (!message) return null;

  const typeStyles: Record<ToastType, { container: string; icon: string; close: string }> = {
    success: {
      container:
        "bg-emerald-500/10 border-emerald-500/30 text-emerald-900 dark:text-emerald-100",
      icon: "text-emerald-600",
      close: "text-emerald-700 hover:text-emerald-900 hover:bg-emerald-500/20",
    },
    error: {
      container: "bg-rose-500/10 border-rose-500/30 text-rose-900 dark:text-rose-100",
      icon: "text-rose-600",
      close: "text-rose-700 hover:text-rose-900 hover:bg-rose-500/20",
    },
    info: {
      container: "bg-sky-500/10 border-sky-500/30 text-sky-900 dark:text-sky-100",
      icon: "text-sky-600",
      close: "text-sky-700 hover:text-sky-900 hover:bg-sky-500/20",
    },
  };

  const style = typeStyles[type];

  const iconMap: Record<ToastType, React.ReactNode> = {
    success: <CheckCircle2 className="w-4 h-4" />,
    error: <AlertCircle className="w-4 h-4" />,
    info: <Info className="w-4 h-4" />,
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-[400] flex items-center gap-3 px-4 py-3 border rounded-xl shadow-2xl animate-in slide-in-from-bottom-5 fade-in duration-200 ${style.container}`}
    >
      <div className={`shrink-0 ${style.icon}`}>{iconMap[type]}</div>
      <span className="text-xs font-bold flex-1">{message}</span>
      <button
        type="button"
        onClick={onClose}
        className={`p-1 rounded-lg transition cursor-pointer ml-2 ${style.close}`}
        aria-label="Tutup notifikasi"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
