# Maskly

> Your disposable identity, beautifully done.

A macOS-themed web app that bundles every temporary identity tool you need —
temp emails, throwaway phone numbers, country-specific addresses, fake
personas, test card numbers and more — behind a single, native-feeling
interface.

Designed to feel like a first-party Apple app: vibrancy materials, traffic
lights, a real Dock, and that quiet, considered motion you only notice when
it's missing.

---

## Tech Stack

- **Next.js 14** (App Router) + **React 18** + **TypeScript**
- **Tailwind CSS v3** with a custom Apple system-color palette
- **lucide-react** icons
- **framer-motion** for choreography
- Deploys to **Vercel** with zero configuration

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repo to GitHub.
2. Import it on [vercel.com/new](https://vercel.com/new).
3. Hit deploy. Done.

## Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout + macOS wallpaper
│   ├── page.tsx             # Landing page (hero + tools grid)
│   ├── globals.css          # Vibrancy / glassmorphism utilities
│   └── tools/
│       ├── page.tsx         # All tools (Finder-like browser)
│       └── [slug]/page.tsx  # Individual tool page (Mail.app-like)
├── components/
│   ├── macos/               # Window, MenuBar, Dock, TrafficLights, Logo
│   └── tool/                # ToolPanel — reusable generator UI
└── lib/
    ├── tools.ts             # Tool registry (icons, gradients, copy)
    └── utils.ts             # cn() helper
```

## Disclaimer

All values produced by Maskly are randomly generated. They are intended
for testing, prototyping and personal-privacy use only. Maskly does not
provide real identities, real card numbers, or real bank details.
