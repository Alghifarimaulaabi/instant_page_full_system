import React from "react";

interface SiteSuspendedTakedownProps {
  title?: string;
  suspendedReason?: string | null;
}

export default function SiteSuspendedTakedown({
  title,
  suspendedReason,
}: SiteSuspendedTakedownProps) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
      <div className="w-full max-w-lg p-8 rounded-2xl bg-slate-900 border border-slate-800 shadow-2xl space-y-6 text-center animate-in fade-in zoom-in-95 duration-200">
        <div className="w-16 h-16 bg-red-950/80 border border-red-800/50 text-red-500 rounded-2xl flex items-center justify-center text-3xl mx-auto shadow-inner">
          🚫
        </div>

        <div className="space-y-2">
          <h1 className="text-xl font-extrabold tracking-tight text-white">
            Situs Telah Ditangguhkan (Takedown)
          </h1>
          <p className="text-sm text-slate-400 leading-relaxed">
            Situs web <strong className="text-slate-200">{title || "ini"}</strong> saat ini tidak dapat diakses publik karena telah ditangguhkan oleh pengelola platform sesuai kebijakan layanan.
          </p>
        </div>

        {suspendedReason && (
          <div className="p-4 rounded-xl bg-red-950/30 border border-red-900/40 text-left space-y-1">
            <span className="text-[11px] font-bold uppercase tracking-wider text-red-400">
              Catatan Penangguhan:
            </span>
            <p className="text-xs text-red-200 font-medium">
              {suspendedReason}
            </p>
          </div>
        )}

        <div className="pt-4 border-t border-slate-800 space-y-3 text-xs text-slate-500">
          <p>
            Jika Anda adalah pemilik situs dan meyakini ini adalah kekeliruan, silakan hubungi tim bantuan InstanPage.
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-800/80 text-slate-300 font-mono text-[11px] border border-slate-700">
            <span>🛡️ Status: Suspended (HTTP 403)</span>
          </div>
        </div>
      </div>
    </div>
  );
}
