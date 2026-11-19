"use client";

import React from "react";
import Link from "next/link";
import {
  Check,
  Zap,
  Sparkles,
  ArrowRight,
  Loader2,
  X,
  AlertCircle,
  CheckCircle2,
} from "lucide-react";
import { useChoosePlan } from "../_hooks/useChoosePlan";
import { DEFAULT_TRIAL_DURATION_DAYS } from "@/lib/domain/plan-config";

export default function ChoosePlanView() {
  const {
    session,
    actionLoading,
    errorMessage,
    setErrorMessage,
    successMessage,
    canUseTrial,
    handleSelectFree,
    handleSelectTrial,
    handleBuyPaidPlan,
    handleSkipToDashboard,
  } = useChoosePlan();

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-[#071A17] flex flex-col justify-between selection:bg-emerald-500 selection:text-white pb-16">
      {/* ── HEADER ── */}
      <header className="w-full border-b border-[#DDE8E1] bg-white/80 backdrop-blur-md sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-black text-xl tracking-tight text-[#071A17]">
              Instan<span className="text-emerald-600">Page</span>
            </span>
          </Link>
          <div className="flex items-center gap-4 text-xs font-semibold">
            {session?.user ? (
              <div className="flex items-center gap-2">
                <span className="text-[#66736F] hidden sm:inline">Masuk sebagai:</span>
                <strong className="text-[#071A17]">{session.user.name || session.user.email}</strong>
              </div>
            ) : null}
            <button
              onClick={handleSkipToDashboard}
              className="text-[#66736F] hover:text-[#071A17] transition cursor-pointer font-bold"
            >
              Lewati ke Dashboard &rarr;
            </button>
          </div>
        </div>
      </header>

      {/* ── HERO ── */}
      <main className="max-w-6xl mx-auto px-6 pt-10 flex-1 w-full space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-800 rounded-full border border-emerald-200 text-xs font-black uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Onboarding Paket Langganan</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[#071A17] tracking-tight leading-tight">
            Pilih Paket Terbaik untuk Bisnis Anda
          </h1>
          <p className="text-sm sm:text-base text-[#66736F] leading-relaxed">
            Mulai dari paket <strong>Free</strong>, nikmati{" "}
            <strong>Free Trial {DEFAULT_TRIAL_DURATION_DAYS} hari</strong> pada paket Pro tanpa
            kartu kredit, atau pilih paket berbayar sesuai target Anda.
          </p>
        </div>

        {/* ── ALERTS ── */}
        {errorMessage && (
          <div className="max-w-3xl mx-auto p-4 bg-rose-50 border border-rose-200 rounded-2xl text-rose-800 text-xs sm:text-sm flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div className="flex-1 font-semibold">{errorMessage}</div>
            <button onClick={() => setErrorMessage(null)} className="text-rose-600 hover:opacity-75 font-bold">
              <X className="w-4 h-4" />
            </button>
          </div>
        )}
        {successMessage && (
          <div className="max-w-3xl mx-auto p-4 bg-emerald-50 border border-emerald-200 rounded-2xl text-emerald-800 text-xs sm:text-sm flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="flex-1 font-semibold">{successMessage}</div>
          </div>
        )}

        {/* ── PLAN CARDS ── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 pt-2">

          {/* ─ FREE ─ */}
          <div className="rounded-3xl p-6 bg-white border-2 border-[#DDE8E1] hover:border-slate-300 transition-all flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-black text-[#071A17]">Free</h3>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">Gratis</span>
              </div>
              <p className="text-xs text-[#66736F] min-h-[40px] leading-relaxed">
                Coba buat landing page gratis. Cocok untuk yang baru mulai berkenalan dengan InstanPage.
              </p>
              <div className="my-5">
                <span className="text-3xl font-black text-[#071A17]">Rp 0</span>
                <span className="text-xs text-[#66736F] font-medium"> / selamanya</span>
              </div>
              <ul className="space-y-2 text-xs border-t border-[#DDE8E1] pt-4 mb-6">
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span><strong>1</strong> Landing Page</span></li>
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>Subdomain instan.page</span></li>
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>Editor & Komponen Dasar</span></li>
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>25 MB Penyimpanan Media</span></li>
                <li className="flex items-center gap-2 text-rose-400"><X className="w-4 h-4 shrink-0" /><span>Ada Watermark InstanPage</span></li>
                <li className="flex items-center gap-2 text-slate-400"><X className="w-4 h-4 shrink-0" /><span>Ekspor Lead (CSV)</span></li>
                <li className="flex items-center gap-2 text-slate-400"><X className="w-4 h-4 shrink-0" /><span>Custom Domain</span></li>
                <li className="flex items-center gap-2 text-slate-400"><X className="w-4 h-4 shrink-0" /><span>Analitik & Insight</span></li>
              </ul>
            </div>
            <button
              disabled={actionLoading !== null}
              onClick={handleSelectFree}
              className="w-full py-3 px-4 rounded-2xl bg-[#071A17] hover:bg-black text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-xs disabled:opacity-50"
            >
              {actionLoading === "free" ? (
                <><Loader2 className="w-4 h-4 animate-spin" /><span>Mengaktifkan...</span></>
              ) : (
                <><span>Mulai Gratis</span><ArrowRight className="w-3.5 h-3.5" /></>
              )}
            </button>
          </div>

          {/* ─ STARTER ─ */}
          <div className="rounded-3xl p-6 bg-white border-2 border-[#DDE8E1] hover:border-emerald-300 transition-all flex flex-col justify-between shadow-xs">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-black text-[#071A17]">Starter</h3>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700">Starter</span>
              </div>
              <p className="text-xs text-[#66736F] min-h-[40px] leading-relaxed">
                Untuk UKM & individu yang serius hadir online tanpa watermark dan bisa ekspor data lead.
              </p>
              <div className="my-5">
                <span className="text-3xl font-black text-[#071A17]">{formatRupiah(99000)}</span>
                <span className="text-xs text-[#66736F] font-medium"> / 3 bulan</span>
              </div>
              <ul className="space-y-2 text-xs border-t border-[#DDE8E1] pt-4 mb-6">
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span><strong>1</strong> Landing Page</span></li>
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>Subdomain instan.page</span></li>
                <li className="flex items-center gap-2 text-[#071A17] font-semibold"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>Tanpa Watermark (Bebas Branding)</span></li>
                <li className="flex items-center gap-2 text-[#071A17] font-semibold"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>Ekspor Data Lead (CSV)</span></li>
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>100 MB Penyimpanan Media</span></li>
                <li className="flex items-center gap-2 text-slate-400"><X className="w-4 h-4 shrink-0" /><span>Custom Domain</span></li>
                <li className="flex items-center gap-2 text-slate-400"><X className="w-4 h-4 shrink-0" /><span>Analitik & Insight</span></li>
              </ul>
            </div>
            <button
              disabled={actionLoading !== null}
              onClick={() => handleBuyPaidPlan("starter")}
              className="w-full py-3 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-xs disabled:opacity-50"
            >
              {actionLoading === "starter" ? (
                <><Loader2 className="w-4 h-4 animate-spin" /><span>Menyiapkan Pembayaran...</span></>
              ) : (
                <><span>Beli Paket Starter</span><ArrowRight className="w-3.5 h-3.5" /></>
              )}
            </button>
          </div>

          {/* ─ GROWTH (Paling Populer) ─ */}
          <div className="rounded-3xl p-6 bg-white border-2 border-emerald-500 hover:border-emerald-600 transition-all flex flex-col justify-between shadow-md relative ring-2 ring-emerald-500/20">
            <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-emerald-600 text-white text-[10px] font-black uppercase rounded-full tracking-wider shadow-xs">
              Paling Populer
            </span>
            <div>
              <div className="flex items-center justify-between mb-2 mt-1">
                <h3 className="text-xl font-black text-[#071A17]">Growth</h3>
                <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">5 Situs</span>
              </div>
              <p className="text-xs text-[#66736F] min-h-[40px] leading-relaxed">
                Ideal untuk UMKM dan bisnis berkembang yang butuh custom domain & analitik pengunjung.
              </p>
              <div className="my-5">
                <span className="text-3xl font-black text-[#071A17]">{formatRupiah(249000)}</span>
                <span className="text-xs text-[#66736F] font-medium"> / 3 bulan</span>
              </div>
              <ul className="space-y-2 text-xs border-t border-[#DDE8E1] pt-4 mb-6">
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span><strong>5</strong> Landing Page Aktif</span></li>
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>Tanpa Watermark</span></li>
                <li className="flex items-center gap-2 text-[#071A17] font-semibold"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>Custom Domain (Domain Sendiri)</span></li>
                <li className="flex items-center gap-2 text-[#071A17] font-semibold"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>Analitik & Insight Pengunjung</span></li>
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>Ekspor Data Lead (CSV)</span></li>
                <li className="flex items-center gap-2 text-[#66736F]"><Check className="w-4 h-4 text-emerald-600 shrink-0 stroke-[3]" /><span>500 MB Penyimpanan Media</span></li>
              </ul>
            </div>
            <button
              disabled={actionLoading !== null}
              onClick={() => handleBuyPaidPlan("growth")}
              className="w-full py-3 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-md disabled:opacity-50"
            >
              {actionLoading === "growth" ? (
                <><Loader2 className="w-4 h-4 animate-spin" /><span>Menyiapkan Pembayaran...</span></>
              ) : (
                <><span>Beli Paket Growth</span><ArrowRight className="w-3.5 h-3.5" /></>
              )}
            </button>
          </div>

          {/* ─ PRO (dengan Free Trial) ─ */}
          <div className="rounded-3xl p-6 bg-gradient-to-b from-[#071a17] to-[#0e2621] text-white border-2 border-[#12352a] transition-all flex flex-col justify-between shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
              <Zap className="w-32 h-32 text-emerald-400" />
            </div>
            <div className="relative z-10">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-xl font-black text-white">Pro</h3>
                <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
                  Free Trial
                </span>
              </div>
              <p className="text-xs text-emerald-100/80 min-h-[40px] leading-relaxed">
                Untuk agensi & profesional. Kapasitas maksimal, priority support, dan harga tahunan terbaik.
              </p>
              <div className="my-5">
                <span className="text-3xl font-black text-white">{formatRupiah(799000)}</span>
                <span className="text-xs text-emerald-200 font-medium"> / tahun</span>
              </div>
              <ul className="space-y-2 text-xs text-emerald-100/80 border-t border-white/10 pt-4 mb-6">
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0 stroke-[3]" /><span><strong>20</strong> Landing Page Aktif</span></li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0 stroke-[3]" /><span>Semua Fitur Growth Termasuk</span></li>
                <li className="flex items-center gap-2"><Check className="w-4 h-4 text-emerald-400 shrink-0 stroke-[3]" /><span>2 GB Penyimpanan Media</span></li>
                <li className="flex items-center gap-2 font-bold text-emerald-200"><Check className="w-4 h-4 text-emerald-400 shrink-0 stroke-[3]" /><span>Prioritas Support 24/7</span></li>
              </ul>
            </div>
            <div className="space-y-2.5 relative z-10">
              {canUseTrial ? (
                <button
                  disabled={actionLoading !== null}
                  onClick={() => handleSelectTrial("pro")}
                  className="w-full py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white text-xs font-black transition flex items-center justify-center gap-2 cursor-pointer shadow-lg disabled:opacity-50"
                >
                  {actionLoading === "trial" ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /><span>Mengaktifkan Trial...</span></>
                  ) : (
                    <><Sparkles className="w-4 h-4" /><span>Mulai Free Trial {DEFAULT_TRIAL_DURATION_DAYS} Hari</span></>
                  )}
                </button>
              ) : (
                <div className="text-center p-2 rounded-xl bg-white/5 border border-white/10 text-[11px] text-emerald-200">
                  Trial sudah pernah digunakan
                </div>
              )}
              <button
                disabled={actionLoading !== null}
                onClick={() => handleBuyPaidPlan("pro")}
                className="w-full py-2.5 px-4 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
              >
                {actionLoading === "pro" ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /><span>Menyiapkan...</span></>
                ) : (
                  <span>Beli Langsung (Tahunan)</span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* ── BOTTOM SKIP LINK ── */}
        <div className="text-center pt-4 pb-8">
          <button
            type="button"
            onClick={handleSkipToDashboard}
            className="text-xs text-[#66736F] hover:text-[#071A17] font-semibold underline underline-offset-4 transition cursor-pointer"
          >
            Ingin melihat-lihat dashboard terlebih dahulu? Lewati &amp; Masuk ke Dashboard &rarr;
          </button>
        </div>
      </main>
    </div>
  );
}


