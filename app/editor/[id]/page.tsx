"use client";

import React, { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Site {
  id: string;
  slug: string;
  title: string;
  status: string;
  businessTypeId: string;
  layoutId: string;
  themeId: string;
  draftData: any;
  updatedAt: string;
}

export default function EditorPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();

  const [site, setSite] = useState<Site | null>(null);
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  // Fetch site details on load
  useEffect(() => {
    async function loadSite() {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/sites/${id}`);
        const data = await res.json();
        if (res.ok && data.success) {
          setSite(data.data);
          setTitle(data.data.title);
        } else {
          setError(data.error?.message || "Gagal memuat situs");
        }
      } catch (err) {
        console.error(err);
        setError("Terjadi kesalahan jaringan saat memuat situs");
      } finally {
        setLoading(false);
      }
    }

    loadSite();
  }, [id]);

  // Save changes to DB (PUT /api/sites/:id)
  const handleSave = async () => {
    if (!site) return;
    setSaving(true);
    setSaveStatus("saving");

    try {
      const res = await fetch(`/api/sites/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          draftData: site.draftData || { content: [] },
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setSite(data.data);
        setSaveStatus("saved");
        setTimeout(() => setSaveStatus("idle"), 2500);
      } else {
        setSaveStatus("error");
        alert(data.error?.message || "Gagal menyimpan perubahan.");
      }
    } catch (err) {
      console.error(err);
      setSaveStatus("error");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div
        className="min-h-screen flex items-center justify-center text-sm font-medium"
        style={{ backgroundColor: "var(--ip-background)", color: "var(--ip-muted)" }}
      >
        Memuat Editor Situs...
      </div>
    );
  }

  if (error || !site) {
    return (
      <div
        className="min-h-screen flex flex-col items-center justify-center p-6 space-y-4 text-center"
        style={{ backgroundColor: "var(--ip-background)", color: "var(--ip-foreground)" }}
      >
        <div
          className="p-4 rounded-xl border max-w-md w-full"
          style={{
            backgroundColor: "rgba(210, 74, 67, 0.08)",
            borderColor: "var(--ip-error)",
            color: "var(--ip-error)",
          }}
        >
          {error || "Situs tidak ditemukan atau Anda tidak memiliki akses."}
        </div>
        <Link
          href="/dashboard"
          className="px-4 py-2 rounded-lg font-semibold text-sm text-white shadow"
          style={{ backgroundColor: "var(--ip-primary)" }}
        >
          &larr; Kembali ke Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        backgroundColor: "var(--ip-background)",
        color: "var(--ip-foreground)",
      }}
    >
      {/* Topbar Editor Header */}
      <header
        className="px-6 py-3 border-b flex items-center justify-between shadow-xs sticky top-0 z-20"
        style={{
          backgroundColor: "var(--ip-surface)",
          borderColor: "var(--ip-border)",
        }}
      >
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            className="px-3 py-1.5 rounded-lg border text-xs font-semibold hover:bg-black/5 transition-all flex items-center gap-1"
            style={{ borderColor: "var(--ip-border)", color: "var(--ip-primary)" }}
          >
            &larr; Dashboard
          </Link>

          <div className="h-5 w-px" style={{ backgroundColor: "var(--ip-border)" }} />

          <div className="flex items-center gap-2">
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="font-bold text-base bg-transparent border-b border-dashed border-transparent hover:border-gray-400 focus:border-emerald-600 focus:outline-none px-1"
              style={{ color: "var(--ip-primary)" }}
            />
            <span
              className={`text-xs px-2 py-0.5 rounded font-bold uppercase tracking-wider ${
                site.status === "published"
                  ? "bg-emerald-100 text-emerald-800"
                  : "bg-amber-100 text-amber-800"
              }`}
            >
              {site.status}
            </span>
          </div>
        </div>

        {/* Action Controls & Save Status */}
        <div className="flex items-center gap-4">
          <div className="text-xs font-medium" style={{ color: "var(--ip-muted)" }}>
            {saveStatus === "saving" && <span className="text-amber-600 font-semibold">⏳ Menyimpan...</span>}
            {saveStatus === "saved" && <span className="text-emerald-600 font-semibold">✔ Tersimpan di DB</span>}
            {saveStatus === "error" && <span className="text-red-600 font-semibold">❌ Gagal Menyimpan</span>}
            {saveStatus === "idle" && (
              <span>Terakhir disimpan: {new Date(site.updatedAt).toLocaleTimeString("id-ID")}</span>
            )}
          </div>

          <button
            onClick={handleSave}
            disabled={saving}
            className="px-4 py-2 rounded-lg font-semibold text-xs text-white shadow hover:opacity-95 transition-all disabled:opacity-50 cursor-pointer"
            style={{ backgroundColor: "var(--ip-secondary)" }}
          >
            {saving ? "Menyimpan..." : "Simpan Draft"}
          </button>
        </div>
      </header>

      {/* Editor Canvas / Work Area */}
      <main className="flex-1 max-w-5xl mx-auto w-full p-6 space-y-6">
        <div
          className="p-6 rounded-2xl border shadow-sm space-y-4"
          style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
        >
          <div className="flex items-center justify-between border-b pb-4" style={{ borderColor: "var(--ip-border)" }}>
            <div>
              <h2 className="text-xl font-bold" style={{ color: "var(--ip-primary)" }}>
                Metadata & Konfigurasi Situs
              </h2>
              <p className="text-xs" style={{ color: "var(--ip-muted)" }}>
                ID Situs: <code className="font-mono">{site.id}</code>
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs text-gray-500">Public URL Slug:</span>
              <p className="text-sm font-mono font-bold text-emerald-700">instan.page/{site.slug}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl border bg-slate-50">
              <span className="text-xs text-gray-500">Tipe Bisnis / Niche</span>
              <p className="font-bold text-sm text-slate-800">{site.businessTypeId}</p>
            </div>
            <div className="p-4 rounded-xl border bg-slate-50">
              <span className="text-xs text-gray-500">Layout Canvas</span>
              <p className="font-bold text-sm text-slate-800">{site.layoutId}</p>
            </div>
            <div className="p-4 rounded-xl border bg-slate-50">
              <span className="text-xs text-gray-500">Tema Warna</span>
              <p className="font-bold text-sm text-slate-800">{site.themeId}</p>
            </div>
          </div>
        </div>

        {/* Live Draft Content Container */}
        <div
          className="p-8 rounded-2xl border shadow-md space-y-6 min-h-[350px] flex flex-col justify-center items-center text-center"
          style={{ backgroundColor: "var(--ip-surface)", borderColor: "var(--ip-border)" }}
        >
          <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl" style={{ backgroundColor: "var(--ip-background)" }}>
            🎨
          </div>
          <div className="space-y-2 max-w-md">
            <h3 className="text-xl font-bold" style={{ color: "var(--ip-primary)" }}>
              Canvas Editor Live
            </h3>
            <p className="text-sm" style={{ color: "var(--ip-muted)" }}>
              Halaman ini terhubung langsung ke `GET /api/sites/:id` dan `PUT /api/sites/:id`. Perubahan yang Anda buat pada situs akan tersimpan otomatis ke database PostgreSQL.
            </p>
          </div>
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white shadow hover:opacity-95 transition-all cursor-pointer"
            style={{ backgroundColor: "var(--ip-primary)" }}
          >
            Uji Simpan Draft ke DB
          </button>
        </div>
      </main>
    </div>
  );
}
