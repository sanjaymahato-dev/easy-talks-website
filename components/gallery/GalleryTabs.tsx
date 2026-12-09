import Link from "next/link";
import { Camera, Film } from "lucide-react";
import { cn } from "@/lib/cn";

export function GalleryTabs({ current }: { current: "photos" | "videos" }) {
  const tabs = [
    { id: "photos", href: "/gallery", label: "Photos", Icon: Camera },
    { id: "videos", href: "/videos", label: "Videos", Icon: Film },
  ] as const;
  return (
    <nav aria-label="Gallery type">
      <ul className="inline-flex rounded-full bg-white/10 p-1">
        {tabs.map(({ id, href, label, Icon }) => {
          const active = id === current;
          return (
            <li key={id}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors",
                  active ? "bg-white text-navy" : "text-white hover:bg-white/10",
                )}
              >
                <Icon aria-hidden="true" className="size-4" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}