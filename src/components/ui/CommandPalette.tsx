"use client";

import { COUNTRIES } from "@/lib/data/countries";
import { tools } from "@/lib/tools";
import { ArrowRight, Globe, Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const results = useMemo(() => {
    const q = query.toLowerCase().trim();
    const items: Array<
      | { kind: "tool"; slug: string; name: string; desc: string; gradient: string; icon: typeof tools[number]["icon"] }
      | { kind: "country"; code: string; name: string; flag: string; dial: string }
    > = [];

    for (const t of tools) {
      if (
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.short.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      ) {
        items.push({
          kind: "tool",
          slug: t.slug,
          name: t.name,
          desc: t.short,
          gradient: t.gradient,
          icon: t.icon,
        });
      }
    }

    if (q.length >= 1) {
      for (const c of COUNTRIES) {
        if (
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.dial.includes(q)
        ) {
          items.push({
            kind: "country",
            code: c.code,
            name: c.name,
            flag: c.flag,
            dial: c.dial,
          });
        }
      }
    }
    return items.slice(0, 12);
  }, [query]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (e.key === "Escape" && open) {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setActiveIndex(0);
    } else {
      setQuery("");
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  function commit(index: number) {
    const item = results[index];
    if (!item) return;
    if (item.kind === "tool") {
      router.push(`/tools/${item.slug}`);
    } else {
      router.push(`/tools/address?country=${item.code}`);
    }
    setOpen(false);
  }

  function onKeyDownInput(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => Math.min(results.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      commit(activeIndex);
    }
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[200] flex items-start justify-center px-4 pt-[15vh]"
      onClick={() => setOpen(false)}
    >
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-md animate-fade-in"
        aria-hidden
      />
      <div
        className="vibrancy-dark relative w-full max-w-[560px] overflow-hidden rounded-[14px] shadow-window animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search input */}
        <div className="flex items-center gap-3 border-b border-white/[0.06] px-4 py-3">
          <Search className="h-4 w-4 text-white/45" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDownInput}
            placeholder="Search tools, countries..."
            className="w-full bg-transparent text-[14px] text-white placeholder:text-white/40 focus:outline-none"
          />
          <kbd className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-white/50">
            Esc
          </kbd>
        </div>

        {/* Results */}
        <div className="max-h-[420px] overflow-y-auto p-1.5">
          {results.length === 0 ? (
            <div className="px-3 py-6 text-center text-[13px] text-white/45">
              No results for &ldquo;{query}&rdquo;
            </div>
          ) : (
            results.map((r, i) => {
              const active = i === activeIndex;
              if (r.kind === "tool") {
                const Icon = r.icon;
                return (
                  <button
                    key={`tool-${r.slug}`}
                    onMouseEnter={() => setActiveIndex(i)}
                    onClick={() => commit(i)}
                    className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors ${
                      active ? "bg-white/[0.08]" : ""
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] bg-gradient-to-br ${r.gradient}`}
                    >
                      <Icon className="h-4 w-4 text-white" strokeWidth={2.4} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-[13px] font-medium text-white">
                        {r.name}
                      </div>
                      <div className="truncate text-[11.5px] text-white/45">
                        {r.desc}
                      </div>
                    </div>
                    {active && (
                      <ArrowRight className="h-3.5 w-3.5 text-white/50" />
                    )}
                  </button>
                );
              }
              return (
                <button
                  key={`country-${r.code}`}
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => commit(i)}
                  className={`flex w-full items-center gap-3 rounded-md px-2.5 py-2 text-left transition-colors ${
                    active ? "bg-white/[0.08]" : ""
                  }`}
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] bg-white/[0.05] text-[16px]">
                    {r.flag}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-[13px]">
                      <span className="font-medium text-white">{r.name}</span>
                      <span className="font-mono text-[11px] text-white/40">
                        {r.dial}
                      </span>
                    </div>
                    <div className="text-[11.5px] text-white/45">
                      Generate address &amp; phone for {r.name}
                    </div>
                  </div>
                  <Globe className="h-3.5 w-3.5 text-white/40" />
                </button>
              );
            })
          )}
        </div>

        {/* Footer hints */}
        <div className="flex items-center justify-between border-t border-white/[0.06] px-3 py-2 text-[11px] text-white/40">
          <span>Maskly Spotlight</span>
          <div className="flex items-center gap-2">
            <kbd className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono">↑↓</kbd>
            <span>navigate</span>
            <kbd className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono">↵</kbd>
            <span>open</span>
          </div>
        </div>
      </div>
    </div>
  );
}
