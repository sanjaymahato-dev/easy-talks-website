import type { SiteImage } from "./media";

export type GalleryCategory = "Public Speaking" | "Leadership" | "Group Activities" | "Events";

export type GalleryPhoto = SiteImage & {
  category: GalleryCategory;
  caption?: string;
};

/**
 * Photo gallery. Add authentic photos to public/images/gallery/ and list
 * them here. Only publish photos the people pictured have agreed to.
 */
export const galleryPhotos: GalleryPhoto[] = [];
