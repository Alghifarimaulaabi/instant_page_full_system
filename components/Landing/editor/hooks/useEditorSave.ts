"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { Data } from "@puckeditor/core";
import { getDefaultColors } from "@/lib/puckeditor/config";
import type { ThemeOverridesInput } from "@/lib/puckeditor/theme-utils";
import type { SaveStatus } from "../types";

interface RootThemeProps {
  title?: string;
  primaryColor?: string;
  secondaryColor?: string;
  bgColor?: string;
  backgroundColor?: string;
  textColor?: string;
  text?: string;
  bodyTextColor?: string;
  bodyColor?: string;
  paragraphColor?: string;
  [key: string]: unknown;
}

interface UseEditorSaveParams {
  siteId: string;
  initialTitle: string;
  initialData: Data;
  initialStatus: string;
  initialThemeOverrides?: ThemeOverridesInput | null;
  layoutId?: string;
  onSaveCompleted?: (updatedSite: Record<string, unknown>) => void;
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
      initialData && Array.isArray(initialData.content)
        ? initialData
        : { content: [], root: { props: { title: initialTitle } } };

    const defaults = getDefaultColors(layoutId);
    const existingProps: RootThemeProps =
      (raw.root?.props as RootThemeProps | undefined) || {};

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

  const [status, setStatusState] = useState(initialStatus || "draft");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const saveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isFirstRenderRef = useRef(true);
  const latestDataRef = useRef<Data>(data);
  const latestTitleRef = useRef<string>(title);
  const isDirtyRef = useRef(false);
  const statusVersionRef = useRef(0);
  const inFlightSaveRef = useRef<Promise<boolean> | null>(null);

  const setStatus = useCallback((nextStatus: string) => {
    statusVersionRef.current += 1;
    setStatusState(nextStatus);
  }, []);

  const saveToDatabase = useCallback(
    async (
      currentData: Data,
      currentTitle: string,
      extraData?: Record<string, unknown>
    ) => {
      const saveVersion = statusVersionRef.current;
      isDirtyRef.current = false;
      setSaveStatus("saving");
      setErrorMessage(null);

      const rootProps = currentData.root?.props as RootThemeProps | undefined;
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

      const requestPromise = (async (): Promise<boolean> => {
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
            const statusChangedExternally = statusVersionRef.current !== saveVersion;
            if (!statusChangedExternally && json.data?.status) {
              setStatusState(json.data.status);
            }
            if (onSaveCompleted) {
              if (statusChangedExternally && json.data && "status" in json.data) {
                const safeData = { ...json.data };
                delete safeData.status;
                onSaveCompleted(safeData);
              } else {
                onSaveCompleted(json.data);
              }
            }
            setTimeout(() => {
              setSaveStatus((prev) => (prev === "saved" ? "idle" : prev));
            }, 2500);
            return true;
          } else {
            isDirtyRef.current = true;
            setSaveStatus("error");
            setErrorMessage(json.error?.message || "Gagal menyimpan ke database");
            return false;
          }
        } catch (err) {
          console.error("Autosave error:", err);
          isDirtyRef.current = true;
          setSaveStatus("error");
          setErrorMessage("Kesalahan jaringan saat menyimpan");
          return false;
        }
      })();

      inFlightSaveRef.current = requestPromise;
      try {
        return await requestPromise;
      } finally {
        if (inFlightSaveRef.current === requestPromise) {
          inFlightSaveRef.current = null;
        }
      }
    },
    [siteId, initialThemeOverrides, onSaveCompleted]
  );

  const handlePuckChange = (newData: Data) => {
    setData(newData);
    latestDataRef.current = newData;

    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }

    isDirtyRef.current = true;
    setSaveStatus("saving");

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(() => {
      saveTimerRef.current = null;
      saveToDatabase(latestDataRef.current, latestTitleRef.current);
    }, 1000);
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTitle = e.target.value;
    setTitle(newTitle);
    latestTitleRef.current = newTitle;
    isDirtyRef.current = true;
    setSaveStatus("saving");

    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
    }

    saveTimerRef.current = setTimeout(() => {
      saveTimerRef.current = null;
      saveToDatabase(latestDataRef.current, latestTitleRef.current);
    }, 1000);
  };

  const handleManualSave = () => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }
    saveToDatabase(latestDataRef.current, latestTitleRef.current);
  };

  const flushPendingSave = useCallback(async (): Promise<boolean> => {
    if (saveTimerRef.current) {
      clearTimeout(saveTimerRef.current);
      saveTimerRef.current = null;
    }

    if (inFlightSaveRef.current) {
      const inFlightOk = await inFlightSaveRef.current;
      if (!inFlightOk && !isDirtyRef.current) {
        return false;
      }
    }

    if (isDirtyRef.current) {
      return await saveToDatabase(latestDataRef.current, latestTitleRef.current);
    }

    return true;
  }, [saveToDatabase]);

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
    flushPendingSave,
    saveToDatabase,
  };
}
