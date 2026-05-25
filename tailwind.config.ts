import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          "SF Pro Display",
          "SF Pro Text",
          "Inter",
          "system-ui",
          "sans-serif",
        ],
        mono: [
          "SF Mono",
          "ui-monospace",
          "Menlo",
          "Monaco",
          "Cascadia Code",
          "JetBrains Mono",
          "monospace",
        ],
      },
      colors: {
        // Apple system colors (macOS Sonoma/Sequoia)
        apple: {
          blue: "#007AFF",
          indigo: "#5E5CE6",
          purple: "#AF52DE",
          pink: "#FF2D55",
          red: "#FF3B30",
          orange: "#FF9500",
          yellow: "#FFCC00",
          green: "#34C759",
          mint: "#00C7BE",
          teal: "#30B0C7",
          cyan: "#32ADE6",
          gray: "#8E8E93",
        },
        // Window chrome / vibrancy materials
        window: {
          DEFAULT: "rgba(28, 28, 30, 0.72)",
          light: "rgba(255, 255, 255, 0.72)",
          sidebar: "rgba(40, 40, 42, 0.6)",
          sidebarLight: "rgba(245, 245, 247, 0.6)",
          border: "rgba(255, 255, 255, 0.08)",
          borderLight: "rgba(0, 0, 0, 0.08)",
        },
        traffic: {
          red: "#FF5F57",
          yellow: "#FEBC2E",
          green: "#28C840",
        },
      },
      borderRadius: {
        window: "12px",
        squircle: "22.37%",
      },
      backdropBlur: {
        vibrancy: "30px",
      },
      boxShadow: {
        window:
          "0 20px 60px -15px rgba(0, 0, 0, 0.45), 0 0 0 0.5px rgba(255, 255, 255, 0.1) inset, 0 1px 0 0 rgba(255, 255, 255, 0.08) inset",
        "window-light":
          "0 20px 60px -15px rgba(0, 0, 0, 0.18), 0 0 0 0.5px rgba(0, 0, 0, 0.06) inset",
        dock:
          "0 10px 40px -10px rgba(0, 0, 0, 0.5), 0 0 0 0.5px rgba(255, 255, 255, 0.18) inset, 0 1px 0 0 rgba(255, 255, 255, 0.15) inset",
        "icon-glow": "0 8px 24px -4px rgba(0, 122, 255, 0.5)",
      },
      keyframes: {
        "fade-in": {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "dock-bounce": {
          "0%, 100%": { transform: "translateY(0) scale(1)" },
          "50%": { transform: "translateY(-8px) scale(1.08)" },
        },
        "wallpaper-drift": {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "50%": { transform: "translate(20px, -20px) scale(1.05)" },
        },
      },
      animation: {
        "fade-in": "fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
        "scale-in": "scale-in 0.25s cubic-bezier(0.16, 1, 0.3, 1)",
        "dock-bounce": "dock-bounce 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
        "wallpaper-drift": "wallpaper-drift 20s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
