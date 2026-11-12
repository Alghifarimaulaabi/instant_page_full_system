"use client";

import React, { useRef, useState, useCallback, useEffect } from "react";
import { registerOverlayPortal, useGetPuck } from "@puckeditor/core";
import { useEditorContext } from "./EditorContext";
import { uploadImageFile } from "@/lib/upload-client";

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

export interface PuckContentItem {
  id?: string;
  type?: string;
  props?: Record<string, unknown> & { id?: string };
  [key: string]: unknown;
}

export type PuckZones = Record<string, PuckContentItem[]>;

interface PuckDataShape {
  content?: PuckContentItem[];
  zones?: PuckZones;
  [key: string]: unknown;
}

// ─── helpers ─────────────────────────────────────────────────────────────────

export function updateContentItem(
  items: PuckContentItem[],
  targetId: string,
  propName: string,
  newValue: string,
  arrayPropName?: string,
  arrayIndex?: number
): PuckContentItem[] {
  if (!Array.isArray(items)) return items;
  let listChanged = false;
  const nextItems = items.map((item) => {
    if (!item) return item;
    const itemId = item.props?.id || item.id;

    if (itemId === targetId) {
      listChanged = true;
      if (arrayPropName !== undefined && arrayIndex !== undefined) {
        // Update a value inside a nested array prop
        const existingArr = Array.isArray(item.props?.[arrayPropName])
          ? (item.props?.[arrayPropName] as Record<string, unknown>[])
          : [];
        const arr = [...existingArr];
        arr[arrayIndex] = { ...(arr[arrayIndex] || {}), [propName]: newValue };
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

    // Recurse into nested zones or child props
    if (item.props) {
      const propsCopy: Record<string, unknown> = { ...item.props };
      let changed = false;
      for (const key of Object.keys(item.props)) {
        const val = item.props[key];
        if (Array.isArray(val)) {
          const updated = updateContentItem(
            val as PuckContentItem[],
            targetId,
            propName,
            newValue,
            arrayPropName,
            arrayIndex
          );
          if (updated !== val) {
            propsCopy[key] = updated;
            changed = true;
          }
        }
      }
      if (changed) {
        listChanged = true;
        return { ...item, props: propsCopy };
      }
    }

    return item;
  });

  return listChanged ? nextItems : items;
}

export function updateZones(
  zones: PuckZones | undefined,
  targetId: string,
  propName: string,
  newValue: string,
  arrayPropName?: string,
  arrayIndex?: number
): PuckZones | undefined {
  if (!zones) return zones;
  const newZones: PuckZones = {};
  let changed = false;
  for (const zoneKey of Object.keys(zones)) {
    const updated = updateContentItem(
      zones[zoneKey],
      targetId,
      propName,
      newValue,
      arrayPropName,
      arrayIndex
    );
    newZones[zoneKey] = updated;
    if (updated !== zones[zoneKey]) changed = true;
  }
  return changed ? newZones : zones;
}

// ─── component ───────────────────────────────────────────────────────────────

interface InlineImageEditorProps extends InlineImageProps {
  ctxSiteId: string;
}

class InlineImageErrorBoundary extends React.Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function StaticInlineImage({
  src,
  alt = "",
  className = "",
  style,
}: Pick<InlineImageProps, "src" | "alt" | "className" | "style">) {
  if (!src) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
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

/**
 * Drop-in replacement for <img> inside Puck components.
 *
 * In editor mode: registers as a Puck overlay portal so clicks are never
 * swallowed by Puck's canvas pointer-events guard or drag handler, opens the
 * native file picker directly, uploads via Cloudinary direct signed upload (or
 * /api/uploads fallback), and updates Puck data. Also supports drag-and-drop.
 *
 * In public (non-editor) mode: renders a plain <img> tag with no overhead.
 */
export function InlineImage(props: InlineImageProps) {
  const { siteId: ctxSiteId, isEditing } = useEditorContext();

  if (!isEditing) {
    return (
      <StaticInlineImage
        src={props.src}
        alt={props.alt}
        className={props.className}
        style={props.style}
      />
    );
  }

  return (
    <InlineImageErrorBoundary
      fallback={
        <StaticInlineImage
          src={props.src}
          alt={props.alt}
          className={props.className}
          style={props.style}
        />
      }
    >
      <InlineImageEditor {...props} ctxSiteId={ctxSiteId} />
    </InlineImageErrorBoundary>
  );
}

function InlineImageEditor({
  id,
  propName,
  src,
  alt = "",
  className = "",
  style,
  arrayIndex,
  arrayPropName,
  ctxSiteId,
}: InlineImageEditorProps) {
  const getPuck = useGetPuck();

  const getSiteId = useCallback(() => {
    if (ctxSiteId) return ctxSiteId;
    if (typeof window !== "undefined") {
      const match = window.location.pathname.match(/\/editor\/([^\/]+)/);
      if (match) return match[1];
    }
    return "";
  }, [ctxSiteId]);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Register as an interactive Puck overlay portal so clicks & drag-drop work inside the editor iframe.
  useEffect(() => {
    if (!wrapperRef.current) return;
    return registerOverlayPortal(wrapperRef.current, { disableDrag: true });
  }, []);

  const doUpload = useCallback(
    async (file: File) => {
      if (!file || uploading) return;
      setUploading(true);
      try {
        const siteId = getSiteId();
        const uploaded = await uploadImageFile(file, siteId);
        const newUrl = uploaded.url;

        const puckApi = getPuck();
        const selectedItem = puckApi?.selectedItem as PuckContentItem | null | undefined;
        const targetId = id || selectedItem?.props?.id || selectedItem?.id;

        if (targetId && puckApi?.dispatch) {
          puckApi.dispatch({
            type: "setData",
            data: ((prevData: PuckDataShape) => {
              if (!prevData) return prevData;
              const updatedContent = updateContentItem(
                prevData.content || [],
                targetId,
                propName,
                newUrl,
                arrayPropName,
                arrayIndex
              );
              const updatedZones = updateZones(
                prevData.zones,
                targetId,
                propName,
                newUrl,
                arrayPropName,
                arrayIndex
              );
              return {
                ...prevData,
                content: updatedContent,
                zones: updatedZones,
              };
            }) as never,
          });
        }
      } catch (err: unknown) {
        console.error("InlineImage upload error:", err);
        const message =
          err instanceof Error ? err.message : "Terjadi kesalahan saat upload gambar";
        alert(message);
      } finally {
        setUploading(false);
      }
    },
    [id, propName, arrayPropName, arrayIndex, uploading, getSiteId, getPuck]
  );

  const handleClick = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();

      // Trigger file picker synchronously inside user click gesture so browsers never block it.
      fileInputRef.current?.click();

      // Sync Puck sidebar selection cleanly on next animation frame using valid ItemSelector.
      if (typeof requestAnimationFrame !== "undefined") {
        requestAnimationFrame(() => {
          try {
            const puckApi = getPuck();
            const selectedItem = puckApi?.selectedItem as PuckContentItem | null | undefined;
            const targetId = id || selectedItem?.props?.id || selectedItem?.id;
            if (puckApi && targetId) {
              const selector = puckApi.getSelectorForId(targetId);
              if (selector) {
                puckApi.dispatch({
                  type: "setUi",
                  ui: { itemSelector: selector },
                });
              }
            }
          } catch {}
        });
      }
    },
    [id, getPuck]
  );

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
      e.stopPropagation();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) doUpload(file);
    },
    [doUpload]
  );

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragging(false);
  };

  const hasExplicitPositionClass = /\b(absolute|fixed|sticky)\b/.test(className);
  const isInsetZero = /\binset-0\b/.test(className);
  const isFullWidth = isInsetZero || /\bw-full\b/.test(className) || style?.width === "100%";
  const isFullHeight = isInsetZero || /\bh-full\b/.test(className) || style?.height === "100%";
  const hasContainClass =
    /\bobject-contain\b/.test(className) ||
    /\b(hero-cat-image|hero-cat-img|reviews-dogs-img|dog-passion-img|dog-crown-img)\b/.test(className);
  const inferredObjectFit = style?.objectFit || (hasContainClass ? "contain" : "cover");
  const inferredObjectPosition =
    style?.objectPosition ||
    (/\bobject-top\b/.test(className)
      ? "top"
      : /\bobject-bottom\b/.test(className) || /\bhero-cat-image\b/.test(className)
      ? "bottom"
      : "center");
  const isCompact =
    /\brounded-full\b/.test(className) ||
    /\breviewer-avatar\b/.test(className) ||
    /\bw-(8|9|10|11|12|14|16)\b/.test(className) ||
    (typeof style?.width === "number" && style.width <= 80);

  const wrapperForwardedStyle: React.CSSProperties = { ...style };
  delete wrapperForwardedStyle.objectFit;
  delete wrapperForwardedStyle.objectPosition;

  return (
    <div
      ref={wrapperRef}
      data-puck-overlay-portal="true"
      className={`inline-image-wrapper ${className}`.trim()}
      style={{
        ...wrapperForwardedStyle,
        position: style?.position ?? (hasExplicitPositionClass ? undefined : "relative"),
        display: style?.display ?? (isFullWidth ? "block" : "inline-block"),
        width: isFullWidth ? "100%" : style?.width,
        height: isFullHeight ? "100%" : style?.height,
        maxWidth: style?.maxWidth ?? "100%",
        cursor: "pointer",
        pointerEvents: "auto",
        outline: dragging ? "2px dashed #3b82f6" : style?.outline,
      }}
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onClick={handleClick}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      title="Klik untuk mengganti gambar"
    >
      {/* Hidden native file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/jpg,image/webp,image/gif,image/svg+xml"
        onClick={(e) => e.stopPropagation()}
        style={{
          position: "fixed",
          left: "-9999px",
          top: 0,
          width: 1,
          height: 1,
          opacity: 0,
          pointerEvents: "none",
        }}
        onChange={handleFileChange}
      />

      {/* The actual image */}
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          style={{
            width: "100%",
            height: isFullHeight || style?.height ? "100%" : "auto",
            maxHeight: "inherit",
            minHeight: "inherit",
            borderRadius: "inherit",
            aspectRatio: "inherit",
            objectFit: inferredObjectFit,
            objectPosition: inferredObjectPosition,
            opacity: uploading ? 0.4 : dragging ? 0.6 : 1,
            transition: "opacity .2s, filter .2s",
            filter: dragging ? "brightness(0.7)" : undefined,
            display: "block",
          }}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          style={{
            width: "100%",
            height: "100%",
            minHeight: isCompact ? 40 : 120,
            borderRadius: "inherit",
            border: "2px dashed rgba(59,130,246,0.45)",
            background: "rgba(59,130,246,0.06)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "#3b82f6",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          {isCompact ? "+" : "Klik untuk upload gambar"}
        </div>
      )}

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
            borderRadius: style?.borderRadius ?? "inherit",
            cursor: "pointer",
          }}
          className="inline-image-overlay"
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: isCompact ? 0 : 4,
              opacity: 0,
              background: "rgba(0,0,0,0.65)",
              color: "#fff",
              padding: isCompact ? "6px" : "8px 14px",
              borderRadius: isCompact ? "9999px" : 10,
              fontSize: 13,
              fontWeight: 600,
              backdropFilter: "blur(4px)",
              boxShadow: "0 2px 8px rgba(0,0,0,0.25)",
              pointerEvents: "none",
              transition: "opacity .2s",
              whiteSpace: "nowrap",
            }}
            className="inline-image-badge"
          >
            {/* Camera icon */}
            <svg
              width={isCompact ? "14" : "20"}
              height={isCompact ? "14" : "20"}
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
            {!isCompact && <span>{dragging ? "Lepaskan untuk upload" : "Ganti Gambar"}</span>}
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
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(0,0,0,0.5)",
            borderRadius: style?.borderRadius ?? "inherit",
            gap: isCompact ? 0 : 8,
            color: "#fff",
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          <div
            style={{
              width: isCompact ? 18 : 28,
              height: isCompact ? 18 : 28,
              border: "3px solid rgba(255,255,255,0.4)",
              borderTopColor: "#fff",
              borderRadius: "50%",
              animation: "inlineImageSpin .7s linear infinite",
            }}
          />
          {!isCompact && <span>Mengunggah...</span>}
        </div>
      )}

      {/* CSS for hover reveal + spinner */}
      <style>{`
        .inline-image-wrapper:hover .inline-image-overlay {
          background: rgba(0,0,0,0.28) !important;
        }
        .inline-image-wrapper:hover .inline-image-badge {
          opacity: 1 !important;
        }
        @keyframes inlineImageSpin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}

export default InlineImage;
