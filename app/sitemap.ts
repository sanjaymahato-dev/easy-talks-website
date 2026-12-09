import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

const routes: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/programs", priority: 0.9 },
  { path: "/programs/public-speaking", priority: 0.9 },
  { path: "/programs/leadership-development", priority: 0.9 },
  { path: "/enroll", priority: 0.9 },
  { path: "/about", priority: 0.7 },
  { path: "/company-head", priority: 0.6 },
  { path: "/contact", priority: 0.8 },
  { path: "/gallery", priority: 0.5 },
  { path: "/videos", priority: 0.5 },
  { path: "/success-stories", priority: 0.5 },
  { path: "/privacy", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(({ path, priority }) => ({
    url: `${siteUrl}${path}`,
    changeFrequency: "monthly",
    priority,
  }));
}