import { MenuBar } from "@/components/macos/MenuBar";
import { Dock } from "@/components/macos/Dock";
import { Window } from "@/components/macos/Window";
import { Logo } from "@/components/macos/Logo";
import { tools } from "@/lib/tools";
import { ArrowRight, Check, Sparkles, Zap } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <main className="relative min-h-screen pt-7">
      <MenuBar />

      {/* Desktop area */}
      <div className="mx-auto max-w-7xl px-4 pb-32 pt-10 sm:px-6 lg:px-8">
        {/* Stack of windows for the hero */}
        <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
          {/* Main hero window */}
          <Window
            title="Maskly"
            subtitle="— Welcome"
            className="lg:col-span-8 animate-scale-in"
          >
            <div className="px-10 pb-12 pt-10">
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[12px] text-white/70 backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-apple-blue" />
                Privacy-first · No signup · 190+ countries
              </div>

              <h1 className="text-balance text-[44px] font-semibold leading-[1.05] tracking-tight text-white sm:text-[56px]">
                Your disposable
                <br />
                identity,{" "}
                <span className="bg-gradient-to-r from-apple-indigo via-apple-blue to-apple-purple bg-clip-text text-transparent">
                  beautifully done.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-[16px] leading-relaxed text-white/60">
                Generate throwaway emails, phone numbers, addresses and full
                personas — all from a single, native-feeling workspace. No
                accounts. No tracking. Just tools that work.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/tools"
                  className="group inline-flex items-center gap-2 rounded-[10px] bg-gradient-to-b from-apple-blue to-[#0051D5] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_4px_12px_-2px_rgba(0,122,255,0.5),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-white/10 transition-transform active:scale-[0.97]"
                >
                  Open Maskly
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <Link
                  href="#tools"
                  className="inline-flex items-center gap-2 rounded-[10px] border border-white/15 bg-white/[0.06] px-5 py-2.5 text-[14px] font-medium text-white/90 backdrop-blur transition-colors hover:bg-white/10"
                >
                  Explore tools
                </Link>
                <span className="ml-2 inline-flex items-center gap-1.5 text-[12px] text-white/45">
                  <Zap className="h-3.5 w-3.5 text-apple-yellow" />
                  Free, forever
                </span>
              </div>

              {/* Live preview card */}
              <div className="mt-10 rounded-[10px] border border-white/[0.08] bg-black/30 p-5 font-mono text-[12.5px] leading-relaxed">
                <div className="mb-3 flex items-center gap-2 text-[11px] uppercase tracking-wider text-white/40">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-apple-green" />
                  live preview
                </div>
                <div className="space-y-1.5 text-white/80">
                  <div>
                    <span className="text-white/40">email   </span>
                    <span className="text-apple-blue">
                      ash.morgan-7c2f@maskly.app
                    </span>
                  </div>
                  <div>
                    <span className="text-white/40">phone   </span>
                    <span className="text-apple-mint">+1 (415) 555-0184</span>
                  </div>
                  <div>
                    <span className="text-white/40">country </span>
                    🇩🇪 Germany
                  </div>
                  <div>
                    <span className="text-white/40">address </span>
                    Königsallee 142, 40212 Düsseldorf
                  </div>
                  <div>
                    <span className="text-white/40">name    </span>
                    Ashlyn Morgan · DOB 1996-03-14
                  </div>
                </div>
              </div>
            </div>
          </Window>

          {/* Side window — quick tools panel */}
          <div className="space-y-6 lg:col-span-4">
            <Window title="Quick Tools" className="animate-fade-in">
              <div className="p-3">
                {tools.slice(0, 5).map((t) => {
                  const Icon = t.icon;
                  return (
                    <Link
                      key={t.slug}
                      href={`/tools/${t.slug}`}
                      className="group flex items-center gap-3 rounded-lg px-2.5 py-2 transition-colors hover:bg-white/[0.06]"
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] bg-gradient-to-br ${t.gradient} shadow-[0_4px_10px_-2px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.2)]`}
                      >
                        <Icon
                          className="h-[18px] w-[18px] text-white"
                          strokeWidth={2.2}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[13.5px] font-medium text-white">
                          {t.name}
                        </div>
                        <div className="truncate text-[11.5px] text-white/45">
                          {t.short}
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-white/30 transition-all group-hover:translate-x-0.5 group-hover:text-white/70" />
                    </Link>
                  );
                })}
                <Link
                  href="/tools"
                  className="mt-2 block w-full rounded-lg border border-white/10 px-3 py-2 text-center text-[12.5px] font-medium text-white/70 transition-colors hover:bg-white/[0.06]"
                >
                  See all 12 tools →
                </Link>
              </div>
            </Window>

            <Window title="Status" className="animate-fade-in">
              <div className="space-y-3 p-5 text-[13px]">
                <Row label="Inbox uptime" value="99.98%" tone="green" />
                <Row label="Avg. SMS arrival" value="~3s" tone="green" />
                <Row label="Countries online" value="194 / 196" tone="green" />
                <Row label="Total identities" value="12.4M+" tone="blue" />
              </div>
            </Window>
          </div>
        </div>

        {/* Tools section */}
        <section id="tools" className="mt-20">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <div className="mb-1 text-[12px] uppercase tracking-[0.18em] text-white/40">
                Applications
              </div>
              <h2 className="text-[28px] font-semibold tracking-tight text-white">
                Everything in one window.
              </h2>
            </div>
            <Link
              href="/tools"
              className="inline-flex items-center gap-1.5 text-[13px] text-apple-blue hover:underline"
            >
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map((t) => {
              const Icon = t.icon;
              return (
                <Link
                  key={t.slug}
                  href={`/tools/${t.slug}`}
                  className="group relative overflow-hidden rounded-[14px] border border-white/[0.08] bg-white/[0.03] p-5 backdrop-blur-xl transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]"
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-[10px] bg-gradient-to-br ${t.gradient} shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-white/15`}
                  >
                    <Icon className="h-5 w-5 text-white" strokeWidth={2.2} />
                  </div>
                  <h3 className="text-[15px] font-semibold text-white">
                    {t.name}
                  </h3>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-white/55">
                    {t.description}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1 text-[12px] font-medium text-apple-blue opacity-70 transition-opacity group-hover:opacity-100">
                    Open
                    <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Why Maskly */}
        <section className="mt-24">
          <Window title="Why Maskly">
            <div className="grid gap-px bg-white/[0.06] sm:grid-cols-3">
              <Feature
                title="Native-feeling"
                desc="Every interaction tuned to feel like a first-party Apple app — quiet, fast, precise."
              />
              <Feature
                title="Privacy-first"
                desc="No accounts, no tracking pixels, no logs we don't need. Your data is yours."
              />
              <Feature
                title="Developer-grade"
                desc="JSON, copy buttons, API access and webhooks. Slot it into any workflow."
              />
            </div>
          </Window>
        </section>

        {/* Footer card */}
        <footer className="mt-16 flex flex-col items-center gap-4 text-center text-[12px] text-white/40">
          <Logo size={32} />
          <div className="flex items-center gap-1.5">
            <span>Made with</span>
            <span className="text-apple-pink">♥</span>
            <span>· All data is randomly generated. For testing & privacy only.</span>
          </div>
          <div className="text-white/25">© 2026 Maskly</div>
        </footer>
      </div>

      <Dock />
    </main>
  );
}

function Row({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone: "green" | "blue";
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-white/55">{label}</span>
      <span className="inline-flex items-center gap-1.5 font-mono text-white/90">
        <span
          className={`h-1.5 w-1.5 rounded-full ${
            tone === "green" ? "bg-apple-green" : "bg-apple-blue"
          }`}
        />
        {value}
      </span>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="bg-[rgba(28,28,30,0.6)] p-7">
      <Check className="mb-3 h-5 w-5 text-apple-green" strokeWidth={2.5} />
      <h3 className="text-[15px] font-semibold text-white">{title}</h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-white/55">{desc}</p>
    </div>
  );
}

