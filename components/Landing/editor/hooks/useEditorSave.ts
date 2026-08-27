"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { Data } from "@puckeditor/core";
import type { SaveStatus } from "../types";

interface UseEditorSaveParams {
  siteId: string;
  initialTitle: string;
  initialData: Data;
  initialStatus: string;
  onSaveCompleted?: (updatedSite: any) => void;
}

export function useEditorSave({
  siteId,
  initialTitle,
  initialData,
  initialStatus,
  onSaveCompleted,
}: UseEditorSaveParams) {
  const [title, setTitle] = useState(initialTitle);
  const [data, setData] = useState<Data>(
    initialData && (initialData as any).content
      ? initialData
      : { content: [], root: { props: { title: initialTitle } } }
  );
  const [status, setStatus] = useState(initialStatus || "draft");
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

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
