import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { ToastProvider } from "@/components/ui/Toast";
import { CommandPalette } from "@/components/ui/CommandPalette";

export const metadata: Metadata = {
  title: "Maskly — Disposable identity, beautifully done",
  description:
    "Temporary emails, phone numbers, addresses and identities for 190+ countries. Privacy-first, no signup needed.",
  keywords: [
    "temporary email",
    "temp mail",
    "disposable email",
    "temp phone number",
    "fake address generator",
    "identity generator",
    "temp sms",
  ],
  authors: [{ name: "Maskly" }],
  openGraph: {
    title: "Maskly — Disposable identity, beautifully done",
    description:
      "All your temporary identity tools in one quiet, beautiful place.",
    type: "website",
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/apple-icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <ToastProvider>
            <div className="macos-wallpaper" />
            {children}
            <CommandPalette />
          </ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
