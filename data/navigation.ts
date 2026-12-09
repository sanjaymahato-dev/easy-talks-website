export type NavItem = { href: string; label: string };

export const primaryNav: NavItem[] = [
  { href: "/about", label: "About" },
  { href: "/programs", label: "Programs" },
  { href: "/company-head", label: "Company Head" },
  { href: "/gallery", label: "Gallery" },
  { href: "/success-stories", label: "Success Stories" },
  { href: "/contact", label: "Contact" },
];

export const footerNav: { title: string; items: NavItem[] }[] = [
  {
    title: "Programs",
    items: [
      { href: "/programs", label: "All programs" },
      { href: "/programs/public-speaking", label: "Public Speaking" },
      { href: "/programs/leadership-development", label: "Leadership Development" },
      { href: "/enroll", label: "Enrollment inquiry" },
    ],
  },
  {
    title: "Institute",
    items: [
      { href: "/about", label: "About us" },
      { href: "/company-head", label: "Our company head" },
      { href: "/gallery", label: "Photo gallery" },
      { href: "/videos", label: "Video gallery" },
      { href: "/success-stories", label: "Success stories" },
      { href: "/privacy", label: "Privacy policy" },
    ],
  },
];
