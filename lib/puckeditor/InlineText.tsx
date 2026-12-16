"use client";

import React, { useRef, useEffect } from "react";
import { createUsePuck } from "@puckeditor/core";
import { useEditorContext } from "./EditorContext";

const usePuck = createUsePuck();

interface PuckContentItem {
  id?: string;
  props?: Record<string, unknown> & { id?: string };
  [key: string]: unknown;
}

type PuckZones = Record<string, PuckContentItem[]>;

interface PuckDataShape {
  content?: PuckContentItem[];
  zones?: PuckZones;
  [key: string]: unknown;
}

interface InlineTextProps {
  id?: string;
  propName: string;
  value: string;
  onChange?: (newValue: string) => void;
  tag?: React.ElementType;
  className?: string;
  style?: React.CSSProperties;
  placeholder?: string;
  multiline?: boolean;
  children?: React.ReactNode;
}

function updateItemInArray(
  items: PuckContentItem[],
  targetId: string,
  propName: string,
  newValue: string
): PuckContentItem[] {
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
      const propsCopy: Record<string, unknown> = { ...updatedItem.props };
      let changed = false;
      for (const key of Object.keys(updatedItem.props)) {
        const fieldVal = updatedItem.props[key];
        if (Array.isArray(fieldVal)) {
          const newArray = updateItemInArray(
            fieldVal as PuckContentItem[],
            targetId,
            propName,
            newValue
          );
          if (newArray !== fieldVal) {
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

function updateItemInZones(
  zones: PuckZones | undefined,
  targetId: string,
  propName: string,
  newValue: string
): PuckZones | undefined {
  if (!zones) return zones;
  const newZones: PuckZones = {};
  let changed = false;
  for (const zoneKey of Object.keys(zones)) {
    const updatedArray = updateItemInArray(zones[zoneKey], targetId, propName, newValue);
    newZones[zoneKey] = updatedArray;
    if (updatedArray !== zones[zoneKey]) changed = true;
  }
  return changed ? newZones : zones;
}

class InlineTextErrorBoundary extends React.Component<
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

function EditableInlineText({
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
  const dispatch = usePuck((s) => s.dispatch);
  const selectedTargetId = usePuck((s) => {
    if (id) return undefined;
    const selected = s.selectedItem as { props?: { id?: string }; id?: string } | null | undefined;
    const selector = s.appState?.ui?.itemSelector as { id?: string } | null | undefined;
    return selected?.props?.id || selected?.id || selector?.id;
  });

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

  const handleBlur = (e: React.FocusEvent<HTMLElement>) => {
    const newText = e.currentTarget.innerText.trim();

    if (onChange) {
      onChange(newText);
    }

    if (targetId && propName && dispatch) {
      dispatch({
        type: "setData",
        data: (prevData: PuckDataShape) => {
          if (!prevData) return prevData;
          const updatedContent = updateItemInArray(
            prevData.content || [],
            targetId,
            propName,
            newText
          );
          const updatedZones = updateItemInZones(prevData.zones, targetId, propName, newText);

          return {
            ...prevData,
            content: updatedContent,
            zones: updatedZones,
          };
        },
      } as Parameters<typeof dispatch>[0]);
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

  return React.createElement(
    Tag,
    {
      ref: elementRef,
      contentEditable: true,
      suppressContentEditableWarning: true,
      className: `${className} outline-none transition-all cursor-text rounded hover:ring-2 hover:ring-emerald-400 focus:ring-2 focus:ring-emerald-500 focus:bg-emerald-500/10 focus:px-1`,
      style: {
        ...style,
        minWidth: "1ch",
        position: style?.position || "relative",
        zIndex: style?.zIndex || 20,
        pointerEvents: "auto",
        display: style?.display || (Tag === "span" ? "inline" : undefined),
      },
      onPointerDown: (e: React.PointerEvent) => e.stopPropagation(),
      onMouseDown: handleMouseDown,
      onClick: handleClick,
      onBlur: handleBlur,
      onKeyDown: handleKeyDown,
      onKeyUp: (e: React.KeyboardEvent) => {
        e.stopPropagation();
        if (e.nativeEvent) e.nativeEvent.stopImmediatePropagation();
      },
      "data-placeholder": placeholder,
    },
    value || ""
  );
}

export function InlineText(props: InlineTextProps) {
  const { isEditing } = useEditorContext();
  const { tag: Tag = "span", className = "", style, value = "" } = props;

  const staticFallback = (
    <Tag className={className} style={style}>
      {value || ""}
    </Tag>
  );

  if (!isEditing) {
    return staticFallback;
  }

  return (
    <InlineTextErrorBoundary fallback={staticFallback}>
      <EditableInlineText {...props} />
    </InlineTextErrorBoundary>
  );
}

export default InlineText;
