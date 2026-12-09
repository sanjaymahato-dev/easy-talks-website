import Image from "next/image";
import { ImageIcon } from "lucide-react";
import type { SiteImage } from "@/data/media";
import { cn } from "@/lib/cn";
import { StageArt, type StageArtVariant } from "./StageArt";

/**
 * Shows an authentic photo when one is configured, otherwise the stage
 * illustration. `placeholderLabel` marks slots that are waiting for a real
 * photograph, so the illustration is never mistaken for one.
 */
export function MediaFrame({
  image,
  variant = "podium",
  placeholderLabel,
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  className,
}: {
  image: SiteImage | null;
  variant?: StageArtVariant;
  placeholderLabel?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden bg-navy", className)}>
      {image ? (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes={sizes}
          priority={priority}
          className="h-full w-full object-cover"
        />
      ) : (
        <>
          <StageArt variant={variant} />
          {placeholderLabel && (
            <p className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-sm">
              <ImageIcon aria-hidden="true" className="size-3.5" />
              {placeholderLabel}
            </p>
          )}
        </>
      )}
    </div>
  );
}
