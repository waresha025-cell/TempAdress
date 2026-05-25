"use client";

import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { Apple, Battery, Search, Wifi } from "lucide-react";
import { useEffect, useState } from "react";

const items = ["Maskly", "File", "Edit", "View", "Tools", "Window", "Help"];

export function MenuBar() {
  const [time, setTime] = useState<string>("");
  const [date, setDate] = useState<string>("");

  useEffect(() => {
    const update = () => {
      const d = new Date();
      setTime(
        d.toLocaleTimeString("en-US", {
          hour: "numeric",
          minute: "2-digit",
        })
      );
      setDate(
        d.toLocaleDateString("en-US", {
          weekday: "short",
          month: "short",
          day: "numeric",
        })
      );
    };
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);

  function triggerCmdK() {
    const ev = new KeyboardEvent("keydown", {
      key: "k",
      metaKey: true,
      bubbles: true,
    });
    window.dispatchEvent(ev);
  }

  return (
    <div className="vibrancy-titlebar fixed inset-x-0 top-0 z-50 h-7 px-3">
      <div className="flex h-full items-center justify-between text-[13px] text-white/90">
        {/* Left — apple + app menus */}
        <div className="flex items-center gap-4">
          <Apple className="h-[15px] w-[15px]" strokeWidth={2.4} />
          {items.map((it, i) => (
            <button
              key={it}
              className={`hover:rounded hover:bg-white/15 hover:px-1.5 ${
                i === 0 ? "font-semibold" : "font-normal"
              } leading-none transition-colors`}
            >
              {it}
            </button>
          ))}
        </div>

        {/* Right — status icons + clock */}
        <div className="flex items-center gap-3 text-white/85">
          <Battery className="h-[15px] w-[15px]" strokeWidth={1.8} />
          <Wifi className="h-[14px] w-[14px]" strokeWidth={1.8} />
          <button
            onClick={triggerCmdK}
            className="rounded p-0.5 hover:bg-white/15"
            aria-label="Open Spotlight"
            title="Spotlight (⌘K)"
          >
            <Search className="h-[13px] w-[13px]" strokeWidth={2} />
          </button>
          <ThemeToggle />
          <span className="ml-1 tabular-nums">
            {date} &nbsp;{time}
          </span>
        </div>
      </div>
    </div>
  );
}
