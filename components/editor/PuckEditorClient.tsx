"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { Puck } from "@puckeditor/core";
import type { Data } from "@puckeditor/core";
import "@puckeditor/core/dist/index.css";
import { config } from "@/lib/puck/config";

interface PuckEditorClientProps {
  siteId: string;
  initialTitle: string;
  initialData: Data;
  status: string;
  slug: string;
  onSaveCompleted?: (updatedSite: any) => void;
}

export default function PuckEditorClient({
  siteId,
  initialTitle,
  initialData,
  status: initialStatus,
  slug,
  onSaveCompleted,
}: PuckEditorClientProps) {
  const [title, setTitle] = useState(initialTitle);
  const [data, setData] = useState<Data>(
    initialData && (initialData as any).content
      ? initialData
      : { content: [], root: { props: { title: initialTitle } } }
  );
  const [status, setStatus] = useState(initialStatus || "draft");
  const [saveStatus, setSaveStatus] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Modals for preventing misclicks
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);

  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isFirstRenderRef = useRef(true);

  const saveToDatabase = useCallback(
    async (currentData: Data, currentTitle: string, extraData?: Record<string, any>) => {
      setSaveStatus("saving");
      setErrorMessage(null);

      try {
        const res = await fetch(`/api/sites/${siteId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: currentTitle,
            draftData: currentData,
            ...extraData,
          }),
        });

        const json = await res.json();

        if (res.ok && json.success) {
          setSaveStatus("saved");
          if (json.data?.status) {
            setStatus(json.data.status);
          }
          if (onSaveCompleted) onSaveCompleted(json.data);
          setTimeout(() => {
            setSaveStatus((prev) => (prev === "saved" ? "idle" : prev));
          }, 2500);
          return true;
        } else {
          setSaveStatus("error");
          setErrorMessage(json.error?.message || "Gagal menyimpan ke database");
          return false;
        }
      } catch (err) {
        console.error("Autosave error:", err);
        setSaveStatus("error");
        setErrorMessage("Kesalahan jaringan saat menyimpan");
        return false;
      }
    },
    [siteId, onSaveCompleted]
  );

  const handlePuckChange = (newData: Data) => {
    setData(newData);

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    setSaveStatus("saving");

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(() => {
      saveToDatabase(newData, title);
    }, 1000);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    setSaveStatus("saving");

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(() => {
      saveToDatabase(data, newTitle);
    }, 1000);
  };

  const handleManualSave = () => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }
    saveToDatabase(data, title);
  };

  // Delete site action
  const handleDeleteSite = async () => {
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/sites/${siteId}`, { method: "DELETE" });
      const json = await res.json();
      if (res.ok && json.success) {
        window.location.href = "/dashboard";
      } else {
        alert(json.error?.message || "Gagal menghapus situs");
        setIsDeleting(false);
      }
    } catch (err) {
      alert("Error koneksi jaringan saat menghapus situs");
      setIsDeleting(false);
    }
  };

  // Publish site action
  const handlePublishSite = async () => {
    setIsPublishing(true);
    const success = await saveToDatabase(data, title, { status: "published" });
    setIsPublishing(false);
    if (success) {
      setShowPublishModal(false);
    }
  };

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      {/* Integrated Single Top Navigation Header */}
      <header className="px-5 py-3 bg-white border-b border-gray-200 flex items-center justify-between z-30 shadow-xs">
        {/* Left Section: Back link, Title, Status */}
        <div className="flex items-center gap-3">
          <a
            href="/dashboard"
            className="px-3 py-1.5 rounded-lg border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-100 transition-all flex items-center gap-1.5"
            title="Kembali ke Dashboard"
          >
            <span className="text-gray-500 font-bold">&larr;</span> Dashboard
          </a>

          <div className="h-4 w-px bg-gray-200" />

          <div className="flex items-center gap-2">
            <div className="relative flex items-center">
              <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                placeholder="Judul Situs..."
                className="font-bold text-sm bg-transparent border-b border-dashed border-gray-300 hover:border-emerald-600 focus:border-emerald-600 focus:outline-none px-1.5 py-0.5 text-gray-900 transition-colors max-w-[200px] sm:max-w-[300px] truncate"
              />
              <span className="text-gray-400 text-xs ml-1 hover:text-gray-600 cursor-pointer">✏️</span>
            </div>

            <span
              className={`text-[10px] px-2.5 py-0.5 rounded-full font-bold uppercase tracking-wider ${
                status === "published"
                  ? "bg-emerald-100 text-emerald-800 border border-emerald-300"
                  : "bg-amber-100 text-amber-800 border border-amber-300"
              }`}
            >
              {status === "published" ? "Live" : "Draft"}
            </span>
          </div>
        </div>

        {/* Middle Section: Autosave Status Indicator */}
        <div className="hidden md:flex items-center text-xs font-medium px-3 py-1 rounded-md bg-gray-50 border border-gray-100">
          {saveStatus === "saving" && (
            <span className="text-amber-600 font-semibold flex items-center gap-1.5">
              <span className="animate-spin inline-block w-3.5 h-3.5 border-2 border-amber-600 border-t-transparent rounded-full" />
              Menyimpan perubahan...
            </span>
          )}
          {saveStatus === "saved" && (
            <span className="text-emerald-600 font-semibold flex items-center gap-1.5">
              <span>✓</span> Autosave Tersimpan ke DB
            </span>
          )}
          {saveStatus === "error" && (
            <span className="text-red-600 font-semibold flex items-center gap-1.5">
              ⚠️ {errorMessage || "Gagal menyimpan"}
            </span>
          )}
          {saveStatus === "idle" && (
            <span className="text-gray-500 flex items-center gap-1">
              <span>💾</span> Auto-Draft Aktif
            </span>
          )}
        </div>

        {/* Right Section: Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Hapus Draft Button (Red Safety Option) */}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="px-2.5 py-1.5 rounded-lg border border-red-200 text-red-600 hover:bg-red-50 text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
            title="Hapus draft situs ini"
          >
            <span>🗑️</span> <span>Hapus Draft</span>
          </button>

          {/* Secondary Action: Publish Button (with confirmation modal) */}
          <button
            onClick={() => setShowPublishModal(true)}
            className="px-3 py-1.5 rounded-lg border border-sky-600 text-sky-700 hover:bg-sky-50 text-xs font-semibold transition-all flex items-center gap-1 cursor-pointer"
            title="Publikasikan situs ke publik"
          >
            <span>🌐</span> <span>Publikasikan</span>
          </button>

          {/* PRIMARY UTAMA: Simpan Draft Button (Highlighted Emerald/Forest Green) */}
          <button
            onClick={handleManualSave}
            disabled={saveStatus === "saving"}
            className="px-4 py-1.5 rounded-lg bg-[#12352A] hover:bg-[#0E2B22] active:bg-[#0A201A] text-white font-bold text-xs shadow-sm hover:shadow transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer border border-[#12352A]"
          >
            <span>💾</span> <span>Simpan Draft</span>
          </button>
        </div>
      </header>

      {/* Main Puck Editor Area */}
      <div className="flex-1 overflow-hidden relative">
        <Puck
          config={config}
          data={data}
          onChange={handlePuckChange}
          renderHeader={() => <div className="hidden" />}
        />
      </div>

      {/* MODAL 1: Safety Confirmation Modal for Deleting Draft */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-4">
            <div className="flex items-center gap-3 text-red-600">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center text-xl font-bold">
                🗑️
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Hapus Draft Situs Ini?</h3>
                <p className="text-xs text-gray-500">Tindakan ini permanen & tidak bisa dibatalkan</p>
              </div>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed bg-gray-50 p-3 rounded-xl border border-gray-200">
              Apakah Anda yakin ingin menghapus situs <strong className="text-gray-900">"{title}"</strong>? Seluruh konten layout, gambar, dan media situs akan dihapus dari database.
            </p>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
              >
                Batal
              </button>
              <button
                onClick={handleDeleteSite}
                disabled={isDeleting}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                {isDeleting ? (
                  <>
                    <span className="animate-spin w-3 h-3 border-2 border-white border-t-transparent rounded-full" />
                    Menghapus...
                  </>
                ) : (
                  "Ya, Hapus Permanen"
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: Confirmation Modal for Publishing Site */}
      {showPublishModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-100 space-y-4">
            <div className="flex items-center gap-3 text-sky-600">
              <div className="w-10 h-10 rounded-full bg-sky-100 flex items-center justify-center text-xl font-bold">
                🌐
              </div>
              <div>
                <h3 className="text-base font-bold text-gray-900">Publikasikan Situs?</h3>
                <p className="text-xs text-gray-500">Situs akan dapat diakses publik oleh siapa saja</p>
              </div>
            </div>

            <div className="text-xs text-gray-600 leading-relaxed bg-sky-50/70 p-3 rounded-xl border border-sky-100 space-y-1">
              <p>Situs <strong className="text-gray-900">"{title}"</strong> akan diterbitkan dan siap menerima statistik kunjungan.</p>
              <p className="text-[11px] text-sky-800 font-mono pt-1">URL Publik: instan.page/{slug}</p>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowPublishModal(false)}
                disabled={isPublishing}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 transition-all cursor-pointer"
              >
                Kembali ke Draft
              </button>
              <button
                onClick={handlePublishSite}
                disabled={isPublishing}
                className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-all disabled:opacity-50 flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                {isPublishing ? (
                  <>
                    <span className="animate-spin w-3 h-3 border-2 border-white border-t-transparent rounded-full" />
                    Memproses...
                  </>
                ) : (
                  "Ya, Publikasikan Sekarang"
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
