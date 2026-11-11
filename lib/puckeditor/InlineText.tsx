"use client";

import React, { useRef, useEffect } from "react";
import { createUsePuck } from "@puckeditor/core";

const usePuck = createUsePuck();

interface InlineTextProps {
  id?: string;
  propName: string;
  value: string;
  onChange?: (newValue: string) => void;
  tag?: any;
  className?: string;
  style?: React.CSSProperties;
  placeholder?: string;
  multiline?: boolean;
  children?: React.ReactNode;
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
  let dispatch: ((action: any) => void) | null = null;
  let selectedTargetId: string | undefined;
  try {
    dispatch = usePuck((s) => s.dispatch);
    selectedTargetId = usePuck((s) => {
      if (id) return undefined;
      const selected = s.selectedItem as { props?: { id?: string }; id?: string } | null | undefined;
      const selector = s.appState?.ui?.itemSelector as { id?: string } | null | undefined;
      return selected?.props?.id || selected?.id || selector?.id;
    });
  } catch {
    dispatch = null;
    selectedTargetId = undefined;
  }

  const isEditing = Boolean(dispatch);
  const elementRef = useRef<HTMLElement | null>(null);

  // Resolve target ID from explicit prop, selected item, or itemSelector
  const targetId = id || selectedTargetId;

  // Sync element content when value changes from outside (e.g. sidebar prop change)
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

    if (targetId && propName && dispatch) {
      dispatch({
        type: "setData",
        data: (prevData: any) => {
          if (!prevData) return prevData;
          const updatedContent = updateItemInArray(prevData.content || [], targetId, propName, newText);
          const updatedZones = updateItemInZones(prevData.zones, targetId, propName, newText);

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
    // Crucial: Stop keydown event propagation so Puck's hotkeys (e.g. Backspace to delete component) aren't triggered
    e.stopPropagation();
    if (e.nativeEvent) {
      e.nativeEvent.stopImmediatePropagation();
    }

    if (!multiline && e.key === "Enter") {
      e.preventDefault();
      e.currentTarget.blur();
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLElement>) => {
    // Prevent default navigation when editing text inside <a> links or buttons
    e.preventDefault();
    e.stopPropagation();
    if (elementRef.current && document.activeElement !== elementRef.current) {
      elementRef.current.focus();
    }
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLElement>) => {
    e.stopPropagation();
  };

  return (
    <Tag
      ref={elementRef as any}
      contentEditable
      suppressContentEditableWarning
      className={`${className} outline-none transition-all cursor-text rounded hover:ring-2 hover:ring-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:bg-emerald-500/10 focus:px-1`}
      style={{
        ...style,
        minWidth: "1ch",
        position: style?.position || "relative",
        zIndex: style?.zIndex || 20,
        pointerEvents: "auto",
        display: style?.display || (Tag === "span" ? "inline" : undefined),
      }}
      onPointerDown={(e: React.PointerEvent) => e.stopPropagation()}
      onMouseDown={handleMouseDown}
      onClick={handleClick}
      onBlur={handleBlur}
      onKeyDown={handleKeyDown}
      onKeyUp={(e: React.KeyboardEvent) => {
        e.stopPropagation();
        if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
      }}
      data-placeholder={placeholder}
    >
      {value || ""}
    </Tag>
  );
}

export default InlineText;


