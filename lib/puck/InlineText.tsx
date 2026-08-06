"use client";

import React, { useRef, useEffect } from "react";
import { usePuck } from "@puckeditor/core";

interface InlineTextProps {
  id?: string;
  propName?: string;
  value: string;
  onChange?: (newValue: string) => void;
  tag?: any;
  className?: string;
  style?: React.CSSProperties;
  placeholder?: string;
  multiline?: boolean;
}

function updateItemInArray(items: any[], targetId: string, propName: string, newValue: string): any[] {
  if (!Array.isArray(items)) return items;
  return items.map((item) => {
    if (!item) return item;
    let updatedItem = item;

    if (item.props?.id === targetId || item.id === targetId) {
      updatedItem = {
        ...item,
        props: {
          ...(item.props || {}),
          [propName]: newValue,
        },
      };
    }

    if (updatedItem.props) {
      let propsCopy = { ...updatedItem.props };
      let changed = false;
      for (const key of Object.keys(updatedItem.props)) {
        if (Array.isArray(updatedItem.props[key])) {
          const newArray = updateItemInArray(updatedItem.props[key], targetId, propName, newValue);
          if (newArray !== updatedItem.props[key]) {
            propsCopy[key] = newArray;
            changed = true;
          }
        }
      }
      if (changed) {
        updatedItem = { ...updatedItem, props: propsCopy };
      }
    }

    return updatedItem;
  });
}

function updateItemInZones(zones: Record<string, any[]> | undefined, targetId: string, propName: string, newValue: string) {
  if (!zones) return zones;
  const newZones: Record<string, any[]> = {};
  let changed = false;
  for (const zoneKey of Object.keys(zones)) {
    const updatedArray = updateItemInArray(zones[zoneKey], targetId, propName, newValue);
    newZones[zoneKey] = updatedArray;
    if (updatedArray !== zones[zoneKey]) changed = true;
  }
  return changed ? newZones : zones;
}

export function InlineText({
  id,
  propName,
  value = "",
  onChange,
  tag: Tag = "span",
  className = "",
  style,
  placeholder = "Ketik teks...",
  multiline = false,
}: InlineTextProps) {
  let puck: any = null;
  try {
    puck = usePuck();
  } catch (err) {
    puck = null;
  }

  const isEditing = Boolean(puck?.appState);
  const elementRef = useRef<HTMLElement | null>(null);

  // Keep element content synced with prop value if not currently focused
  useEffect(() => {
    if (elementRef.current && document.activeElement !== elementRef.current) {
      if (elementRef.current.innerText !== value) {
        elementRef.current.innerText = value || "";
      }
    }
  }, [value]);

  if (!isEditing) {
    return (
      <Tag className={className} style={style}>
        {value || ""}
      </Tag>
    );
  }

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    const newText = e.currentTarget.innerText.trim();

    if (onChange) {
      onChange(newText);
    }

    if (id && propName && puck?.dispatch) {
      puck.dispatch({
        type: "setData",
        data: (prevData: any) => {
          if (!prevData) return prevData;
          const updatedContent = updateItemInArray(prevData.content || [], id, propName, newText);
          const updatedZones = updateItemInZones(prevData.zones, id, propName, newText);

          return {
            ...prevData,
            content: updatedContent,
            zones: updatedZones,
          };
        },
      });
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (!multiline && e.key === "Enter") {
      e.preventDefault();
      e.currentTarget.blur();
    }
  };

  return (
    <Tag
      ref={elementRef as any}
      contentEditable
      suppressContentEditableWarning
      className={`${className} outline-none transition-all cursor-text rounded hover:ring-2 hover:ring-emerald-400/60 focus:ring-2 focus:ring-emerald-500 focus:bg-emerald-500/10 focus:px-1`}
      style={{
        ...style,
        minWidth: "1ch",
        display: style?.display || (Tag === "span" ? "inline-block" : undefined),
      }}
      onPointerDown={(e: React.PointerEvent) => e.stopPropagation()}
      onClick={(e: React.MouseEvent) => e.stopPropagation()}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      data-placeholder={placeholder}
    >
      {value || ""}
    </Tag>
  );
}

export default InlineText;
