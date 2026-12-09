"use client";

import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import type { GalleryVideo } from "@/data/videos";

/** YouTube embeds load only after the visitor presses play (privacy + speed). */
function YouTubeFacade({ video }: { video: Extract<GalleryVideo, { kind: "youtube" }> }) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
        title={video.title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="absolute inset-0 h-full w-full"
      />
    );
  }

  return (
    <button type="button" onClick={() => setPlaying(true)} className="group absolute inset-0">
      <Image
        src={`https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover"
      />
      <span className="absolute inset-0 bg-navy/30 transition-colors group-hover:bg-navy/10" />
      <span className="absolute top-1/2 left-1/2 inline-flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-white shadow-lg">
        <Play aria-hidden="true" className="ml-1 size-7 fill-current" />
      </span>
      <span className="sr-only">Play video: {video.title}</span>
    </button>
  );
}

export function VideoGallery({ videos }: { videos: GalleryVideo[] }) {
  return (
    <ul className="grid gap-8 md:grid-cols-2">
      {videos.map((video) => (
        <li key={video.kind === "youtube" ? video.youtubeId : video.src}>
          <figure>
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-navy">
              {video.kind === "youtube" ? (
                <YouTubeFacade video={video} />
              ) : (
                <video
                  controls
                  preload="none"
                  poster={video.poster}
                  className="absolute inset-0 h-full w-full object-cover"
                >
                  <source src={video.src} type="video/mp4" />
                  Your browser does not support embedded video.
                </video>
              )}
            </div>
            <figcaption className="mt-3 font-medium text-navy">{video.title}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}