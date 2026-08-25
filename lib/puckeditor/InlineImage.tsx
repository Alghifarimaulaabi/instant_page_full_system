"use client";

import React, { useRef, useState, useCallback } from "react";
import { usePuck } from "@puckeditor/core";
import { useEditorContext } from "./EditorContext";

interface InlineImageProps {
  /** Component id (from Puck context) */
  id?: string;
  /** The prop name that holds the image URL (e.g. "imageUrl") */
  propName: string;
  /** Current image URL value */
  src: string;
  alt?: string;
  /** Extra class names forwarded to the <img> tag */
  className?: string;
  style?: React.CSSProperties;
  /** When the parent iterates an array and knows the item index, pass it here. */
  arrayIndex?: number;
  /** The prop name of the parent array (e.g. "doctors") */
  arrayPropName?: string;
}

// ─── helpers ─────────────────────────────────────────────────────────────────

function updateContentItem(
  items: any[],
  targetId: string,
  propName: string,
  newValue: string,
  arrayPropName?: string,
  arrayIndex?: number
): any[] {
  if (!Array.isArray(items)) return items;
  return items.map((item) => {
    if (!item) return item;
    const itemId = item.props?.id || item.id;

    if (itemId === targetId) {
      if (arrayPropName !== undefined && arrayIndex !== undefined) {
        // Update a value inside a nested array prop
        const arr: any[] = [...(item.props?.[arrayPropName] ?? [])];
        arr[arrayIndex] = { ...arr[arrayIndex], [propName]: newValue };
        return {
          ...item,
          props: { ...(item.props || {}), [arrayPropName]: arr },
        };
      }
      return {
        ...item,
        props: { ...(item.props || {}), [propName]: newValue },
      };
    }

    // Recurse into nested zones
    if (item.props) {
      let propsCopy = { ...item.props };
      let changed = false;
      for (const key of Object.keys(item.props)) {
        if (Array.isArray(item.props[key])) {
          const updated = updateContentItem(
            item.props[key],
            targetId,
            propName,
            newValue,
            arrayPropName,
            arrayIndex
          );
          if (updated !== item.props[key]) {
            propsCopy[key] = updated;
            changed = true;
          }
        }
      }
      if (changed) return { ...item, props: propsCopy };
    }

    return item;
  });
}

// ─── component ───────────────────────────────────────────────────────────────

/**
 * Drop-in replacement for <img> inside Puck components.
 *
 * In editor mode: wraps the image in a clickable overlay that opens a file
 * picker and uploads the chosen image to /api/uploads, then updates Puck data.
 * Also supports drag-and-drop onto the element.
 *
 * In public (non-editor) mode: renders a plain <img> tag with no overhead.
 */
export function InlineImage({
  id,
  propName,
  src,
  alt = "",
  className = "",
  style,
  arrayIndex,
  arrayPropName,
}: InlineImageProps) {
  // Try to consume Puck context; if not in editor just render static img
  let puck: any = null;
  try {
    puck = usePuck();
  } catch {
    puck = null;
  }

  const isEditing = Boolean(puck?.appState);
  const { siteId } = useEditorContext();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);

  const targetId =
    id ||
    puck?.id ||
    puck?.selectedItem?.props?.id ||
    puck?.selectedItem?.id ||
    puck?.appState?.ui?.itemSelector?.id;

  const doUpload = useCallback(
    async (file: File) => {
      if (!file || uploading) return;
      setUploading(true);
      try {
        const form = new FormData();
        form.append("file", file);
        if (siteId) form.append("siteId", siteId);

        const res = await fetch("/api/uploads", { method: "POST", body: form });
        const json = await res.json();

        if (!res.ok || !json.success) {
          alert(json.error?.message || "Upload gagal");
          return;
        }

        const newUrl: string = json.data.url;

        if (targetId && puck?.dispatch) {
          puck.dispatch({
            type: "setData",
            data: (prevData: any) => {
              const updatedContent = updateContentItem(
                prevData.content || [],
                targetId,
                propName,
                newUrl,
                arrayPropName,
                arrayIndex
              );
              return { ...prevData, content: updatedContent };
            },
          });
        }
      } catch (err) {
        console.error("InlineImage upload error:", err);
        alert("Terjadi kesalahan saat upload.");
      } finally {
        setUploading(false);
      }
    },
    [siteId, targetId, propName, arrayPropName, arrayIndex, puck, uploading]
  );

  const handleClick = useCallback(() => {
    if (!isEditing) return;
    fileInputRef.current?.click();
  }, [isEditing]);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) doUpload(file);
      e.target.value = "";
    },
    [doUpload]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) doUpload(file);
    },
    [doUpload]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (isEditing) setDragging(true);
  };

  const handleDragLeave = () => setDragging(false);

  if (!isEditing) {
    return (
      <img
        src={src}
        alt={alt}
        className={className}
        style={style}
        loading="lazy"
        decoding="async"
      />
    );
  }

  return (
    <div
      style={{
        position: "relative",
        display: "inline-block",
        cursor: "pointer",
        outline: dragging ? "2px dashed #3b82f6" : undefined,
        borderRadius: style?.borderRadius || 0,
      }}
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      {/* Hidden native file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
        style={{ display: "none" }}
        onChange={handleFileChange}
      />

      {/* The actual image */}
      <img
        src={src}
        alt={alt}
        className={className}
        style={{
          ...style,
          opacity: uploading ? 0.4 : dragging ? 0.6 : 1,
          transition: "opacity .2s, filter .2s",
          filter: dragging ? "brightness(0.7)" : undefined,
          display: "block",
        }}
        loading="lazy"
        decoding="async"
      />

      {/* Upload overlay badge */}
      {!uploading && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0)",
            transition: "background .2s",
            borderRadius: style?.borderRadius || 0,
          }}
          className="inline-image-overlay"
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              opacity: 0,
              background: "rgba(0,0,0,0.55)",
              color: "#fff",
              padding: "8px 14px",
              borderRadius: 10,
              fontSize: 13,
              fontWeight: 600,
              backdropFilter: "blur(4px)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
              pointerEvents: "none",
              transition: "opacity .2s",
            }}
            className="inline-image-badge"
          >
            {/* Camera icon */}
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
              <circle cx="12" cy="13" r="4" />
            </svg>
            <span>{dragging ? "Lepaskan untuk upload" : "Ganti Gambar"}</span>
          </div>
        </div>
      )}

      {/* Upload spinner */}
      {uploading && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.4)",
            borderRadius: style?.borderRadius || 0,
          }}
        >
          <div
            style={{
              width: 32,
              height: 32,
              border: "3px solid rgba(255,255,255,0.4)",
              borderTopColor: "#fff",
              borderRadius: "50%",
              animation: "spin .7s linear infinite",
            }}
          />
        </div>
      )}

      {/* CSS for hover reveal + spinner */}
      <style>{`
        .inline-image-overlay:hover {
          background: rgba(0,0,0,0.25) !important;
        }
        .inline-image-overlay:hover .inline-image-badge {
          opacity: 1 !important;
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default InlineImage;
