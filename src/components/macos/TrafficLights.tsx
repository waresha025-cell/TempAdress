"use client";

import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  /** when true, hover reveals close/minimize/maximize glyphs like real macOS */
  interactive?: boolean;
};

export function TrafficLights({ className, interactive = true }: Props) {
  return (
    <div className={cn("flex items-center gap-2 group/lights", className)}>
      <button
        aria-label="Close window"
        className="relative h-3 w-3 rounded-full bg-traffic-red shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2)] transition-transform active:scale-90"
      >
        {interactive && (
          <span className="absolute inset-0 hidden items-center justify-center text-[8px] font-bold text-black/70 group-hover/lights:flex">
            ×
          </span>
        )}
      </button>
      <button
        aria-label="Minimize window"
        className="relative h-3 w-3 rounded-full bg-traffic-yellow shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2)] transition-transform active:scale-90"
      >
        {interactive && (
          <span className="absolute inset-0 hidden items-center justify-center text-[10px] font-bold leading-none text-black/70 group-hover/lights:flex">
            −
          </span>
        )}
      </button>
      <button
        aria-label="Maximize window"
        className="relative h-3 w-3 rounded-full bg-traffic-green shadow-[inset_0_0_0_0.5px_rgba(0,0,0,0.2)] transition-transform active:scale-90"
      >
        {interactive && (
          <span className="absolute inset-0 hidden items-center justify-center text-[8px] font-bold text-black/70 group-hover/lights:flex">
            ⤢
          </span>
        )}
      </button>
    </div>
  );
}
