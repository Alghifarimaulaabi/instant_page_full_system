"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { Data } from "@puckeditor/core";
import { getDefaultColors } from "@/lib/puckeditor/config";
import type { SaveStatus } from "../types";

interface UseEditorSaveParams {
  siteId: string;
  initialTitle: string;
  initialData: Data;
  initialStatus: string;
  initialThemeOverrides?: any;
  layoutId?: string;
  onSaveCompleted?: (updatedSite: any) => void;
}

export function useEditorSave({
  siteId,
  initialTitle,
  initialData,
  initialStatus,
  initialThemeOverrides,
  layoutId,
  onSaveCompleted,
}: UseEditorSaveParams) {
  const [title, setTitle] = useState(initialTitle);
  const [data, setData] = useState<Data>(() => {
    const raw =
      initialData && (initialData as any).content
        ? initialData
        : { content: [], root: { props: { title: initialTitle } } };

    const defaults = getDefaultColors(layoutId);
    const existingProps: any = (raw.root?.props as any) || {};

    return {
      ...raw,
      root: {
        ...raw.root,
        props: {
          title: existingProps.title || initialTitle || "Instant Page",
          primaryColor:
            existingProps.primaryColor ||
            initialThemeOverrides?.primary ||
            defaults.primary,
          secondaryColor:
            existingProps.secondaryColor ||
            initialThemeOverrides?.secondary ||
            defaults.secondary,
          bgColor:
            existingProps.bgColor ||
            existingProps.backgroundColor ||
            initialThemeOverrides?.background ||
            defaults.background,
          textColor:
            existingProps.textColor ||
            existingProps.text ||
            initialThemeOverrides?.heading ||
            initialThemeOverrides?.text ||
            defaults.text,
          bodyTextColor:
            existingProps.bodyTextColor ||
            existingProps.bodyColor ||
            existingProps.paragraphColor ||
            initialThemeOverrides?.bodyText ||
            initialThemeOverrides?.bodyTextColor ||
            defaults.bodyText,
          ...existingProps,
        },
      },
    };
  });

  const [status, setStatus] = useState(initialStatus || "draft");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isFirstRenderRef = useRef(true);

  const saveToDatabase = useCallback(
    async (currentData: Data, currentTitle: string, extraData?: Record<string, any>) => {
      setSaveStatus("saving");
      setErrorMessage(null);

      const rootProps = currentData.root?.props as any;
      const themeOverridesToSave = {
        ...(initialThemeOverrides || {}),
        primary: rootProps?.primaryColor || initialThemeOverrides?.primary,
        secondary: rootProps?.secondaryColor || initialThemeOverrides?.secondary,
        background:
          rootProps?.bgColor ||
          rootProps?.backgroundColor ||
          initialThemeOverrides?.background,
        text: rootProps?.textColor || rootProps?.text || initialThemeOverrides?.text,
        heading: rootProps?.textColor || rootProps?.text || initialThemeOverrides?.heading || initialThemeOverrides?.text,
        bodyText: rootProps?.bodyTextColor || rootProps?.bodyColor || rootProps?.paragraphColor || initialThemeOverrides?.bodyText,
      };

      try {
        const res = await fetch(`/api/sites/${siteId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: currentTitle,
            draftData: currentData,
            themeOverrides: themeOverridesToSave,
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
    [siteId, initialThemeOverrides, onSaveCompleted]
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

  useEffect(() => {
    return () => {
      if (saveTimerRef.current) {
        clearTimeout(saveTimerRef.current);
      }
    };
  }, []);

  return {
    title,
    setTitle,
    data,
    setData,
    status,
    setStatus,
    saveStatus,
    setSaveStatus,
    errorMessage,
    handlePuckChange,
    handleTitleChange,
    handleManualSave,
    saveToDatabase,
  };
}
