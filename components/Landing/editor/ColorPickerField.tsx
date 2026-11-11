"use client";

import React, { useState, useEffect, useRef } from "react";

export interface ColorPickerFieldProps {
  /** Current color value in HEX, e.g. #8BA88E */
  value?: string;
  /** Called by Puck when the color changes */
  onChange: (value: string) => void;
  /** Field label */
  label?: string;
  /** Field description/help text */
  description?: string;
  /** Default fallback color for reset action */
  defaultValue?: string;
  /** Color category to provide contextual presets */
  category?: "primary" | "secondary" | "background" | "text" | string;
  /** Field ID */
  id?: string;
  readOnly?: boolean;
}

const PRESETS_BY_CATEGORY: Record<string, { hex: string; name: string }[]> = {
  primary: [
    { hex: "#8BA88E", name: "Sage Green" },
    { hex: "#10B981", name: "Emerald" },
    { hex: "#0D9488", name: "Teal" },
    { hex: "#2563EB", name: "Royal Blue" },
    { hex: "#0284C7", name: "Sky Blue" },
    { hex: "#DF9B2D", name: "Warm Gold" },
    { hex: "#E5983B", name: "Warm Orange" },
    { hex: "#E11D48", name: "Rose Red" },
    { hex: "#7C3AED", name: "Violet" },
    { hex: "#1E293B", name: "Slate Navy" },
  ],
  secondary: [
    { hex: "#CD8560", name: "Terracotta" },
    { hex: "#F9EED9", name: "Cream Light" },
    { hex: "#F7AE52", name: "Amber Peach" },
    { hex: "#A7BCA7", name: "Soft Sage" },
    { hex: "#BAE6FD", name: "Soft Sky" },
    { hex: "#FED7AA", name: "Warm Peach" },
    { hex: "#FECDD3", name: "Soft Rose" },
    { hex: "#DDD6FE", name: "Soft Violet" },
    { hex: "#E2E8F0", name: "Slate Light" },
    { hex: "#64748B", name: "Muted Slate" },
  ],
  background: [
    { hex: "#FAF8F5", name: "Cream Warm" },
    { hex: "#FAF7F2", name: "Warm White" },
    { hex: "#F5F5F5", name: "Clean Gray" },
    { hex: "#FFFFFF", name: "Pure White" },
    { hex: "#F8FAFC", name: "Slate White" },
    { hex: "#F0FDF4", name: "Mint Tint" },
    { hex: "#F0F9FF", name: "Sky Tint" },
    { hex: "#FFFBEB", name: "Amber Tint" },
    { hex: "#FFF1F2", name: "Rose Tint" },
    { hex: "#18181B", name: "Dark Obsidian" },
  ],
  text: [
    { hex: "#2C2C2C", name: "Charcoal" },
    { hex: "#111111", name: "Deep Black" },
    { hex: "#1E293B", name: "Dark Slate" },
    { hex: "#3D2A24", name: "Espresso" },
    { hex: "#374151", name: "Cool Charcoal" },
    { hex: "#4B5563", name: "Muted Gray" },
    { hex: "#064E3B", name: "Deep Forest" },
    { hex: "#1E1B4B", name: "Deep Indigo" },
    { hex: "#7E6E67", name: "Muted Warm" },
    { hex: "#FFFFFF", name: "Pure White" },
  ],
};

/**
 * Strict 6-digit hex parser used during live typing so 3-digit intermediate
 * inputs (e.g. while backspacing "#8BA88E" -> "#8BA") are NEVER auto-expanded
 * back to 6 digits before the user finishes editing.
 */
export function parseFullHexColor(input: string): string | null {
  let clean = input.trim();
  if (!clean.startsWith("#")) {
    clean = "#" + clean;
  }
  if (/^#[0-9A-Fa-f]{6}$/.test(clean)) {
    return clean.toUpperCase();
  }
  return null;
}

/**
 * Full hex normalizer used when committing on blur / Enter (supports #RGB shorthand).
 */
export function normalizeHex(input: string): string | null {
  const full = parseFullHexColor(input);
  if (full) return full;

  let clean = input.trim();
  if (!clean.startsWith("#")) {
    clean = "#" + clean;
  }
  if (/^#[0-9A-Fa-f]{3}$/.test(clean)) {
    const r = clean[1];
    const g = clean[2];
    const b = clean[3];
    return `#${r}${r}${g}${g}${b}${b}`.toUpperCase();
  }
  return null;
}

export function ColorPickerField({
  value,
  onChange,
  label,
  description,
  defaultValue = "#8BA88E",
  category = "primary",
  id,
  readOnly = false,
}: ColorPickerFieldProps) {
  const currentColor = normalizeHex(value || "") || defaultValue;
  const [localInput, setLocalInput] = useState(value || currentColor);
  const colorInputRef = useRef<HTMLInputElement>(null);
  const isFocusedRef = useRef(false);

  useEffect(() => {
    // Do not overwrite user's active typing/backspacing while the hex input is focused
    if (isFocusedRef.current) return;
    if (value !== undefined) {
      setLocalInput(value || defaultValue);
    }
  }, [value, defaultValue]);

  const handleNativePickerChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const nextVal = e.target.value.toUpperCase();
    setLocalInput(nextVal);
    onChange(nextVal);
  };

  const handleTextInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const raw = e.target.value;
    setLocalInput(raw);
    // Only commit live when a full 6-digit hex code is entered so deleting/typing past 3 digits works freely
    const validFull = parseFullHexColor(raw);
    if (validFull) {
      onChange(validFull);
    }
  };

  const handleTextInputBlur = () => {
    isFocusedRef.current = false;
    const valid = normalizeHex(localInput);
    if (valid) {
      setLocalInput(valid);
      if (valid !== (value || "").toUpperCase()) {
        onChange(valid);
      }
    } else {
      // Revert to current valid value
      setLocalInput(currentColor);
    }
  };

  const handleTextInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Prevent Puck canvas keyboard shortcuts (Backspace/Delete) from deleting components while editing hex code
    e.stopPropagation();
    if (e.key === "Enter") {
      e.preventDefault();
      const valid = normalizeHex(localInput);
      if (valid) {
        setLocalInput(valid);
        onChange(valid);
      }
      e.currentTarget.blur();
    }
  };

  const handleSelectPreset = (hex: string) => {
    if (readOnly) return;
    isFocusedRef.current = false;
    setLocalInput(hex);
    onChange(hex);
  };

  const handleReset = () => {
    if (readOnly || !defaultValue) return;
    isFocusedRef.current = false;
    setLocalInput(defaultValue);
    onChange(defaultValue);
  };

  const presets =
    PRESETS_BY_CATEGORY[category] || PRESETS_BY_CATEGORY.primary;
  const isDifferentFromDefault =
    Boolean(defaultValue) &&
    currentColor.toUpperCase() !== defaultValue.toUpperCase();

  return (
    <div
      style={{
        padding: "10px 0",
        borderBottom: "1px solid #f1f5f9",
      }}
    >
      {/* Header: Label & Reset */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 6,
        }}
      >
        <label
          htmlFor={id}
          style={{
            fontSize: 12,
            fontWeight: 700,
            color: "#334155",
            letterSpacing: "0.01em",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          {label || "Warna"}
        </label>

        {isDifferentFromDefault && !readOnly && (
          <button
            type="button"
            onClick={handleReset}
            title={`Reset ke default (${defaultValue})`}
            style={{
              fontSize: 10,
              fontWeight: 600,
              color: "#64748b",
              background: "#f1f5f9",
              border: "none",
              borderRadius: 4,
              padding: "2px 6px",
              cursor: "pointer",
              transition: "all 0.15s ease",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#e2e8f0";
              e.currentTarget.style.color = "#0f172a";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#f1f5f9";
              e.currentTarget.style.color = "#64748b";
            }}
          >
            ↺ Reset
          </button>
        )}
      </div>

      {/* Description text */}
      {description && (
        <p
          style={{
            fontSize: 11,
            color: "#64748b",
            margin: "0 0 8px 0",
            lineHeight: 1.4,
          }}
        >
          {description}
        </p>
      )}

      {/* Main Interactive Controls: Swatch + Native Picker + Hex Input */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 8,
        }}
      >
        {/* Color Swatch Trigger */}
        <div
          onClick={() => {
            if (!readOnly && colorInputRef.current) {
              colorInputRef.current.click();
            }
          }}
          title="Klik untuk memilih warna"
          style={{
            position: "relative",
            width: 36,
            height: 36,
            borderRadius: 8,
            backgroundColor: currentColor,
            border: "2px solid #e2e8f0",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
            cursor: readOnly ? "default" : "pointer",
            flexShrink: 0,
            overflow: "hidden",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "transform 0.15s ease, box-shadow 0.15s ease",
          }}
          onMouseEnter={(e) => {
            if (!readOnly) {
              e.currentTarget.style.transform = "scale(1.05)";
              e.currentTarget.style.boxShadow = "0 2px 6px rgba(0,0,0,0.15)";
            }
          }}
          onMouseLeave={(e) => {
            if (!readOnly) {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow = "0 1px 3px rgba(0,0,0,0.1)";
            }
          }}
        >
          {/* Hidden native color input */}
          <input
            ref={colorInputRef}
            type="color"
            value={/^#[0-9A-Fa-f]{6}$/.test(currentColor) ? currentColor : "#8BA88E"}
            onChange={handleNativePickerChange}
            disabled={readOnly}
            style={{
              position: "absolute",
              top: -10,
              left: -10,
              width: 60,
              height: 60,
              opacity: 0,
              cursor: "pointer",
            }}
          />
        </div>

        {/* Hex Text Input */}
        <div style={{ position: "relative", flex: 1 }}>
          <input
            id={id}
            type="text"
            value={localInput}
            onChange={handleTextInputChange}
            onBlur={handleTextInputBlur}
            onKeyDown={handleTextInputKeyDown}
            onKeyUp={(e) => e.stopPropagation()}
            disabled={readOnly}
            placeholder="#HEX"
            maxLength={7}
            spellCheck={false}
            autoComplete="off"
            style={{
              width: "100%",
              height: 36,
              padding: "0 10px",
              fontFamily: "monospace",
              fontSize: 12,
              fontWeight: 600,
              color: "#1e293b",
              backgroundColor: readOnly ? "#f8fafc" : "#ffffff",
              border: "1px solid #cbd5e1",
              borderRadius: 8,
              outline: "none",
              boxSizing: "border-box",
              transition: "border-color 0.15s ease, box-shadow 0.15s ease",
            }}
            onFocus={(e) => {
              isFocusedRef.current = true;
              if (!readOnly) {
                e.target.style.borderColor = "#3b82f6";
                e.target.style.boxShadow = "0 0 0 2px rgba(59, 130, 246, 0.15)";
              }
            }}
            onBlurCapture={(e) => {
              e.target.style.borderColor = "#cbd5e1";
              e.target.style.boxShadow = "none";
            }}
          />
        </div>
      </div>

      {/* Quick Swatches Palette */}
      <div style={{ marginTop: 6 }}>
        <div
          style={{
            fontSize: 10,
            fontWeight: 600,
            color: "#94a3b8",
            marginBottom: 4,
            textTransform: "uppercase",
            letterSpacing: "0.03em",
          }}
        >
          Preset Cepat
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(10, 1fr)",
            gap: 4,
          }}
        >
          {presets.map((p) => {
            const isSelected =
              currentColor.toUpperCase() === p.hex.toUpperCase();
            return (
              <button
                key={p.hex}
                type="button"
                onClick={() => handleSelectPreset(p.hex)}
                disabled={readOnly}
                title={`${p.name} (${p.hex})`}
                style={{
                  width: "100%",
                  aspectRatio: "1",
                  borderRadius: 4,
                  backgroundColor: p.hex,
                  border: isSelected
                    ? "2px solid #0f172a"
                    : "1px solid rgba(0,0,0,0.12)",
                  boxShadow: isSelected ? "0 0 0 1px #ffffff" : "none",
                  cursor: readOnly ? "default" : "pointer",
                  padding: 0,
                  transition: "transform 0.1s ease",
                }}
                onMouseEnter={(e) => {
                  if (!readOnly) e.currentTarget.style.transform = "scale(1.15)";
                }}
                onMouseLeave={(e) => {
                  if (!readOnly) e.currentTarget.style.transform = "scale(1)";
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ColorPickerField;
