"use client";

import * as React from "react";
import { MAX_COMPARE_BIKES } from "@/lib/constants";
import { getTranslation, type Locale, type TranslationKey } from "@/lib/i18n";
import { toast } from "sonner";

const FAVOURITES_STORAGE_KEY = "jsr_favourites";
const COMPARE_STORAGE_KEY = "jsr_compare";
const RECENT_STORAGE_KEY = "jsr_recent_bikes";
const LOCALE_STORAGE_KEY = "jsr_locale";
const MAX_RECENT_BIKES = 6;

function safeParseIds(raw: string | null): string[] {
  if (!raw) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed.filter(
      (item): item is string => typeof item === "string" && item.length > 0
    );
  } catch {
    return [];
  }
}

function safeParseLocale(raw: string | null): Locale {
  return raw === "hi" ? "hi" : "en";
}

interface StoreSnapshot {
  favouriteIds: string[];
  compareIds: string[];
  recentIds: string[];
  locale: Locale;
  isHydrated: boolean;
}

const SERVER_SNAPSHOT: StoreSnapshot = {
  favouriteIds: [],
  compareIds: [],
  recentIds: [],
  locale: "en",
  isHydrated: false,
};

let clientSnapshotCache: StoreSnapshot | null = null;
const storeListeners = new Set<() => void>();

function readBrowserSnapshot(): StoreSnapshot {
  if (typeof window === "undefined") {
    return SERVER_SNAPSHOT;
  }
  return {
    favouriteIds: safeParseIds(window.localStorage.getItem(FAVOURITES_STORAGE_KEY)),
    compareIds: safeParseIds(window.localStorage.getItem(COMPARE_STORAGE_KEY)).slice(
      0,
      MAX_COMPARE_BIKES
    ),
    recentIds: safeParseIds(window.localStorage.getItem(RECENT_STORAGE_KEY)).slice(
      0,
      MAX_RECENT_BIKES
    ),
    locale: safeParseLocale(window.localStorage.getItem(LOCALE_STORAGE_KEY)),
    isHydrated: true,
  };
}

function getClientSnapshot(): StoreSnapshot {
  if (!clientSnapshotCache) {
    clientSnapshotCache = readBrowserSnapshot();
  }
  return clientSnapshotCache;
}

function getServerSnapshot(): StoreSnapshot {
  return SERVER_SNAPSHOT;
}

function emitSnapshot(next: StoreSnapshot): void {
  clientSnapshotCache = next;
  storeListeners.forEach((listener) => listener());
}

function subscribeStore(listener: () => void): () => void {
  storeListeners.add(listener);
  const handleStorage = (event: StorageEvent): void => {
    if (
      event.key === null ||
      event.key === FAVOURITES_STORAGE_KEY ||
      event.key === COMPARE_STORAGE_KEY ||
      event.key === RECENT_STORAGE_KEY ||
      event.key === LOCALE_STORAGE_KEY
    ) {
      emitSnapshot(readBrowserSnapshot());
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    storeListeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

export interface StorefrontContextValue {
  favouriteIds: string[];
  compareIds: string[];
  recentIds: string[];
  locale: Locale;
  isHydrated: boolean;
  isFavourite: (id: string) => boolean;
  isCompared: (id: string) => boolean;
  toggleFavourite: (id: string, label?: string) => void;
  toggleCompare: (id: string, label?: string) => void;
  recordRecentBike: (id: string) => void;
  clearFavourites: () => void;
  clearCompare: () => void;
  setLocale: (locale: Locale) => void;
  t: (key: TranslationKey) => string;
}

const StorefrontContext = React.createContext<StorefrontContextValue | null>(
  null
);

export function StorefrontProvider({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  const snapshot = React.useSyncExternalStore(
    subscribeStore,
    getClientSnapshot,
    getServerSnapshot
  );

  const { favouriteIds, compareIds, recentIds, locale, isHydrated } = snapshot;

  const isFavourite = React.useCallback(
    (id: string): boolean => favouriteIds.includes(id),
    [favouriteIds]
  );

  const isCompared = React.useCallback(
    (id: string): boolean => compareIds.includes(id),
    [compareIds]
  );

  const toggleFavourite = React.useCallback(
    (id: string, label?: string): void => {
      const current = getClientSnapshot();
      const exists = current.favouriteIds.includes(id);
      const next = exists
        ? current.favouriteIds.filter((item) => item !== id)
        : [...current.favouriteIds, id];
      try {
        window.localStorage.setItem(FAVOURITES_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      emitSnapshot({ ...current, favouriteIds: next });
      toast.success(
        exists
          ? `Removed ${label || "bike"} from saved list`
          : `Saved ${label || "bike"} to favourites`
      );
    },
    []
  );

  const toggleCompare = React.useCallback(
    (id: string, label?: string): void => {
      const current = getClientSnapshot();
      const exists = current.compareIds.includes(id);
      if (!exists && current.compareIds.length >= MAX_COMPARE_BIKES) {
        toast.warning(
          `You can compare up to ${MAX_COMPARE_BIKES} bikes at a time. Remove one first.`
        );
        return;
      }
      const next = exists
        ? current.compareIds.filter((item) => item !== id)
        : [...current.compareIds, id];
      try {
        window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage quota errors
      }
      emitSnapshot({ ...current, compareIds: next });
      toast.success(
        exists
          ? `Removed ${label || "bike"} from comparison`
          : `Added ${label || "bike"} to compare (${next.length}/${MAX_COMPARE_BIKES})`
      );
    },
    []
  );

  const recordRecentBike = React.useCallback((id: string): void => {
    if (!id) {
      return;
    }
    const current = getClientSnapshot();
    if (current.recentIds[0] === id) {
      return;
    }
    const next = [id, ...current.recentIds.filter((item) => item !== id)].slice(
      0,
      MAX_RECENT_BIKES
    );
    try {
      window.localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota errors
    }
    emitSnapshot({ ...current, recentIds: next });
  }, []);

  const clearFavourites = React.useCallback((): void => {
    const current = getClientSnapshot();
    try {
      window.localStorage.removeItem(FAVOURITES_STORAGE_KEY);
    } catch {
      // Ignore
    }
    emitSnapshot({ ...current, favouriteIds: [] });
    toast.success("Cleared saved bikes");
  }, []);

  const clearCompare = React.useCallback((): void => {
    const current = getClientSnapshot();
    try {
      window.localStorage.removeItem(COMPARE_STORAGE_KEY);
    } catch {
      // Ignore
    }
    emitSnapshot({ ...current, compareIds: [] });
    toast.success("Cleared comparison list");
  }, []);

  const setLocale = React.useCallback((nextLocale: Locale): void => {
    const current = getClientSnapshot();
    if (current.locale === nextLocale) {
      return;
    }
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore
    }
    emitSnapshot({ ...current, locale: nextLocale });
  }, []);

  const t = React.useCallback(
    (key: TranslationKey): string => getTranslation(locale, key),
    [locale]
  );

  const value = React.useMemo<StorefrontContextValue>(
    () => ({
      favouriteIds,
      compareIds,
      recentIds,
      locale,
      isHydrated,
      isFavourite,
      isCompared,
      toggleFavourite,
      toggleCompare,
      recordRecentBike,
      clearFavourites,
      clearCompare,
      setLocale,
      t,
    }),
    [
      favouriteIds,
      compareIds,
      recentIds,
      locale,
      isHydrated,
      isFavourite,
      isCompared,
      toggleFavourite,
      toggleCompare,
      recordRecentBike,
      clearFavourites,
      clearCompare,
      setLocale,
      t,
    ]
  );

  return (
    <StorefrontContext.Provider value={value}>
      {children}
    </StorefrontContext.Provider>
  );
}

export function useStorefront(): StorefrontContextValue {
  const ctx = React.useContext(StorefrontContext);
  if (!ctx) {
    throw new Error("useStorefront must be used inside StorefrontProvider");
  }
  return ctx;
}
