"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return <div className="h-[15px] w-[15px]" aria-hidden />;
  }

  const isDark = (theme === "system" ? resolvedTheme : theme) !== "light";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="rounded p-0.5 hover:bg-white/15"
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      title={`Switch to ${isDark ? "light" : "dark"} mode`}
    >
      {isDark ? (
        <Sun className="h-[15px] w-[15px]" strokeWidth={1.8} />
      ) : (
        <Moon className="h-[15px] w-[15px]" strokeWidth={1.8} />
      )}
    </button>
  );
}
