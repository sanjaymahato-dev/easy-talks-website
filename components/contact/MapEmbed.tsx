import { ExternalLink } from "lucide-react";
import { mapQuery } from "@/data/locations";
import { contact } from "@/data/site";
import { googleMapsEmbedSrc, googleMapsSearchHref } from "@/lib/links";

export function MapEmbed() {
  return (
    <figure className="overflow-hidden rounded-[1.75rem] ring-1 ring-line">
      <iframe
        src={googleMapsEmbedSrc(mapQuery)}
        title={`Map showing ${contact.address.full}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="block aspect-[4/3] w-full border-0 bg-paper sm:aspect-[16/9]"
      />
      <figcaption className="flex flex-wrap items-center justify-between gap-3 bg-white px-5 py-4 text-sm">
        <span className="text-muted">{contact.address.full}</span>
        <a
          href={googleMapsSearchHref(mapQuery)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 font-semibold text-royal underline-offset-4 hover:underline"
        >
          Open in Google Maps
          <ExternalLink aria-hidden="true" className="size-4" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </figcaption>
    </figure>
  );
}