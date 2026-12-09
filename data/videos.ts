/**
 * Video gallery. Supports YouTube videos (recommended: free streaming and
 * no bandwidth cost) or self-hosted MP4 files placed in public/videos/.
 */
export type GalleryVideo =
  | { kind: "youtube"; title: string; youtubeId: string }
  | { kind: "file"; title: string; src: string; poster?: string };

export const galleryVideos: GalleryVideo[] = [];
