/**
 * Student success stories. Easy Talks confirms success stories exist, but
 * none have been supplied yet. Add only real stories, with the student's
 * permission to publish their name (and photo, if used).
 */
export type Testimonial = {
  quote: string;
  name: string;
  /** e.g. "Public Speaking participant, Kathmandu" */
  context?: string;
  photo?: { src: string; alt: string };
};

export const testimonials: Testimonial[] = [];
