"use client";

import { cn } from "@/lib/utils";
import { TrafficLights } from "./TrafficLights";
import { type ReactNode } from "react";

type Props = {
  title?: string;
  subtitle?: string;
  toolbar?: ReactNode;
  children: ReactNode;
  className?: string;
  innerClassName?: string;
  /** show a sidebar like Finder/Mail */
  sidebar?: ReactNode;
};

export function Window({
  title,
  subtitle,
  toolbar,
  children,
  className,
  innerClassName,
  sidebar,
}: Props) {
  return (
    <div
      className={cn(
        "vibrancy-dark relative overflow-hidden rounded-[12px] shadow-window noise",
        className
      )}
    >
      {/* Title bar */}
      <div className="vibrancy-titlebar relative flex h-[38px] items-center px-4">
        <TrafficLights />
        <div className="pointer-events-none absolute inset-x-0 flex items-center justify-center gap-2">
          {title && (
            <span className="text-[13px] font-semibold tracking-tight text-white/85">
              {title}
            </span>
          )}
          {subtitle && (
            <span className="text-[12px] text-white/45">{subtitle}</span>
          )}
        </div>
        {toolbar && (
          <div className="ml-auto flex items-center gap-1.5">{toolbar}</div>
        )}
      </div>

      {/* Body */}
      <div className={cn("flex", innerClassName)}>
        {sidebar && (
          <aside className="vibrancy-sidebar w-[220px] shrink-0 border-r border-white/[0.06] p-3">
            {sidebar}
          </aside>
        )}
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}
