import { Camera, Film } from "lucide-react";
import { StageArt, type StageArtVariant } from "@/components/media/StageArt";

/** Empty-state tiles shown until authentic media is added. */
export function GalleryPlaceholder({ kind }: { kind: "photos" | "videos" }) {
  const Icon = kind === "photos" ? Camera : Film;
  const variants: StageArtVariant[] = kind === "photos" ? ["audience", "podium", "audience"] : ["podium", "audience"];
  return (
    <div>
      <ul aria-hidden="true" className={`grid gap-4 ${kind === "photos" ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
        {variants.map((variant, i) => (
          <li key={i} className={`overflow-hidden rounded-2xl opacity-80 ${kind === "photos" ? "aspect-[4/5]" : "aspect-video"}`}>
            <StageArt variant={variant} />
          </li>
        ))}
      </ul>
      <div className="mx-auto mt-10 max-w-xl text-center">
        <Icon aria-hidden="true" className="mx-auto size-8 text-royal" />
        <p className="mt-4 font-display text-2xl text-navy">
          {kind === "photos" ? "Training photos are on their way." : "Training videos are on their way."}
        </p>
        <p className="mt-3 leading-relaxed text-muted">
          {kind === "photos"
            ? "We are preparing authentic photographs from our classes, stage sessions and group activities. The illustrations above are placeholders, not photos of our classes."
            : "Recordings from our sessions will be added here soon. The illustrations above are placeholders."}
        </p>
      </div>
    </div>
  );
}