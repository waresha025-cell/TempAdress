import { Dock } from "@/components/macos/Dock";
import { MenuBar } from "@/components/macos/MenuBar";
import { Window } from "@/components/macos/Window";
import { Check, Sparkles } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Pricing · Maskly",
  description: "Simple pricing for Maskly. Free for personal use, fair for teams.",
};

const tiers = [
  {
    name: "Free",
    tagline: "Forever free for personal use",
    price: "$0",
    cadence: "/month",
    cta: "Open Maskly",
    href: "/tools",
    accent: "from-white/[0.08] to-white/[0.02]",
    features: [
      "All 12 generators",
      "Unlimited UI generation",
      "100 API requests / hour",
      "10-min temporary mailboxes",
      "Community support",
    ],
  },
  {
    name: "Pro",
    tagline: "For builders shipping daily",
    price: "$9",
    cadence: "/month",
    cta: "Start Pro trial",
    href: "#",
    accent: "from-apple-blue/40 to-apple-indigo/20",
    featured: true,
    features: [
      "Everything in Free",
      "10,000 API requests / hour",
      "Custom email domains",
      "24-hour mailboxes",
      "Webhook events",
      "Priority email support",
    ],
  },
  {
    name: "Team",
    tagline: "For startups and platforms",
    price: "$49",
    cadence: "/month",
    cta: "Contact sales",
    href: "#",
    accent: "from-apple-purple/30 to-apple-pink/15",
    features: [
      "Everything in Pro",
      "100,000 API requests / hour",
      "Unlimited team seats",
      "SSO + SCIM",
      "SLA & dedicated Slack",
      "Custom country packs",
    ],
  },
];

const faqs = [
  {
    q: "Is Maskly really free?",
    a: "Yes. The Free tier is genuinely free, forever. We monetize via Pro and Team plans, not by selling your data.",
  },
  {
    q: "Are the generated values real?",
    a: "Test cards are Luhn-valid (so they pass format checks) but never real. Identities, addresses and phone numbers are all randomly generated samples — never tied to a real person.",
  },
  {
    q: "Can I use this commercially?",
    a: "Absolutely. Pro and Team plans are designed for commercial use. The Free plan is fine for non-commercial testing too.",
  },
  {
    q: "What about privacy?",
    a: "Generation runs in your browser. Our API never logs the values you produce, only request metadata for billing and abuse detection.",
  },
];

export default function PricingPage() {
  return (
    <main className="relative min-h-screen pt-7">
      <MenuBar />
      <div className="mx-auto max-w-6xl px-4 py-10 pb-32 sm:px-6 lg:px-8">
        <Window title="Pricing" subtitle="— Maskly">
          <div className="px-7 py-10">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] text-white/70">
                <Sparkles className="h-3.5 w-3.5 text-apple-blue" />
                Simple pricing · cancel anytime
              </div>
              <h1 className="text-[36px] font-semibold leading-tight tracking-tight text-white">
                Free for you. Fair for teams.
              </h1>
              <p className="mt-3 text-[15px] text-white/55">
                Use Maskly free, forever, for personal projects. Upgrade only
                when you ship.
              </p>
            </div>

            {/* Tiers */}
            <div className="mt-12 grid gap-4 lg:grid-cols-3">
              {tiers.map((t) => (
                <div
                  key={t.name}
                  className={`relative rounded-[14px] border p-6 ${
                    t.featured
                      ? "border-apple-blue/40 bg-gradient-to-b from-apple-blue/[0.08] to-transparent shadow-[0_20px_60px_-15px_rgba(0,122,255,0.4)]"
                      : "border-white/[0.07] bg-white/[0.02]"
                  }`}
                >
                  {t.featured && (
                    <span className="absolute right-4 top-4 rounded-full bg-apple-blue px-2 py-0.5 text-[10.5px] font-semibold uppercase tracking-wider text-white">
                      Popular
                    </span>
                  )}
                  <div className="text-[13px] font-semibold text-white">
                    {t.name}
                  </div>
                  <div className="mt-1 text-[12.5px] text-white/50">
                    {t.tagline}
                  </div>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span className="text-[40px] font-semibold tracking-tight text-white">
                      {t.price}
                    </span>
                    <span className="text-[13px] text-white/45">
                      {t.cadence}
                    </span>
                  </div>
                  <Link
                    href={t.href}
                    className={`mt-5 block w-full rounded-[10px] px-4 py-2.5 text-center text-[13px] font-semibold transition-transform active:scale-[0.97] ${
                      t.featured
                        ? "bg-gradient-to-b from-apple-blue to-[#0051D5] text-white shadow-[0_4px_12px_-2px_rgba(0,122,255,0.5),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-white/10"
                        : "border border-white/15 bg-white/[0.05] text-white hover:bg-white/[0.1]"
                    }`}
                  >
                    {t.cta}
                  </Link>
                  <ul className="mt-6 space-y-2.5">
                    {t.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2.5 text-[13px] text-white/75"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-apple-green"
                          strokeWidth={2.8}
                        />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* FAQ */}
            <div className="mx-auto mt-16 max-w-3xl">
              <h2 className="text-[22px] font-semibold tracking-tight text-white">
                Frequently asked
              </h2>
              <div className="mt-5 divide-y divide-white/[0.06] rounded-[12px] border border-white/[0.07] bg-white/[0.02]">
                {faqs.map((f) => (
                  <details
                    key={f.q}
                    className="group p-4 transition-colors open:bg-white/[0.02]"
                  >
                    <summary className="flex cursor-pointer items-center justify-between text-[14px] font-medium text-white">
                      {f.q}
                      <span className="text-white/40 transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-2 text-[13px] leading-relaxed text-white/55">
                      {f.a}
                    </p>
                  </details>
                ))}
              </div>
            </div>
          </div>
        </Window>
      </div>
      <Dock />
    </main>
  );
}
