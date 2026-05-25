"use client";

import { Check, Info, X } from "lucide-react";
import { createContext, useCallback, useContext, useState, type ReactNode } from "react";

type ToastItem = {
  id: number;
  title: string;
  description?: string;
  tone?: "success" | "info" | "error";
};

type Ctx = {
  toast: (t: Omit<ToastItem, "id">) => void;
};

const ToastCtx = createContext<Ctx | null>(null);

export function useToast() {
  const ctx = useContext(ToastCtx);
  if (!ctx) throw new Error("useToast must be used within <ToastProvider>");
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const toast = useCallback((t: Omit<ToastItem, "id">) => {
    const id = Date.now() + Math.random();
    setItems((prev) => [...prev, { id, ...t }]);
    setTimeout(() => {
      setItems((prev) => prev.filter((p) => p.id !== id));
    }, 2800);
  }, []);

  const dismiss = (id: number) =>
    setItems((prev) => prev.filter((p) => p.id !== id));

  return (
    <ToastCtx.Provider value={{ toast }}>
      {children}
      <div className="pointer-events-none fixed bottom-24 right-6 z-[100] flex flex-col gap-2">
        {items.map((it) => {
          const Icon =
            it.tone === "error" ? X : it.tone === "info" ? Info : Check;
          const accent =
            it.tone === "error"
              ? "text-apple-red"
              : it.tone === "info"
                ? "text-apple-blue"
                : "text-apple-green";
          return (
            <div
              key={it.id}
              className="vibrancy-dark pointer-events-auto flex min-w-[280px] max-w-[360px] items-start gap-3 rounded-[12px] px-3.5 py-3 shadow-window animate-scale-in"
            >
              <span
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.08] ${accent}`}
              >
                <Icon className="h-3 w-3" strokeWidth={2.5} />
              </span>
              <div className="flex-1">
                <div className="text-[13px] font-medium text-white">
                  {it.title}
                </div>
                {it.description && (
                  <div className="mt-0.5 text-[12px] text-white/55">
                    {it.description}
                  </div>
                )}
              </div>
              <button
                onClick={() => dismiss(it.id)}
                className="text-white/40 transition-colors hover:text-white/80"
                aria-label="Dismiss"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastCtx.Provider>
  );
}
