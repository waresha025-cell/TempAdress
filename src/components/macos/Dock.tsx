"use client";

import { tools } from "@/lib/tools";
import { cn } from "@/lib/utils";
import { Code2, Folder, Github, Tags, Trash2 } from "lucide-react";
import Link from "next/link";

type DockItemProps = {
  href: string;
  label: string;
  gradient?: string;
  children: React.ReactNode;
  isActive?: boolean;
};

function DockItem({ href, label, gradient, children, isActive }: DockItemProps) {
  return (
    <Link href={href} className="group/item relative flex flex-col items-center">
      {/* Tooltip */}
      <span className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-black/80 px-2 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur transition-opacity group-hover/item:opacity-100">
        {label}
      </span>
      <div
        className={cn(
          "relative flex h-12 w-12 items-center justify-center rounded-[12px] transition-all duration-200 ease-out group-hover/item:-translate-y-2 group-hover/item:scale-[1.18]",
          gradient
            ? `bg-gradient-to-br ${gradient} shadow-[0_8px_20px_-6px_rgba(0,0,0,0.5)] ring-1 ring-white/20`
            : "bg-white/10 ring-1 ring-white/15"
        )}
      >
        {children}
      </div>
      {isActive && (
        <span className="absolute -bottom-1.5 h-1 w-1 rounded-full bg-white/80" />
      )}
    </Link>
  );
}

export function Dock() {
  return (
    <div className="fixed inset-x-0 bottom-3 z-40 flex justify-center px-4">
      <div className="vibrancy-dock flex items-end gap-2 rounded-2xl px-3 py-2 shadow-dock">
        <DockItem href="/" label="Maskly Home" gradient="from-[#5E5CE6] to-[#007AFF]" isActive>
          <span className="text-lg font-bold text-white">M</span>
        </DockItem>

        <div className="mx-1 h-12 w-px self-center bg-white/15" />

        {tools.slice(0, 6).map((t) => {
          const Icon = t.icon;
          return (
            <DockItem
              key={t.slug}
              href={`/tools/${t.slug}`}
              label={t.name}
              gradient={t.gradient}
            >
              <Icon className="h-5 w-5 text-white" strokeWidth={2.2} />
            </DockItem>
          );
        })}

        <div className="mx-1 h-12 w-px self-center bg-white/15" />

        <DockItem href="/tools" label="All Tools">
          <Folder className="h-5 w-5 text-white/90" strokeWidth={2} />
        </DockItem>
        <DockItem href="/api" label="API Docs">
          <Code2 className="h-5 w-5 text-white/90" strokeWidth={2} />
        </DockItem>
        <DockItem href="/pricing" label="Pricing">
          <Tags className="h-5 w-5 text-white/90" strokeWidth={2} />
        </DockItem>
        <DockItem
          href="https://github.com/waresha025-cell/TempAdress"
          label="GitHub"
        >
          <Github className="h-5 w-5 text-white/90" strokeWidth={2} />
        </DockItem>
        <DockItem href="#" label="Trash">
          <Trash2 className="h-5 w-5 text-white/90" strokeWidth={2} />
        </DockItem>
      </div>
    </div>
  );
}
