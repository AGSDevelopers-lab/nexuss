"use client";

import {
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";

interface CacheEntry {
  raw: string | null;
  value: unknown;
}

const snapshotCache = new Map<string, CacheEntry>();
const STORAGE_SYNC_EVENT = "nexuss:local-storage-sync";

export function usePersistedState<T>(
  key: string,
  fallback: T,
  validate?: (value: unknown) => value is T,
): [T, (updater: T | ((current: T) => T)) => void] {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      if (typeof window === "undefined") {
        return () => {};
      }

      const handleStorage = (event: StorageEvent) => {
        if (event.key === null || event.key === key) {
          onStoreChange();
        }
      };

      const handleCustom = (event: Event) => {
        const custom = event as CustomEvent<{ key?: string }>;
        if (!custom.detail?.key || custom.detail.key === key) {
          onStoreChange();
        }
      };

      window.addEventListener("storage", handleStorage);
      window.addEventListener(STORAGE_SYNC_EVENT, handleCustom);

      return () => {
        window.removeEventListener("storage", handleStorage);
        window.removeEventListener(STORAGE_SYNC_EVENT, handleCustom);
      };
    },
    [key],
  );

  const getSnapshot = useCallback((): T => {
    if (typeof window === "undefined") {
      return fallback;
    }

    let raw: string | null = null;
    try {
      raw = window.localStorage.getItem(key);
    } catch {
      return fallback;
    }

    const cached = snapshotCache.get(key);
    if (raw === null) {
      if (cached && cached.raw === null) {
        return cached.value as T;
      }
      snapshotCache.set(key, { raw: null, value: fallback });
      return fallback;
    }

    if (cached && cached.raw === raw) {
      return cached.value as T;
    }

    try {
      const parsed = JSON.parse(raw) as unknown;
      if (validate && !validate(parsed)) {
        snapshotCache.set(key, { raw, value: fallback });
        return fallback;
      }
      snapshotCache.set(key, { raw, value: parsed });
      return parsed as T;
    } catch {
      snapshotCache.set(key, { raw, value: fallback });
      return fallback;
    }
  }, [key, fallback, validate]);

  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  const state = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );

  const setState = useCallback(
    (updater: T | ((current: T) => T)) => {
      const current = getSnapshot();
      const nextValue =
        typeof updater === "function"
          ? (updater as (prev: T) => T)(current)
          : updater;
      const serialized = JSON.stringify(nextValue);

      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(key, serialized);
        } catch {
          // Ignore storage quota / privacy mode write failures
        }
        snapshotCache.set(key, { raw: serialized, value: nextValue });
        window.dispatchEvent(
          new CustomEvent(STORAGE_SYNC_EVENT, { detail: { key } }),
        );
      } else {
        snapshotCache.set(key, { raw: serialized, value: nextValue });
      }
    },
    [key, getSnapshot],
  );

  return useMemo(() => [state, setState], [state, setState]);
}
