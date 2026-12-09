import Image from "next/image";
import { media } from "@/data/media";
import { company } from "@/data/site";
import { cn } from "@/lib/cn";

/**
 * Text-based brand treatment. Replaced automatically by the official logo
 * once media.logo is set in data/media.ts.
 */
export function Wordmark({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  if (media.logo) {
    return (
      <Image
        src={media.logo.src}
        alt={company.brandLine}
        width={media.logo.width}
        height={media.logo.height}
        className={cn("h-10 w-auto", className)}
        priority
      />
    );
  }

  return (
    <span className={cn("flex flex-col leading-none", className)}>
      <span
        className={cn(
          "font-display text-[1.6rem] font-semibold tracking-tight",
          tone === "dark" ? "text-navy" : "text-white",
        )}
      >
        Easy Talks<span className="text-accent">.</span>
      </span>
      <span
        className={cn(
          "mt-1 text-[0.62rem] font-semibold tracking-[0.24em] uppercase",
          tone === "dark" ? "text-muted" : "text-mist",
        )}
      >
        {company.institute}
      </span>
    </span>
  );
}
