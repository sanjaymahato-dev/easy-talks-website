# Easy Talks – Soft Skills Institute (website)

Marketing website for **Easy Talks**, a public speaking and leadership development institute in Nepal
(Kathmandu, Pokhara and online).

## Tech stack

| Tool | Version | Why |
| --- | --- | --- |
| Next.js (App Router, Cache Components) | 16.5.1 | Static pages, SEO, image optimisation |
| React | 19.3.1 | UI |
| TypeScript (strict) | 5.x | Type safety |
| Tailwind CSS | 4.3.3 | Design tokens in `app/globals.css` |
| lucide-react | 1.89.0 | Icons |

No backend, database, API keys or Framer Motion. Animations are CSS-only and switch off for visitors
who have reduced motion enabled.

## Run locally

Requires Node.js 20.9+ (tested with Node 24.21 and npm 11.19).

```bash
npm install
npm run dev        # http://localhost:3000
```

Quality checks:

```bash
npm run lint       # ESLint
npx tsc --noEmit   # TypeScript
npm run build      # production build (all routes prerender as static)
npm start          # serve the production build
```

## Environment variables

Copy `.env.example` to `.env.local`. There is only one variable, and it is not a secret:

| Name | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Public URL used for canonical links, `sitemap.xml`, `robots.txt` and Open Graph tags. On Vercel it falls back to the production domain automatically. |

## Project structure

```
app/                    Routes (one folder per page), layout, sitemap, robots, OG image, 404
components/
  ui/                   Button, Container, Eyebrow, SectionHeading, brand icons
  layout/               Header, desktop + mobile navigation, footer, mobile action bar, wordmark
  sections/             Page sections (hero, stats, programs, vision, locations, stories, CTA…)
  media/                MediaFrame (photo or stage illustration) and StageArt
  gallery/              Photo gallery + lightbox, video gallery, placeholders
  forms/                Enrollment inquiry form (WhatsApp)
  contact/              Google Maps embed
data/                   ALL company content – edit these files to update the site
lib/                    Link builders, form validation, SEO metadata, structured data
public/images/          brand/ founder/ training/ gallery/   (authentic photos go here)
public/videos/          Self-hosted MP4 files (optional)
```

## Editing content

All company information lives in `data/`:

| File | Contents |
| --- | --- |
| `data/site.ts` | Name, vision, mission, hours, phone numbers, email, address, social links, statistics |
| `data/programs.ts` | Public Speaking and Leadership Development programs |
| `data/founder.ts` | Company head profile and portrait |
| `data/locations.ts` | Kathmandu / Pokhara / Online, map query |
| `data/media.ts` | Hero, about and program image slots, plus the official logo |
| `data/gallery.ts` | Photo gallery |
| `data/videos.ts` | Video gallery (YouTube IDs or MP4 files) |
| `data/testimonials.ts` | Student success stories (real, approved stories only) |

### Adding photos

1. Put the file in the right folder, e.g. `public/images/gallery/workshop-01.jpg` (JPG/WebP, about 2000px on the long edge is plenty).
2. Add it to the data file with real `width`, `height` and descriptive `alt` text:

```ts
// data/gallery.ts
export const galleryPhotos: GalleryPhoto[] = [
  { src: "/images/gallery/workshop-01.jpg", alt: "Participants practising speeches on stage in Kathmandu", width: 2000, height: 1333, category: "Public Speaking" },
];
```

Hero, about, program and company-head images work the same way in `data/media.ts` and `data/founder.ts`.
Until a slot is filled, a stage illustration is shown, clearly labelled where it stands in for a photo.
Only publish photos the people pictured have agreed to.

### Adding the official logo

Save it as `public/images/brand/logo.svg` (or PNG) and set `media.logo` in `data/media.ts`. The header and
mobile menu switch from the text wordmark to the logo automatically.

### Adding videos

```ts
// data/videos.ts
export const galleryVideos: GalleryVideo[] = [
  { kind: "youtube", title: "Public speaking session highlights", youtubeId: "VIDEO_ID" },
  { kind: "file", title: "Stage practice", src: "/videos/stage-practice.mp4", poster: "/images/gallery/stage-poster.jpg" },
];
```

YouTube is recommended: it is free and does not use your hosting bandwidth. The YouTube player only loads
when the visitor presses play.

## Enrollment form

The form validates input in the browser, then opens WhatsApp (`wa.me/9779763689975`) with the inquiry
prefilled. The visitor presses Send in WhatsApp. An email fallback (`mailto:`) is offered too.
**Nothing is stored or sent by the website itself.** Program pages can preselect a program with
`/enroll?program=public-speaking` or `/enroll?program=leadership-development`.

## Deployment (not yet deployed)

1. Create a GitHub repository and push:
   ```bash
   git init && git add -A && git commit -m "Initial Easy Talks website"
   git branch -M main
   git remote add origin https://github.com/<account>/easy-talks-website.git
   git push -u origin main
   ```
2. In Vercel: **Add New → Project → Import** the repository. The framework is detected automatically.
3. Set `NEXT_PUBLIC_SITE_URL` (e.g. `https://www.easytalks.com.np`) in Project → Settings → Environment Variables.
4. Add the custom domain in Project → Settings → Domains and update DNS where `easytalks.com.np` is managed.
5. After launch, submit `https://<domain>/sitemap.xml` in Google Search Console.

Vercel's free Hobby plan is for non-commercial use; a business website should use the Pro plan
(or another host that supports Next.js).