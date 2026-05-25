import { cn } from "@/lib/utils";

type Props = {
  size?: number;
  className?: string;
  withWordmark?: boolean;
};

/**
 * Maskly app icon — Apple-style squircle with a domino-mask "M" glyph.
 * Uses an SVG superellipse path for an authentic macOS look.
 */
export function Logo({ size = 56, className, withWordmark = false }: Props) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 1024 1024"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_8px_24px_rgba(0,122,255,0.4)]"
      >
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5E5CE6" />
            <stop offset="55%" stopColor="#007AFF" />
            <stop offset="100%" stopColor="#0051D5" />
          </linearGradient>
          <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.35" />
            <stop offset="60%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
          <filter id="innerShadow">
            <feGaussianBlur in="SourceAlpha" stdDeviation="6" />
            <feOffset dy="2" />
            <feComposite in2="SourceAlpha" operator="arithmetic" k2="-1" k3="1" result="shadowDiff" />
            <feFlood floodColor="#000000" floodOpacity="0.25" />
            <feComposite in2="shadowDiff" operator="in" />
            <feComposite in2="SourceGraphic" operator="over" />
          </filter>
        </defs>

        {/* Apple super-ellipse (squircle) — n=5 */}
        <path
          d="M512 0
             C 200 0, 0 200, 0 512
             C 0 824, 200 1024, 512 1024
             C 824 1024, 1024 824, 1024 512
             C 1024 200, 824 0, 512 0 Z"
          fill="url(#bg)"
        />
        {/* Better squircle approximation using cubic beziers */}
        <path
          d="M0 512
             C 0 144, 144 0, 512 0
             C 880 0, 1024 144, 1024 512
             C 1024 880, 880 1024, 512 1024
             C 144 1024, 0 880, 0 512 Z"
          fill="url(#bg)"
        />

        {/* Mask glyph — stylized "M" with eye slits */}
        <g filter="url(#innerShadow)">
          {/* Mask body */}
          <path
            d="M232 380
               Q 232 320, 292 320
               L 432 320
               Q 472 320, 492 360
               L 512 400
               L 532 360
               Q 552 320, 592 320
               L 732 320
               Q 792 320, 792 380
               L 792 600
               Q 792 720, 672 720
               Q 592 720, 552 660
               L 512 600
               L 472 660
               Q 432 720, 352 720
               Q 232 720, 232 600 Z"
            fill="#ffffff"
            opacity="0.97"
          />
          {/* Eye slits (mask cuts) */}
          <ellipse cx="356" cy="500" rx="44" ry="26" fill="url(#bg)" />
          <ellipse cx="668" cy="500" rx="44" ry="26" fill="url(#bg)" />
        </g>

        {/* Top gloss highlight */}
        <path
          d="M0 512
             C 0 144, 144 0, 512 0
             C 880 0, 1024 144, 1024 512
             L 1024 380
             C 900 240, 720 180, 512 180
             C 304 180, 124 240, 0 380 Z"
          fill="url(#gloss)"
        />
      </svg>

      {withWordmark && (
        <div className="flex flex-col leading-none">
          <span className="text-[20px] font-semibold tracking-tight text-white">
            Maskly
          </span>
          <span className="mt-1 text-[10px] uppercase tracking-[0.18em] text-white/40">
            Disposable Identity
          </span>
        </div>
      )}
    </div>
  );
}
