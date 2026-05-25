import { Dock } from "@/components/macos/Dock";
import { MenuBar } from "@/components/macos/MenuBar";
import { Window } from "@/components/macos/Window";
import { tools } from "@/lib/tools";
import { ArrowRight, Search } from "lucide-react";
import Link from "next/link";

const categories = [
  { id: "all", label: "All Tools" },
  { id: "communication", label: "Communication" },
  { id: "identity", label: "Identity" },
  { id: "location", label: "Location" },
  { id: "developer", label: "Developer" },
] as const;

export default function ToolsPage() {
  return (
    <main className="relative min-h-screen pt-7">
      <MenuBar />

      <div className="mx-auto max-w-7xl px-4 py-10 pb-32 sm:px-6 lg:px-8">
        <Window
          title="Maskly"
          subtitle="— All Tools"
          sidebar={
            <nav className="space-y-0.5">
              <div className="mb-2 px-2 text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                Library
              </div>
              {categories.map((c, i) => (
                <button
                  key={c.id}
                  className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-[13px] font-medium transition-colors ${
                    i === 0
                      ? "bg-apple-blue/90 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                      : "text-white/75 hover:bg-white/[0.06]"
                  }`}
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
                  {c.label}
                </button>
              ))}

              <div className="mb-2 mt-5 px-2 text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                Favorites
              </div>
              {tools.slice(0, 3).map((t) => (
                <Link
                  key={t.slug}
                  href={`/tools/${t.slug}`}
                  className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-[13px] text-white/75 transition-colors hover:bg-white/[0.06]"
                >
                  <span className={`h-2 w-2 rounded-sm bg-gradient-to-br ${t.gradient}`} />
                  <span className="truncate">{t.name}</span>
                </Link>
              ))}
            </nav>
          }
        >
          <div className="flex h-full flex-col">
            {/* Toolbar */}
            <div className="flex items-center gap-3 border-b border-white/[0.06] px-5 py-2.5">
              <div className="flex flex-1 items-center gap-2 rounded-md bg-black/25 px-2.5 py-1.5 ring-1 ring-white/[0.06] focus-within:ring-apple-blue/50">
                <Search className="h-3.5 w-3.5 text-white/40" />
                <input
                  type="text"
                  placeholder="Search tools..."
                  className="w-full bg-transparent text-[13px] text-white placeholder:text-white/35 focus:outline-none"
                />
                <kbd className="rounded bg-white/[0.08] px-1.5 py-0.5 font-mono text-[10px] text-white/50">
                  ⌘K
                </kbd>
              </div>
              <span className="text-[12px] text-white/40">
                {tools.length} tools
              </span>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 gap-3 p-5 sm:grid-cols-2 lg:grid-cols-3">
              {tools.map((t) => {
                const Icon = t.icon;
                return (
                  <Link
                    key={t.slug}
                    href={`/tools/${t.slug}`}
                    className="group relative overflow-hidden rounded-[12px] border border-white/[0.07] bg-white/[0.03] p-4 transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.06]"
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-[9px] bg-gradient-to-br ${t.gradient} shadow-[0_6px_16px_-4px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-white/15`}
                      >
                        <Icon
                          className="h-[18px] w-[18px] text-white"
                          strokeWidth={2.2}
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between">
                          <h3 className="text-[14px] font-semibold text-white">
                            {t.name}
                          </h3>
                          <ArrowRight className="h-3.5 w-3.5 text-white/30 transition-all group-hover:translate-x-0.5 group-hover:text-white/70" />
                        </div>
                        <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-white/50">
                          {t.description}
                        </p>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {/* Status footer (Finder-like) */}
            <div className="mt-auto border-t border-white/[0.06] px-5 py-1.5 text-[11.5px] text-white/45">
              {tools.length} items · 0 selected
            </div>
          </div>
        </Window>
      </div>

      <Dock />
    </main>
  );
}
