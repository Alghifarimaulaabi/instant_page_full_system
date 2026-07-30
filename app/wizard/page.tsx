"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

// ─── Data Wizard ─────────────────────────────────────────────────────────────

const NICHES = [
  { id: "klinik-gigi", label: "Klinik Gigi", icon: "🦷" },
  { id: "klinik-umum", label: "Klinik Umum", icon: "🏥" },
  { id: "salon-kecantikan", label: "Salon & Kecantikan", icon: "💇" },
  { id: "restoran", label: "Restoran & Kuliner", icon: "🍽️" },
  { id: "jasa-laundry", label: "Laundry", icon: "👔" },
  { id: "toko-online", label: "Toko Online", icon: "🛍️" },
  { id: "bengkel", label: "Bengkel & Otomotif", icon: "🔧" },
  { id: "fitness", label: "Gym & Fitness", icon: "💪" },
];

const LAYOUTS = [
  {
    id: "classic",
    label: "Classic",
    desc: "Hero besar, fitur, testimoni, CTA",
    preview: "▬▬▬\n▬▬\n▬▬▬",
  },
  {
    id: "minimal",
    label: "Minimal",
    desc: "Bersih, fokus konversi, satu CTA utama",
    preview: "▬▬▬\n▬",
  },
  {
    id: "bold",
    label: "Bold",
    desc: "Visual dominan, cocok brand lifestyle",
    preview: "██\n▬▬▬\n▬",
  },
];

const THEMES = [
  { id: "forest", label: "Forest Green", primary: "#12352A", accent: "#1E9E6A" },
  { id: "ocean", label: "Ocean Blue", primary: "#0a2342", accent: "#1a73e8" },
  { id: "sunset", label: "Sunset", primary: "#7C2D12", accent: "#EA580C" },
  { id: "purple", label: "Royal Purple", primary: "#3b0764", accent: "#9333ea" },
  { id: "slate", label: "Slate Pro", primary: "#0f172a", accent: "#64748b" },
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function WizardPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState("");
  const [niche, setNiche] = useState("");
  const [layout, setLayout] = useState("");
  const [theme, setTheme] = useState("");
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const canNext1 = title.trim().length > 0 && niche !== "";
  const canNext2 = layout !== "";
  const canFinish = theme !== "";

  // ── Submit: create Site via POST /api/sites ──────────────────────────
  const handleCreate = async () => {
    if (!canFinish) return;
    setCreating(true);
    setError(null);

    try {
      const res = await fetch("/api/sites", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title.trim(),
          businessTypeId: niche,
          layoutId: layout,
          themeId: theme,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        router.push(`/editor/${data.data.id}`);
      } else {
        setError(data.error?.message || "Gagal membuat situs");
        setCreating(false);
      }
    } catch {
      setError("Terjadi kesalahan jaringan");
      setCreating(false);
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{ backgroundColor: "var(--ip-background)", color: "var(--ip-foreground)" }}
    >
      {/* Header */}
      <header
        className="px-6 py-4 border-b flex items-center gap-3"
        style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
      >
        <button
          onClick={() => router.push("/dashboard")}
          className="text-sm font-semibold px-3 py-1.5 rounded-lg border hover:bg-black/5 transition-all"
          style={{ borderColor: "var(--ip-border)", color: "var(--ip-primary)" }}
        >
          ← Dashboard
        </button>
        <div className="h-5 w-px" style={{ backgroundColor: "var(--ip-border)" }} />
        <span className="text-sm font-bold" style={{ color: "var(--ip-primary)" }}>
          Buat Situs Baru
        </span>
      </header>

      {/* Step Progress */}
      <div className="max-w-2xl mx-auto w-full px-6 pt-8">
        <div className="flex items-center gap-0 mb-10">
          {[
            { n: 1, label: "Bisnis & Judul" },
            { n: 2, label: "Layout" },
            { n: 3, label: "Tema Warna" },
          ].map((s, i) => (
            <React.Fragment key={s.n}>
              <div className="flex flex-col items-center gap-1">
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all"
                  style={{
                    backgroundColor:
                      step > s.n
                        ? "var(--ip-secondary)"
                        : step === s.n
                        ? "var(--ip-primary)"
                        : "var(--ip-border)",
                    color: step >= s.n ? "white" : "var(--ip-muted)",
                  }}
                >
                  {step > s.n ? "✓" : s.n}
                </div>
                <span
                  className="text-xs font-medium whitespace-nowrap"
                  style={{ color: step === s.n ? "var(--ip-primary)" : "var(--ip-muted)" }}
                >
                  {s.label}
                </span>
              </div>
              {i < 2 && (
                <div
                  className="flex-1 h-0.5 mb-5 mx-2"
                  style={{
                    backgroundColor: step > s.n ? "var(--ip-secondary)" : "var(--ip-border)",
                  }}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* ── Step 1: Judul + Niche ── */}
        {step === 1 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--ip-primary)" }}>
                Tentang Bisnis Anda
              </h1>
              <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
                Beri nama situs dan pilih jenis usaha agar konten awal disiapkan otomatis.
              </p>
            </div>

            {/* Judul */}
            <div>
              <label className="block text-sm font-semibold mb-2" style={{ color: "var(--ip-foreground)" }}>
                Nama / Judul Situs <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Klinik Gigi Dr. Andi"
                className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 transition-all"
                style={{
                  backgroundColor: "var(--ip-surface)",
                  borderColor: "var(--ip-border)",
                  color: "var(--ip-foreground)",
                }}
              />
            </div>

            {/* Niche */}
            <div>
              <label className="block text-sm font-semibold mb-3" style={{ color: "var(--ip-foreground)" }}>
                Jenis Usaha <span className="text-red-500">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {NICHES.map((n) => (
                  <button
                    key={n.id}
                    onClick={() => setNiche(n.id)}
                    className="p-4 rounded-xl border text-left flex flex-col items-center gap-2 text-sm font-semibold transition-all hover:shadow-md"
                    style={{
                      backgroundColor: niche === n.id ? "var(--ip-primary)" : "var(--ip-surface)",
                      borderColor: niche === n.id ? "var(--ip-primary)" : "var(--ip-border)",
                      color: niche === n.id ? "white" : "var(--ip-foreground)",
                    }}
                  >
                    <span className="text-2xl">{n.icon}</span>
                    <span className="text-center text-xs">{n.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!canNext1}
              className="w-full py-3 rounded-xl font-semibold text-white text-sm shadow hover:opacity-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
              style={{ backgroundColor: "var(--ip-primary)" }}
            >
              Lanjut → Pilih Layout
            </button>
          </div>
        )}

        {/* ── Step 2: Layout ── */}
        {step === 2 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--ip-primary)" }}>
                Pilih Susunan Halaman
              </h1>
              <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
                Setiap layout memiliki urutan section berbeda. Bisa diatur ulang di editor nanti.
              </p>
            </div>

            <div className="space-y-3">
              {LAYOUTS.map((l) => (
                <button
                  key={l.id}
                  onClick={() => setLayout(l.id)}
                  className="w-full p-5 rounded-xl border text-left flex items-center gap-5 transition-all hover:shadow-md"
                  style={{
                    backgroundColor: layout === l.id ? "var(--ip-primary)" : "var(--ip-surface)",
                    borderColor: layout === l.id ? "var(--ip-primary)" : "var(--ip-border)",
                    color: layout === l.id ? "white" : "var(--ip-foreground)",
                  }}
                >
                  <div
                    className="text-xs font-mono leading-relaxed whitespace-pre p-3 rounded-lg"
                    style={{
                      backgroundColor: layout === l.id ? "rgba(255,255,255,0.15)" : "var(--ip-background)",
                      color: layout === l.id ? "white" : "var(--ip-muted)",
                      fontFamily: "monospace",
                    }}
                  >
                    {l.preview}
                  </div>
                  <div>
                    <p className="font-bold text-base">{l.label}</p>
                    <p
                      className="text-xs mt-0.5"
                      style={{ color: layout === l.id ? "rgba(255,255,255,0.75)" : "var(--ip-muted)" }}
                    >
                      {l.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-3 rounded-xl font-semibold text-sm border hover:bg-black/5 transition-all"
                style={{ borderColor: "var(--ip-border)", color: "var(--ip-primary)" }}
              >
                ← Kembali
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!canNext2}
                className="flex-1 py-3 rounded-xl font-semibold text-white text-sm shadow hover:opacity-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ backgroundColor: "var(--ip-primary)" }}
              >
                Lanjut → Pilih Tema
              </button>
            </div>
          </div>
        )}

        {/* ── Step 3: Tema ── */}
        {step === 3 && (
          <div className="space-y-6">
            <div>
              <h1 className="text-2xl font-bold mb-1" style={{ color: "var(--ip-primary)" }}>
                Pilih Tema Warna
              </h1>
              <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
                Warna bisa diubah detail di editor nanti menggunakan Site Settings.
              </p>
            </div>

            <div className="space-y-3">
              {THEMES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className="w-full p-4 rounded-xl border flex items-center gap-4 transition-all hover:shadow-md"
                  style={{
                    backgroundColor: theme === t.id ? "var(--ip-surface)" : "var(--ip-surface)",
                    borderColor: theme === t.id ? t.primary : "var(--ip-border)",
                    boxShadow: theme === t.id ? `0 0 0 2px ${t.primary}` : undefined,
                  }}
                >
                  <div className="flex gap-2">
                    <div
                      className="w-7 h-7 rounded-full border-2 border-white shadow"
                      style={{ backgroundColor: t.primary }}
                    />
                    <div
                      className="w-7 h-7 rounded-full border-2 border-white shadow"
                      style={{ backgroundColor: t.accent }}
                    />
                  </div>
                  <span className="font-semibold text-sm" style={{ color: "var(--ip-foreground)" }}>
                    {t.label}
                  </span>
                  {theme === t.id && (
                    <span className="ml-auto text-xs font-bold" style={{ color: t.primary }}>
                      ✓ Dipilih
                    </span>
                  )}
                </button>
              ))}
            </div>

            {error && (
              <div className="p-3 rounded-xl text-sm text-red-700 bg-red-50 border border-red-200">
                {error}
              </div>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                disabled={creating}
                className="flex-1 py-3 rounded-xl font-semibold text-sm border hover:bg-black/5 transition-all"
                style={{ borderColor: "var(--ip-border)", color: "var(--ip-primary)" }}
              >
                ← Kembali
              </button>
              <button
                onClick={handleCreate}
                disabled={!canFinish || creating}
                className="flex-1 py-3 rounded-xl font-semibold text-white text-sm shadow hover:opacity-95 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
                style={{ backgroundColor: "var(--ip-secondary)" }}
              >
                {creating ? "Membuat Situs..." : "✨ Buat Situs & Buka Editor"}
              </button>
            </div>

            {/* Summary */}
            {title && niche && layout && (
              <div
                className="p-4 rounded-xl border text-sm space-y-1"
                style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
              >
                <p className="font-bold mb-2" style={{ color: "var(--ip-primary)" }}>
                  Ringkasan Situs
                </p>
                <p style={{ color: "var(--ip-muted)" }}>
                  📝 <strong>Judul:</strong> {title}
                </p>
                <p style={{ color: "var(--ip-muted)" }}>
                  🏷️ <strong>Niche:</strong> {NICHES.find((n) => n.id === niche)?.label}
                </p>
                <p style={{ color: "var(--ip-muted)" }}>
                  🖼️ <strong>Layout:</strong> {LAYOUTS.find((l) => l.id === layout)?.label}
                </p>
                {theme && (
                  <p style={{ color: "var(--ip-muted)" }}>
                    🎨 <strong>Tema:</strong> {THEMES.find((t) => t.id === theme)?.label}
                  </p>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
