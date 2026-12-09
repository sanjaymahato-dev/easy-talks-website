import { cn } from "@/lib/cn";

export type StageArtVariant = "podium" | "audience" | "portrait";

/**
 * Stage-themed illustration used wherever an authentic Easy Talks photo has
 * not been supplied yet. Purely decorative SVG: no gradients or IDs, so it
 * is safe to render many times on a page.
 */
export function StageArt({
  variant = "podium",
  className,
}: {
  variant?: StageArtVariant;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 600 600"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
      className={cn("block h-full w-full", className)}
    >
      <rect width="600" height="600" fill="#0B1B33" />

      {/* Curtains */}
      <g fill="#16305A">
        <path d="M0 0h70c-8 120 12 260-6 420-6 60-30 120-64 180V0z" />
        <path d="M600 0h-70c8 120-12 260 6 420 6 60 30 120 64 180V0z" />
      </g>
      <g stroke="#0B1B33" strokeWidth="3" opacity="0.6">
        <path d="M22 0c4 160-4 360-22 560" />
        <path d="M46 0c6 160 0 330-16 520" />
        <path d="M578 0c-4 160 4 360 22 560" />
        <path d="M554 0c-6 160 0 330 16 520" />
      </g>
      <path d="M0 0h600v34c-60 18-120 18-150 4-40 18-110 18-150 0-40 18-110 18-150 0-30 14-90 14-150-4z" fill="#16305A" />

      {/* Spotlight */}
      <g className="animate-beam">
        <path d="M270 0h60l150 520H120z" fill="#FFFFFF" opacity="0.05" />
        <path d="M285 0h30l105 520H180z" fill="#FFFFFF" opacity="0.05" />
      </g>

      {/* Stage floor */}
      <ellipse cx="300" cy="520" rx="230" ry="34" fill="#FFFFFF" opacity="0.08" />
      <path d="M40 548h520" stroke="#D7262E" strokeWidth="4" />
      <rect x="40" y="552" width="520" height="48" fill="#16305A" />

      {variant === "podium" && (
        <g>
          <path d="M248 382h104l-12 138h-80z" fill="#16305A" stroke="#1F4FD1" strokeWidth="2" />
          <rect x="240" y="370" width="120" height="16" rx="3" fill="#1F4FD1" />
          <path d="M300 370v-58" stroke="#B4C0D4" strokeWidth="4" strokeLinecap="round" />
          <path d="M300 312l22-26" stroke="#B4C0D4" strokeWidth="4" strokeLinecap="round" />
          <rect x="314" y="266" width="18" height="30" rx="9" transform="rotate(40 323 281)" fill="#FFFFFF" />
          <path d="M276 440h48" stroke="#D7262E" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {variant === "portrait" && (
        <g fill="#16305A" stroke="#1F4FD1" strokeWidth="2">
          <circle cx="300" cy="300" r="70" />
          <path d="M170 520c0-90 58-140 130-140s130 50 130 140z" />
        </g>
      )}

      {variant === "audience" && (
        <g>
          <path d="M300 370v-58" stroke="#B4C0D4" strokeWidth="4" strokeLinecap="round" />
          <rect x="290" y="286" width="20" height="34" rx="10" fill="#FFFFFF" />
          <path d="M268 520c0-70 14-120 32-140 18 20 32 70 32 140z" fill="#1F4FD1" />
          <g fill="#16305A">
            {[90, 150, 210, 270, 330, 390, 450, 510].map((x) => (
              <g key={x}>
                <circle cx={x} cy="566" r="18" />
                <rect x={x - 26} y="580" width="52" height="30" rx="14" />
              </g>
            ))}
          </g>
        </g>
      )}
    </svg>
  );
}
