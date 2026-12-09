import { ArrowRight, Award, CalendarDays, MapPin } from "lucide-react";
import { company } from "@/data/site";
import { media } from "@/data/media";
import { programDetails } from "@/data/programs";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/media/MediaFrame";

export function HomeHero() {
  return (
    <section aria-labelledby="hero-title" className="surface-dark relative overflow-hidden bg-navy text-white">
      <div
        aria-hidden="true"
        className="animate-beam pointer-events-none absolute -top-40 left-1/2 h-[160%] w-[38rem] -translate-x-1/2 bg-white/[0.035] [clip-path:polygon(42%_0,58%_0,100%_100%,0_100%)] lg:left-[62%]"
      />
      <Container className="relative grid items-center gap-12 pt-14 pb-28 sm:pt-20 lg:grid-cols-12 lg:gap-10 lg:pt-24 lg:pb-36">
        <div className="lg:col-span-7">
          <Eyebrow tone="dark" className="animate-rise mb-6">
            {company.brandLine} · Est. {company.established}
          </Eyebrow>
          <h1
            id="hero-title"
            className="animate-rise text-[2.75rem] leading-[1.02] font-medium sm:text-6xl lg:text-7xl [--delay:80ms]"
          >
            Your Voice.
            <br />
            Your Confidence.
            <br />
            Your <em className="text-accent">Leadership.</em>
          </h1>
          <p className="animate-rise mt-7 font-display text-2xl text-white italic sm:text-3xl [--delay:160ms]">
            {company.subheadline}
          </p>
          <p className="animate-rise mt-5 max-w-xl text-lg leading-relaxed text-mist [--delay:220ms]">
            {company.supportingMessage}
          </p>
          <div className="animate-rise mt-9 flex flex-col gap-3 sm:flex-row [--delay:280ms]">
            <ButtonLink href="/enroll" size="lg">
              Enroll / Inquire Now
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
            <ButtonLink href="/programs" variant="outline-light" size="lg">
              Explore Programs
            </ButtonLink>
          </div>
          <ul className="animate-rise mt-10 flex flex-wrap gap-x-6 gap-y-3 text-sm text-mist [--delay:340ms]">
            <li className="flex items-center gap-2">
              <CalendarDays aria-hidden="true" className="size-4 text-accent" />
              15-day programs
            </li>
            <li className="flex items-center gap-2">
              <MapPin aria-hidden="true" className="size-4 text-accent" />
              Kathmandu · Pokhara · Online
            </li>
            <li className="flex items-center gap-2">
              <Award aria-hidden="true" className="size-4 text-accent" />
              {programDetails.certificate}
            </li>
          </ul>
        </div>

        <div className="animate-rise relative lg:col-span-5 [--delay:200ms]">
          <MediaFrame
            image={media.hero}
            variant="podium"
            priority
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="aspect-[4/5] rounded-[2rem] ring-1 ring-white/10 sm:aspect-[5/4] lg:aspect-[4/5]"
          />
          <div className="absolute -bottom-6 left-6 rounded-2xl bg-white px-5 py-4 text-navy shadow-xl shadow-navy/30 sm:left-auto sm:-right-4">
            <p className="text-xs font-semibold tracking-[0.16em] text-muted uppercase">Find your voice</p>
            <p className="mt-1 font-display text-xl">On stage. In class. Online.</p>
          </div>
        </div>
      </Container>
    </section>
  );
}