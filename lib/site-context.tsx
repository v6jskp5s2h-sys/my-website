"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { BusinessData, createEmptyBusinessData } from "./types";

const STORAGE_KEY = "sitebuilder:business-data";

interface SiteContextValue {
  data: BusinessData;
  setData: (data: BusinessData) => void;
  updateData: (patch: Partial<BusinessData>) => void;
  hasGeneratedSite: boolean;
  markGenerated: () => void;
  resetSite: () => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

const GENERATED_KEY = "sitebuilder:generated";

export function SiteDataProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<BusinessData>(createEmptyBusinessData);
  const [hasGeneratedSite, setHasGeneratedSite] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        setDataState({ ...createEmptyBusinessData(), ...JSON.parse(raw) });
      }
      setHasGeneratedSite(window.localStorage.getItem(GENERATED_KEY) === "1");
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // storage may be unavailable (private mode, quota) - fail silently
    }
  }, [data, hydrated]);

  const value = useMemo<SiteContextValue>(
    () => ({
      data,
      setData: setDataState,
      updateData: (patch) => setDataState((prev) => ({ ...prev, ...patch })),
      hasGeneratedSite,
      markGenerated: () => {
        setHasGeneratedSite(true);
        try {
          window.localStorage.setItem(GENERATED_KEY, "1");
        } catch {
          // ignore
        }
      },
      resetSite: () => {
        setDataState(createEmptyBusinessData());
        setHasGeneratedSite(false);
        try {
          window.localStorage.removeItem(STORAGE_KEY);
          window.localStorage.removeItem(GENERATED_KEY);
        } catch {
          // ignore
        }
      },
    }),
    [data, hasGeneratedSite]
  );

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSiteData(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSiteData must be used within a SiteDataProvider");
  }
  return ctx;
}
