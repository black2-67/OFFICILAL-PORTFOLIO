"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { CheckCircle2, Info, AlertCircle, X } from "lucide-react";
import {
  DEFAULT_PORTFOLIO_DATA,
  type PortfolioSettings,
} from "./portfolio-data";
import {
  clearLocalPortfolioCache,
  isSupabaseConfigured,
  loadPortfolioSettings,
  savePortfolioSettings,
} from "./supabase";

interface ToastItem {
  id: number;
  message: string;
  tone: "success" | "info" | "error";
}

interface PortfolioContextValue {
  data: PortfolioSettings;
  isHydrated: boolean;
  source: "supabase" | "local" | "default";
  supabaseReady: boolean;
  saveData: (
    next: PortfolioSettings
  ) => Promise<{ ok: boolean; mode: "supabase" | "local"; message: string }>;
  resetData: () => Promise<void>;
  notify: (message: string, tone?: "success" | "info" | "error") => void;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<PortfolioSettings>(DEFAULT_PORTFOLIO_DATA);
  const [source, setSource] = useState<"supabase" | "local" | "default">("default");
  const [isHydrated, setIsHydrated] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const supabaseReady = isSupabaseConfigured();

  const notify = useCallback(
    (message: string, tone: "success" | "info" | "error" = "success") => {
      const id = Date.now() + Math.floor(Math.random() * 1000);
      setToasts((prev) => [...prev, { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((prev) => prev.filter((item) => item.id !== id));
      }, 4200);
    },
    []
  );

  useEffect(() => {
    let mounted = true;
    loadPortfolioSettings().then((res) => {
      if (!mounted) return;
      setData(res.data);
      setSource(res.source);
      setIsHydrated(true);
    });
    return () => {
      mounted = false;
    };
  }, []);

  const saveData = useCallback(
    async (next: PortfolioSettings) => {
      setData(next);
      const result = await savePortfolioSettings(next);
      setSource(result.mode);
      notify(result.message, result.mode === "supabase" ? "success" : "info");
      return result;
    },
    [notify]
  );

  const resetData = useCallback(async () => {
    await clearLocalPortfolioCache();
    setData(DEFAULT_PORTFOLIO_DATA);
    const result = await savePortfolioSettings(DEFAULT_PORTFOLIO_DATA);
    setSource(result.mode === "supabase" ? "supabase" : "default");
    notify(
      result.mode === "supabase"
        ? "Reset to defaults in Supabase"
        : "Reset to defaults on this device",
      "info"
    );
  }, [notify]);

  return (
    <PortfolioContext.Provider
      value={{
        data,
        isHydrated,
        source,
        supabaseReady,
        saveData,
        resetData,
        notify,
      }}
    >
      {children}

      {/* Global Toast Container */}
      <div
        aria-live="polite"
        className="fixed bottom-5 right-5 z-[120] flex flex-col gap-2.5 max-w-sm w-[calc(100vw-2.5rem)] pointer-events-none"
      >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className="pointer-events-auto flex items-start gap-3 rounded-2xl border border-white/12 bg-[#0c0c10]/92 px-4 py-3 text-sm text-white shadow-[0_18px_45px_rgba(0,0,0,0.65),0_0_24px_rgba(229,9,20,0.16)] backdrop-blur-xl animate-toast-in"
          >
            {toast.tone === "success" ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-emerald-400" />
            ) : toast.tone === "error" ? (
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#E50914]" />
            ) : (
              <Info className="h-4 w-4 shrink-0 mt-0.5 text-amber-400" />
            )}
            <span className="flex-1 leading-snug text-white/90">{toast.message}</span>
            <button
              type="button"
              onClick={() =>
                setToasts((prev) => prev.filter((item) => item.id !== toast.id))
              }
              className="text-white/40 hover:text-white transition-colors"
              aria-label="Dismiss notification"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error("usePortfolio must be used inside <PortfolioProvider>");
  }
  return ctx;
}
