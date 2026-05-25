"use client";

import { CountryPicker } from "@/components/ui/CountryPicker";
import { useToast } from "@/components/ui/Toast";
import { COUNTRIES, findCountry } from "@/lib/data/countries";
import {
  generateAddress,
  generateAvatar,
  generateBio,
  generateCard,
  generateEmail,
  generateIBAN,
  generateIdentity,
  generateJWT,
  generateLorem,
  generateNanoid,
  generatePassword,
  generatePhone,
  generateUUID,
  generateUsername,
} from "@/lib/generators";
import { cn } from "@/lib/utils";
import {
  Check,
  Copy,
  Inbox,
  Mail,
  RefreshCw,
  Settings2,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";

type Field = {
  label: string;
  value: string;
  mono?: boolean;
  muted?: boolean;
  highlight?: boolean;
};

type Output = {
  fields: Field[];
  extra?: React.ReactNode;
};

type Props = {
  slug: string;
  gradient: string;
  initialCountry?: string;
};

export function ToolPanel({ slug, gradient, initialCountry = "US" }: Props) {
  const [countryCode, setCountryCode] = useState(initialCountry);
  const [seed, setSeed] = useState(0);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const country = findCountry(countryCode);
  const { toast } = useToast();
  const usesCountry = useMemo(
    () =>
      ["temp-phone", "address", "identity", "country-pack", "iban"].includes(slug),
    [slug]
  );

  // seed is intentionally a dep so regenerate triggers a re-run
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const output: Output = useMemo(() => buildOutput(slug, country), [slug, country, seed]);

  const copy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(label);
      setTimeout(() => setCopiedKey(null), 1400);
      toast({ title: "Copied to clipboard", description: label, tone: "success" });
    } catch {
      toast({ title: "Couldn't copy", tone: "error" });
    }
  };

  const regenerate = () => {
    setSeed((s) => s + 1);
    toast({ title: "Generated new", tone: "info" });
  };

  // re-seed when slug changes
  useEffect(() => {
    setSeed((s) => s + 1);
  }, [slug]);

  return (
    <div>
      {/* Toolbar with country picker */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {usesCountry && (
          <CountryPicker value={countryCode} onChange={setCountryCode} />
        )}
        <button
          onClick={regenerate}
          className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-[12.5px] text-white/85 transition-colors hover:bg-white/[0.1]"
        >
          <RefreshCw className="h-3 w-3" />
          Regenerate
        </button>
        <button className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.05] px-2.5 py-1.5 text-[12.5px] text-white/85 transition-colors hover:bg-white/[0.1]">
          <Settings2 className="h-3 w-3" />
          Options
        </button>
        <span className="ml-auto inline-flex items-center gap-1.5 text-[11.5px] text-white/40">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-apple-green" />
          Live · seed {seed}
        </span>
      </div>

      {/* Hero output */}
      <div className="rounded-[12px] border border-white/[0.07] bg-black/30 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
        <div className="mb-3 flex items-center gap-2">
          <span className="text-[11px] uppercase tracking-[0.16em] text-white/40">
            Generated output
          </span>
        </div>

        <div className="space-y-2">
          {output.fields.map((f) => {
            const isCopied = copiedKey === f.label;
            return (
              <div
                key={f.label}
                className={cn(
                  "flex items-start gap-4 rounded-md border border-white/[0.05] bg-white/[0.02] px-3.5 py-2.5 transition-colors hover:border-white/10",
                  f.highlight && "border-apple-blue/40 bg-apple-blue/[0.06]"
                )}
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
                  {f.value}
                </div>
                <button
                  onClick={() => copy(f.label, f.value)}
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-white/10 bg-white/[0.04] text-white/60 transition-all hover:bg-white/[0.1] hover:text-white"
                  aria-label={`Copy ${f.label}`}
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

        {output.extra && <div className="mt-5">{output.extra}</div>}
      </div>

      {/* CTA strip */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <button
          onClick={regenerate}
          className={cn(
            "inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-b px-4 py-2 text-[13px] font-semibold text-white shadow-[0_4px_12px_-2px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-white/10 transition-transform active:scale-[0.97]",
            gradient
          )}
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Generate new
        </button>
        <button
          onClick={() => {
            const text = output.fields
              .map((f) => `${f.label}: ${f.value}`)
              .join("\n");
            copy("Full output", text);
          }}
          className="inline-flex items-center gap-2 rounded-[10px] border border-white/15 bg-white/[0.06] px-4 py-2 text-[13px] font-medium text-white/85 transition-colors hover:bg-white/[0.1]"
        >
          <Copy className="h-3.5 w-3.5" />
          Copy all
        </button>
      </div>

      {/* Helpful info */}
      <div className="mt-8 grid gap-3 sm:grid-cols-3">
        <Card title="How it works">
          {usesCountry
            ? "Pick a country, hit generate, copy the value. Nothing is stored on our servers."
            : "Hit generate, copy the value. Everything runs locally in your browser."}
        </Card>
        <Card title="Privacy">
          Generation runs in your browser using the Web Crypto API. We never log
          the values you produce.
        </Card>
        <Card title="API">
          Need this in your code? Visit{" "}
          <a href="/api" className="text-apple-blue hover:underline">
            /api
          </a>{" "}
          for endpoints, webhooks and SDK examples.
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

// =============================================================
// Per-slug builders
// =============================================================

function buildOutput(
  slug: string,
  country: ReturnType<typeof findCountry>
): Output {
  switch (slug) {
    case "temp-email": {
      const e = generateEmail(country);
      return {
        fields: [
          { label: "Email", value: e.email, mono: true, highlight: true },
          { label: "Expires in", value: "10:00", muted: true },
          { label: "Domain", value: e.email.split("@")[1], mono: true },
        ],
        extra: <InboxView />,
      };
    }
    case "temp-phone": {
      const p = generatePhone(country);
      return {
        fields: [
          { label: "Number", value: p.number, mono: true, highlight: true },
          { label: "E.164", value: `+${p.e164}`, mono: true },
          { label: "Country", value: `${country.flag} ${country.name}` },
          { label: "Carrier", value: "Maskly Virtual SMS" },
        ],
        extra: <SmsInbox number={p.number} />,
      };
    }
    case "address": {
      const a = generateAddress(country);
      return {
        fields: [
          { label: "Recipient", value: a.name, highlight: true },
          { label: "Line 1", value: a.line1 },
          { label: "City", value: a.city },
          { label: "Postal", value: a.postal || "—", mono: true },
          { label: "Country", value: `${country.flag} ${country.name}` },
        ],
        extra: <EnvelopePreview address={a} />,
      };
    }
    case "identity": {
      const id = generateIdentity(country);
      return {
        fields: [
          { label: "Name", value: id.name, highlight: true },
          { label: "DOB", value: `${id.dob} (age ${id.age})`, mono: true },
          { label: "Gender", value: id.gender },
          { label: "Nationality", value: `${country.flag} ${country.name}` },
          { label: "Bio", value: id.bio },
        ],
      };
    }
    case "test-cards": {
      const c = generateCard();
      return {
        fields: [
          { label: "Brand", value: c.brand },
          { label: "Number", value: c.formatted, mono: true, highlight: true },
          { label: "Exp", value: c.exp, mono: true },
          { label: "CVC", value: c.cvc, mono: true },
        ],
        extra: <CardPreview card={c} />,
      };
    }
    case "country-pack": {
      const iban = generateIBAN(country);
      return {
        fields: [
          { label: "Country", value: `${country.flag} ${country.name}`, highlight: true },
          { label: "ISO", value: country.code, mono: true },
          { label: "Dial", value: country.dial, mono: true },
          { label: "Currency", value: country.currency, mono: true },
          { label: "Postal", value: country.postalFormat || "—", mono: true },
          { label: "IBAN sample", value: iban.formatted, mono: true },
        ],
      };
    }
    case "password": {
      const p = generatePassword({ length: 20 });
      return {
        fields: [
          { label: "Password", value: p.password, mono: true, highlight: true },
          { label: "Length", value: "20", mono: true },
          { label: "Entropy", value: `${p.entropy} bits`, mono: true },
          { label: "Strength", value: ["Weak", "Fair", "Good", "Strong", "Very strong"][p.strength] },
        ],
        extra: <StrengthMeter strength={p.strength} />,
      };
    }
    case "uuid": {
      return {
        fields: [
          { label: "UUID v4", value: generateUUID(), mono: true, highlight: true },
          { label: "nanoid", value: generateNanoid(21), mono: true },
          { label: "nanoid (32)", value: generateNanoid(32), mono: true },
          { label: "JWT (sample)", value: generateJWT(), mono: true },
        ],
      };
    }
    case "lorem": {
      return {
        fields: [
          { label: "Bio", value: generateBio(), highlight: true },
          { label: "Sentence", value: generateLorem(12) },
          { label: "Paragraph", value: generateLorem(48) },
        ],
      };
    }
    case "username": {
      const u = generateUsername();
      return {
        fields: [
          { label: "Handle", value: `@${u.handle}`, mono: true, highlight: true },
          { label: "Short", value: u.short, mono: true },
          { label: "Available", value: u.available.join(" · ") },
        ],
      };
    }
    case "iban": {
      const i = generateIBAN(country);
      return {
        fields: [
          { label: "IBAN", value: i.formatted, mono: true, highlight: true },
          { label: "Compact", value: i.iban, mono: true },
          { label: "Country", value: `${country.flag} ${country.name}` },
          { label: "Note", value: "Format-valid only — never real bank account.", muted: true },
        ],
      };
    }
    case "avatar": {
      const a = generateAvatar();
      return {
        fields: [
          { label: "Seed", value: a.seed, mono: true },
          { label: "Palette", value: a.palette.join(" → "), mono: true },
          { label: "SVG bytes", value: `${a.svg.length}`, mono: true },
        ],
        extra: <AvatarPreview svg={a.svg} />,
      };
    }
    default:
      return { fields: [{ label: "Output", value: "—" }] };
  }
}

// =============================================================
// Special panels
// =============================================================

function InboxView() {
  return (
    <div className="rounded-[10px] border border-white/[0.07] bg-black/20 p-4">
      <div className="mb-2 flex items-center gap-2 text-[11.5px] uppercase tracking-wider text-white/45">
        <Inbox className="h-3.5 w-3.5" />
        Inbox · 0 messages
      </div>
      <div className="flex flex-col items-center justify-center py-8 text-center">
        <Mail className="h-8 w-8 text-white/15" strokeWidth={1.5} />
        <div className="mt-3 text-[13px] text-white/55">Waiting for mail…</div>
        <div className="mt-1 text-[12px] text-white/35">
          Send an email to your address — it appears here in seconds.
        </div>
      </div>
    </div>
  );
}

function SmsInbox({ number }: { number: string }) {
  return (
    <div className="rounded-[10px] border border-white/[0.07] bg-black/20 p-4">
      <div className="mb-2 flex items-center gap-2 text-[11.5px] uppercase tracking-wider text-white/45">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-apple-green" />
        Live SMS feed for {number}
      </div>
      <div className="space-y-1.5 font-mono text-[12px]">
        <div className="rounded bg-white/[0.04] px-2.5 py-1.5">
          <span className="text-white/40">[--:-- ago] </span>
          <span className="text-white/75">No messages received yet.</span>
        </div>
      </div>
    </div>
  );
}

function EnvelopePreview({
  address,
}: {
  address: ReturnType<typeof generateAddress>;
}) {
  return (
    <div className="overflow-hidden rounded-[10px] border border-white/[0.07] bg-gradient-to-br from-white/[0.04] to-white/[0.02] p-5">
      <div className="text-[11.5px] uppercase tracking-wider text-white/40">
        Envelope preview
      </div>
      <div className="mt-2 font-serif text-[14px] leading-relaxed text-white">
        <div>{address.name}</div>
        <div>{address.line1}</div>
        <div>
          {address.city}
          {address.postal ? `, ${address.postal}` : ""}
        </div>
        <div>{address.country.name}</div>
      </div>
    </div>
  );
}

function CardPreview({ card }: { card: ReturnType<typeof generateCard> }) {
  const brandColor =
    card.brand === "Visa"
      ? "from-[#1A1F71] via-[#2A38B9] to-[#5E5CE6]"
      : card.brand === "Mastercard"
        ? "from-[#FF5F00] via-[#EB001B] to-[#F79E1B]"
        : card.brand === "Amex"
          ? "from-[#006FCF] to-[#00A6E2]"
          : "from-[#FF6F00] to-[#FFA000]";
  return (
    <div
      className={`relative aspect-[1.586/1] max-w-[360px] overflow-hidden rounded-[14px] bg-gradient-to-br ${brandColor} p-5 text-white shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.18)]`}
    >
      <div className="flex items-start justify-between">
        <div className="text-[11px] uppercase tracking-[0.16em] opacity-75">
          Maskly · Test card
        </div>
        <div className="text-[14px] font-bold tracking-wider">{card.brand}</div>
      </div>
      <div className="absolute inset-x-5 bottom-12 font-mono text-[18px] tracking-[0.18em]">
        {card.formatted}
      </div>
      <div className="absolute inset-x-5 bottom-4 flex items-end justify-between text-[11px]">
        <div>
          <div className="opacity-60">Valid thru</div>
          <div className="font-mono text-[13px]">{card.exp}</div>
        </div>
        <div>
          <div className="opacity-60">CVC</div>
          <div className="font-mono text-[13px]">{card.cvc}</div>
        </div>
      </div>
      {/* Chip */}
      <div className="absolute left-5 top-12 h-7 w-10 rounded-[4px] bg-gradient-to-br from-yellow-200 to-yellow-500/80 shadow-inner" />
    </div>
  );
}

function StrengthMeter({ strength }: { strength: number }) {
  const pct = ((strength + 1) / 5) * 100;
  const color =
    strength >= 3
      ? "from-apple-green to-apple-mint"
      : strength === 2
        ? "from-apple-yellow to-apple-orange"
        : "from-apple-red to-apple-orange";
  return (
    <div>
      <div className="mb-1.5 flex items-center justify-between text-[11.5px] text-white/55">
        <span className="inline-flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-apple-green" />
          Strength
        </span>
        <span>{Math.round(pct)}%</span>
      </div>
      <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
        <div
          className={`h-full bg-gradient-to-r ${color} transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

function AvatarPreview({ svg }: { svg: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) ref.current.innerHTML = svg;
  }, [svg]);
  return (
    <div className="flex flex-col items-center gap-3 rounded-[10px] border border-white/[0.07] bg-white/[0.02] p-6">
      <div
        ref={ref}
        className="overflow-hidden rounded-[18px] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)]"
      />
      <div className="text-[11.5px] text-white/45">
        Geometric identicon · 5×5 symmetric
      </div>
    </div>
  );
}
