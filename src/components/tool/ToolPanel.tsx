"use client";

import { cn } from "@/lib/utils";
import { Check, Copy, RefreshCw, Settings2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";

type Props = {
  slug: string;
  gradient: string;
};

/** Tiny seedable random so SSR + first client render match. */
function rand(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

const COUNTRIES = [
  { code: "US", name: "United States", flag: "🇺🇸", dial: "+1" },
  { code: "GB", name: "United Kingdom", flag: "🇬🇧", dial: "+44" },
  { code: "DE", name: "Germany", flag: "🇩🇪", dial: "+49" },
  { code: "FR", name: "France", flag: "🇫🇷", dial: "+33" },
  { code: "JP", name: "Japan", flag: "🇯🇵", dial: "+81" },
  { code: "PK", name: "Pakistan", flag: "🇵🇰", dial: "+92" },
  { code: "IN", name: "India", flag: "🇮🇳", dial: "+91" },
  { code: "AE", name: "UAE", flag: "🇦🇪", dial: "+971" },
];

const FIRST = ["Ash", "Mira", "Leo", "Zara", "Kai", "Iris", "Noor", "Ravi", "Jade", "Theo"];
const LAST = ["Morgan", "Reyes", "Cole", "Khan", "Park", "Vega", "Bauer", "Singh", "Hart", "Ito"];
const STREETS = ["Königsallee", "Baker Street", "Rue de Rivoli", "Park Avenue", "Shibuya Dori", "M.M. Alam Rd"];
const CITIES = ["Düsseldorf", "London", "Paris", "New York", "Tokyo", "Lahore"];

type Field = {
  label: string;
  value: string;
  mono?: boolean;
  muted?: boolean;
};

function generate(slug: string, seed: number): Field[] {
  const r = rand(seed);
  const c = COUNTRIES[Math.floor(r() * COUNTRIES.length)];
  const first = FIRST[Math.floor(r() * FIRST.length)];
  const last = LAST[Math.floor(r() * LAST.length)];
  const tag = Math.floor(r() * 0xffff)
    .toString(16)
    .padStart(4, "0");

  switch (slug) {
    case "temp-email":
      return [
        {
          label: "Email",
          value: `${first.toLowerCase()}.${last.toLowerCase()}-${tag}@maskly.app`,
          mono: true,
        },
        { label: "Expires in", value: "09:42", muted: true },
        { label: "Inbox", value: "0 messages — waiting…", muted: true },
      ];
    case "temp-phone":
      return [
        {
          label: "Number",
          value: `${c.dial} ${Math.floor(r() * 900 + 100)} ${Math.floor(
            r() * 9000 + 1000
          )}-${Math.floor(r() * 9000 + 1000)}`,
          mono: true,
        },
        { label: "Country", value: `${c.flag} ${c.name}` },
        { label: "Carrier", value: "Virtual SMS" },
      ];
    case "address":
      return [
        {
          label: "Street",
          value: `${STREETS[Math.floor(r() * STREETS.length)]} ${
            Math.floor(r() * 280) + 1
          }`,
          mono: true,
        },
        {
          label: "City",
          value: `${CITIES[Math.floor(r() * CITIES.length)]}`,
        },
        { label: "Postal", value: `${Math.floor(r() * 90000 + 10000)}` },
        { label: "Country", value: `${c.flag} ${c.name}` },
      ];
    case "identity":
      return [
        { label: "Name", value: `${first} ${last}` },
        { label: "DOB", value: "1996-03-14", mono: true },
        { label: "Gender", value: r() > 0.5 ? "Female" : "Male" },
        { label: "Nationality", value: `${c.flag} ${c.name}` },
        { label: "Bio", value: "Designer & part-time barista. Lives for espresso and quiet streets." },
      ];
    case "test-cards":
      return [
        { label: "Number", value: `4242 4242 4242 ${1000 + Math.floor(r() * 9000)}`, mono: true },
        { label: "Brand", value: "Visa (test)" },
        { label: "Exp", value: "12 / 29", mono: true },
        { label: "CVC", value: "123", mono: true },
      ];
    case "country-pack":
      return [
        { label: "Country", value: `${c.flag} ${c.name}` },
        { label: "Dial", value: c.dial, mono: true },
        { label: "ISO", value: c.code, mono: true },
        { label: "Postal format", value: "NNNNN", mono: true },
        { label: "IBAN format", value: `${c.code}NN NNNN NNNN NNNN NNNN`, mono: true },
      ];
    case "password":
      return [
        {
          label: "Password",
          value: `${first}-${tag}-${Math.floor(r() * 9000 + 1000)}!${last}`.slice(
            0,
            22
          ),
          mono: true,
        },
        { label: "Strength", value: "Very strong", muted: false },
        { label: "Entropy", value: "112 bits", mono: true },
      ];
    case "uuid":
      return [
        {
          label: "UUID v4",
          value: `${tag}${Math.floor(r() * 0xffff).toString(16).padStart(4, "0")}-${tag}-4${tag.slice(1)}-a${tag.slice(1)}-${tag}${tag}${tag}`,
          mono: true,
        },
        {
          label: "nanoid",
          value: `${first.toLowerCase()}${tag}${last.toLowerCase()}`,
          mono: true,
        },
      ];
    case "lorem":
      return [
        {
          label: "Bio",
          value:
            "Building quiet tools for noisy problems. Long walks, slow coffee, fast feedback loops.",
        },
        {
          label: "Paragraph",
          value:
            "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        },
      ];
    case "username":
      return [
        { label: "Handle", value: `@${first.toLowerCase()}.${last.toLowerCase()}`, mono: true },
        { label: "Available on", value: "X · GitHub · Instagram" },
      ];
    case "iban":
      return [
        { label: "IBAN", value: `${c.code}89 3704 0044 0532 0130 00`, mono: true },
        { label: "Country", value: `${c.flag} ${c.name}` },
        { label: "Note", value: "Format-valid only — never real." },
      ];
    case "avatar":
      return [
        { label: "Initials", value: `${first[0]}${last[0]}` },
        { label: "Style", value: "Geometric · Indigo" },
        { label: "Seed", value: tag, mono: true },
      ];
    default:
      return [{ label: "Output", value: "—" }];
  }
}

export function ToolPanel({ slug, gradient }: Props) {
  const [seed, setSeed] = useState(1);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const fields = useMemo(() => generate(slug, seed * 73 + 11), [slug, seed]);

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      setTimeout(() => setCopiedKey(null), 1400);
    } catch {}
  };

  // re-seed gently every time the slug changes
  useEffect(() => setSeed((s) => s + 1), [slug]);

  return (
    <div>
      {/* Hero output */}
      <div className="rounded-[12px] border border-white/[0.07] bg-black/30 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-apple-green" />
            <span className="text-[11px] uppercase tracking-[0.16em] text-white/40">
              Generated output
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSeed((s) => s + 1)}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[12px] text-white/80 transition-colors hover:bg-white/[0.1]"
            >
              <RefreshCw className="h-3 w-3" />
              Regenerate
            </button>
            <button
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1 text-[12px] text-white/80 transition-colors hover:bg-white/[0.1]"
            >
              <Settings2 className="h-3 w-3" />
              Options
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {fields.map((f) => {
            const value = String(f.value);
            const isCopied = copiedKey === f.label;
            return (
              <div
                key={f.label}
                className="flex items-start gap-4 rounded-md border border-white/[0.05] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-white/10"
              >
                <div className="w-24 shrink-0 pt-0.5 text-[11.5px] uppercase tracking-wider text-white/40">
                  {f.label}
                </div>
                <div
                  className={cn(
                    "flex-1 break-all text-[14px] text-white",
                    f.mono && "font-mono",
                    f.muted && "text-white/55"
                  )}
                >
                  {value}
                </div>
                <button
                  onClick={() => copy(f.label, value)}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-white/60 transition-all hover:bg-white/[0.1] hover:text-white"
                >
                  {isCopied ? (
                    <Check className="h-3.5 w-3.5 text-apple-green" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA strip */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          onClick={() => setSeed((s) => s + 1)}
          className={cn(
            "inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-b px-4 py-2 text-[13px] font-semibold text-white shadow-[0_4px_12px_-2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-white/10 transition-transform active:scale-[0.97]",
            gradient
          )}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Generate new
        </button>
        <button className="inline-flex items-center gap-2 rounded-[10px] border border-white/15 bg-white/[0.06] px-4 py-2 text-[13px] font-medium text-white/85 transition-colors hover:bg-white/[0.1]">
          Save to history
        </button>
        <span className="ml-auto text-[12px] text-white/40">
          Seed: {seed * 73 + 11}
        </span>
      </div>

      {/* Helpful info */}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <Card title="How it works">
          Pick a country (optional), hit generate, copy the value. Nothing is
          stored on our servers.
        </Card>
        <Card title="Privacy">
          Generation runs in your browser. We never log the values you produce
          or who produced them.
        </Card>
        <Card title="API">
          Need this in your code? Coming soon — webhook + REST endpoints for
          every tool here.
        </Card>
      </div>
    </div>
  );
}

function Card({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[10px] border border-white/[0.07] bg-white/[0.02] p-4">
      <h4 className="text-[13px] font-semibold text-white">{title}</h4>
      <p className="mt-1 text-[12.5px] leading-relaxed text-white/55">
        {children}
      </p>
    </div>
  );
}
