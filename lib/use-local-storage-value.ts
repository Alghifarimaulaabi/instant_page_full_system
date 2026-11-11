"use client";

import { useSyncExternalStore, useCallback } from "react";

const STORAGE_EVENT = "ip-storage-sync";

export function dispatchStorageSync(key: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent(STORAGE_EVENT, { detail: { key } }));
}

export function useSyncedLocalStorage(
  key: string,
  defaultValue: string
): [string, (nextValue: string | null) => void] {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const handleStorage = (e: Event) => {
        if (e instanceof StorageEvent) {
          if (e.key === null || e.key === key) onStoreChange();
          return;
        }
        const customDetail = (e as CustomEvent<{ key?: string }>).detail;
        if (!customDetail?.key || customDetail.key === key) {
          onStoreChange();
        }
      };

      window.addEventListener("storage", handleStorage);
      window.addEventListener(STORAGE_EVENT, handleStorage);
      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(STORAGE_EVENT, handleStorage);
      };
    },
    [key]
  );

  const getSnapshot = useCallback(() => {
    try {
      return window.localStorage.getItem(key) ?? defaultValue;
    } catch {
      return defaultValue;
    }
  }, [key, defaultValue]);

  const getServerSnapshot = useCallback(() => defaultValue, [defaultValue]);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setValue = useCallback(
    (nextValue: string | null) => {
      try {
        if (nextValue === null) {
          window.localStorage.removeItem(key);
        } else {
          window.localStorage.setItem(key, nextValue);
        }
      } catch {
        // Ignore storage write errors (e.g., private browsing quota)
      }
      dispatchStorageSync(key);
    },
    [key]
  );

  return [value, setValue];
}
