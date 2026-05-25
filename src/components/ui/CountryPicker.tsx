"use client";

import { COUNTRIES } from "@/lib/data/countries";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Props = {
  value: string; // ISO code
  onChange: (code: string) => void;
};

export function CountryPicker({ value, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const ref = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const current = COUNTRIES.find((c) => c.code === value) || COUNTRIES[0];

  const filtered = COUNTRIES.filter((c) =>
    [c.name, c.code, c.dial].some((s) =>
      s.toLowerCase().includes(query.toLowerCase())
    )
  );

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 50);
    else setQuery("");
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="inline-flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-[12.5px] text-white/85 transition-colors hover:bg-white/[0.1]"
      >
        <span className="text-[14px] leading-none">{current.flag}</span>
        <span className="font-medium">{current.name}</span>
        <span className="font-mono text-[11.5px] text-white/45">
          {current.dial}
        </span>
        <ChevronsUpDown className="h-3 w-3 text-white/50" />
      </button>

      {open && (
        <div className="vibrancy-dark absolute right-0 top-full z-30 mt-1.5 w-[320px] overflow-hidden rounded-[10px] shadow-window animate-scale-in">
          <div className="flex items-center gap-2 border-b border-white/[0.06] px-3 py-2">
            <Search className="h-3.5 w-3.5 text-white/40" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search countries..."
              className="w-full bg-transparent text-[13px] text-white placeholder:text-white/35 focus:outline-none"
            />
          </div>
          <div className="max-h-[320px] overflow-y-auto p-1">
            {filtered.length === 0 ? (
              <div className="px-3 py-4 text-center text-[12px] text-white/40">
                No countries match &ldquo;{query}&rdquo;
              </div>
            ) : (
              filtered.map((c) => {
                const active = c.code === value;
                return (
                  <button
                    key={c.code}
                    onClick={() => {
                      onChange(c.code);
                      setOpen(false);
                    }}
                    className={`flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-[13px] transition-colors ${
                      active
                        ? "bg-apple-blue/90 text-white"
                        : "text-white/85 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span className="text-[15px] leading-none">{c.flag}</span>
                    <span className="flex-1 truncate font-medium">{c.name}</span>
                    <span
                      className={`font-mono text-[11.5px] ${
                        active ? "text-white/80" : "text-white/40"
                      }`}
                    >
                      {c.dial}
                    </span>
                    {active && <Check className="h-3 w-3" strokeWidth={2.5} />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
}
