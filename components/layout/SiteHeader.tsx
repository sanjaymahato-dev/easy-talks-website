import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { whatsappHref, defaultWhatsappMessage } from "@/lib/links";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DesktopNav } from "./DesktopNav";
import { MobileNav } from "./MobileNav";
import { Wordmark } from "./Wordmark";

function AnnouncementBar() {
  return (
    <div className="surface-dark bg-navy text-white">
      <Container className="flex min-h-10 items-center justify-center gap-x-4 py-2 text-center text-xs sm:text-sm">
        <p>
          <span className="font-semibold">15-day programs</span>
          <span className="text-mist"> in Public Speaking &amp; Leadership · Kathmandu · Pokhara · Online</span>
        </p>
        <a
          href={whatsappHref(defaultWhatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden items-center gap-1 font-semibold text-white underline-offset-4 hover:underline sm:inline-flex"
        >
          Ask on WhatsApp
          <ArrowRight aria-hidden="true" className="size-3.5" />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Container>
    </div>
  );
}

export function SiteHeader() {
  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-40 border-b border-line/80 bg-white/95 backdrop-blur supports-backdrop-filter:bg-white/85">
        <Container className="flex h-18 items-center justify-between gap-6">
          <Link href="/" aria-label="Easy Talks home" className="shrink-0 rounded-md">
            <Wordmark />
          </Link>
          <DesktopNav />
          <div className="flex items-center gap-3">
            <div className="hidden md:block">
              <ButtonLink href="/enroll">Enroll Now</ButtonLink>
            </div>
            <MobileNav />
          </div>
        </Container>
      </header>
    </>
  );
}