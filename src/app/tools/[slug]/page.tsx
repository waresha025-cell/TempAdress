import { Dock } from "@/components/macos/Dock";
import { MenuBar } from "@/components/macos/MenuBar";
import { Window } from "@/components/macos/Window";
import { getToolBySlug, tools } from "@/lib/tools";
import { ToolPanel } from "@/components/tool/ToolPanel";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return tools.map((t) => ({ slug: t.slug }));
}

export default function ToolPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams?: { country?: string };
}) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  const Icon = tool.icon;
  const initialCountry = (searchParams?.country || "US").toUpperCase();

  return (
    <main className="relative min-h-screen pt-7">
      <MenuBar />

      <div className="mx-auto max-w-6xl px-4 py-10 pb-32 sm:px-6 lg:px-8">
        <Link
          href="/tools"
          className="mb-4 inline-flex items-center gap-1.5 text-[13px] text-white/55 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          All tools
        </Link>

        <Window
          title={tool.name}
          subtitle={`— ${tool.short}`}
          sidebar={
            <nav className="space-y-0.5">
              <div className="mb-2 px-2 text-[10.5px] uppercase tracking-[0.16em] text-white/40">
                Tools
              </div>
              {tools.map((t) => {
                const I = t.icon;
                const active = t.slug === tool.slug;
                return (
                  <Link
                    key={t.slug}
                    href={`/tools/${t.slug}`}
                    className={`flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-[13px] transition-colors ${
                      active
                        ? "bg-apple-blue/90 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                        : "text-white/75 hover:bg-white/[0.06]"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 items-center justify-center rounded-[5px] bg-gradient-to-br ${t.gradient}`}
                    >
                      <I className="h-3 w-3 text-white" strokeWidth={2.4} />
                    </span>
                    <span className="truncate">{t.name}</span>
                  </Link>
                );
              })}
            </nav>
          }
        >
          {/* Header strip inside window */}
          <div className="flex items-center gap-4 border-b border-white/[0.06] px-7 py-5">
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-[11px] bg-gradient-to-br ${tool.gradient} shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,255,255,0.25)] ring-1 ring-white/15`}
            >
              <Icon className="h-6 w-6 text-white" strokeWidth={2.2} />
            </div>
            <div className="flex-1">
              <h1 className="text-[20px] font-semibold tracking-tight text-white">
                {tool.name}
              </h1>
              <p className="text-[13px] text-white/55">{tool.description}</p>
            </div>
            <span className="rounded-full border border-apple-green/30 bg-apple-green/10 px-2.5 py-0.5 text-[11px] font-medium text-apple-green">
              Free
            </span>
          </div>

          {/* Tool body */}
          <div className="p-7">
            <ToolPanel
              slug={tool.slug}
              gradient={tool.gradient}
              initialCountry={initialCountry}
            />
          </div>
        </Window>
      </div>

      <Dock />
    </main>
  );
}
