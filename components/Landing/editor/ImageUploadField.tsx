"use client";

import React, { useRef, useState, useCallback } from "react";
import { useEditorContext } from "@/lib/puckeditor/EditorContext";
import { uploadImageFile } from "@/lib/upload-client";

interface ImageUploadFieldProps {
  /** Current image URL value from Puck */
  value: string;
  /** Called by Puck to update the field value */
  onChange: (value: string) => void;
  /** Field label passed by Puck */
  label?: string;
  /** Field id passed by Puck */
  id?: string;
  readOnly?: boolean;
}

/**
 * Custom field component for the Puck right sidebar inspector.
 * Registered in PuckEditorClient via overrides.fieldTypes so every
 * field using `imageField()` helper gets this UI automatically.
 */
export function ImageUploadField({
  value,
  onChange,
  label,
  readOnly,
}: ImageUploadFieldProps) {
  const { siteId: ctxSiteId } = useEditorContext();

  const getSiteId = useCallback(() => {
    if (ctxSiteId) return ctxSiteId;
    if (typeof window !== "undefined") {
      const match = window.location.pathname.match(/\/editor\/([^\/]+)/);
      if (match) return match[1];
    }
    return "";
  }, [ctxSiteId]);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [draftUrl, setDraftUrl] = useState<{ baseValue: string; text: string } | null>(null);
  const [tab, setTab] = useState<"upload" | "url">("upload");
  const [error, setError] = useState<string | null>(null);

  const normalizedValue = value || "";
  const urlInput =
    draftUrl && draftUrl.baseValue === normalizedValue ? draftUrl.text : normalizedValue;

  const doUpload = useCallback(
    async (file: File) => {
      if (!file || uploading) return;
      setUploading(true);
      setError(null);
      try {
        const siteId = getSiteId();
        const uploaded = await uploadImageFile(file, siteId);
        setDraftUrl(null);
        onChange(uploaded.url);
      } catch (err: unknown) {
        const message =
          err instanceof Error ? err.message : "Terjadi kesalahan saat upload gambar";
        setError(message);
      } finally {
        setUploading(false);
      }
    },
    [getSiteId, uploading, onChange]
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) doUpload(file);
    e.target.value = "";
  };

  const handleUrlApply = () => {
    const trimmed = urlInput.trim();
    if (trimmed) {
      setDraftUrl(null);
      onChange(trimmed);
    }
  };

  return (
    <div style={{ padding: "4px 0" }}>
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp,image/gif,image/svg+xml"
        style={{ display: "none" }}
        onChange={handleFileChange}
        disabled={readOnly}
      />

      {/* Label */}
      {label && (
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: "#6b7280",
            marginBottom: 6,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {label}
        </div>
      )}

      {/* Preview */}
      {value && (
        <div
          style={{
            width: "100%",
            height: 110,
            borderRadius: 8,
            overflow: "hidden",
            border: "1px solid #e5e7eb",
            marginBottom: 8,
            background: "#f9fafb",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt="Preview"
            style={{
              maxWidth: "100%",
              maxHeight: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      )}

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 4,
          marginBottom: 8,
          borderBottom: "1px solid #e5e7eb",
          paddingBottom: 6,
        }}
      >
        {(["upload", "url"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            style={{
              padding: "3px 10px",
              fontSize: 11,
              fontWeight: 600,
              borderRadius: 6,
              border: "1px solid",
              cursor: "pointer",
              background: tab === t ? "#1d4ed8" : "transparent",
              color: tab === t ? "#fff" : "#6b7280",
              borderColor: tab === t ? "#1d4ed8" : "#e5e7eb",
              transition: "all .15s",
            }}
          >
            {t === "upload" ? "📂 Upload" : "🔗 URL"}
          </button>
        ))}
      </div>

      {/* Upload tab */}
      {tab === "upload" && (
        <div>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            disabled={uploading || readOnly}
            style={{
              width: "100%",
              padding: "10px 0",
              borderRadius: 8,
              border: "1.5px dashed #d1d5db",
              background: uploading ? "#f3f4f6" : "#f9fafb",
              color: uploading ? "#9ca3af" : "#374151",
              cursor: uploading || readOnly ? "not-allowed" : "pointer",
              fontSize: 12,
              fontWeight: 600,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 6,
              transition: "border-color .15s, background .15s",
            }}
          >
            {uploading ? (
              <>
                <span style={{ display: "inline-block", animation: "spin .7s linear infinite" }}>⏳</span>
                Uploading...
              </>
            ) : (
              <>
                <svg
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="17 8 12 3 7 8" />
                  <line x1="12" y1="3" x2="12" y2="15" />
                </svg>
                Upload dari Komputer
              </>
            )}
          </button>
          <p style={{ fontSize: 10, color: "#9ca3af", marginTop: 4, textAlign: "center" }}>
            PNG, JPG, WEBP, GIF, SVG — maks 10 MB
          </p>
        </div>
      )}

      {/* URL tab */}
      {tab === "url" && (
        <div style={{ display: "flex", gap: 4 }}>
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setDraftUrl({ baseValue: normalizedValue, text: e.target.value })}
            onKeyDown={(e) => e.key === "Enter" && handleUrlApply()}
            placeholder="https://…"
            readOnly={readOnly}
            style={{
              flex: 1,
              padding: "6px 8px",
              fontSize: 11,
              border: "1px solid #d1d5db",
              borderRadius: 6,
              outline: "none",
              fontFamily: "monospace",
            }}
          />
          <button
            type="button"
            onClick={handleUrlApply}
            disabled={readOnly}
            style={{
              padding: "6px 10px",
              borderRadius: 6,
              border: "none",
              background: "#1d4ed8",
              color: "#fff",
              fontSize: 11,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            OK
          </button>
        </div>
      )}

      {/* Clear button */}
      {value && !readOnly && (
        <button
          type="button"
          onClick={() => {
            setDraftUrl(null);
            onChange("");
          }}
          style={{
            marginTop: 6,
            width: "100%",
            padding: "5px 0",
            borderRadius: 6,
            border: "1px solid #fee2e2",
            background: "#fef2f2",
            color: "#ef4444",
            fontSize: 11,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          🗑 Hapus Gambar
        </button>
      )}

      {/* Error */}
      {error && (
        <p style={{ marginTop: 6, fontSize: 11, color: "#ef4444", fontWeight: 600 }}>
          ⚠ {error}
        </p>
      )}

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}

export default ImageUploadField;
