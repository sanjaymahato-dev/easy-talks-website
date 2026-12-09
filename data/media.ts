/**
 * Replaceable image slots used across the site.
 *
 * Every slot is null until authentic Easy Talks photographs are supplied.
 * While null, a stage-themed illustration is shown instead (never a stock
 * photo presented as the company's own).
 *
 * To use a photo: put the file in public/images/<folder>/ and set the slot, e.g.
 * hero: { src: "/images/training/stage-01.jpg", alt: "...", width: 1600, height: 1200 }
 */
export type SiteImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type MediaSlot = "hero" | "about" | "publicSpeaking" | "leadership" | "logo";

export const media: Record<MediaSlot, SiteImage | null> = {
  hero: null, // public/images/training/
  about: null, // public/images/training/
  publicSpeaking: null, // public/images/training/
  leadership: null, // public/images/training/
  logo: null, // public/images/brand/ (official logo file from Easy Talks)
};
