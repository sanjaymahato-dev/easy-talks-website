import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { programs } from "@/data/programs";
import { galleryPhotos } from "@/data/gallery";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { MediaFrame } from "@/components/media/MediaFrame";
import { StageArt } from "@/components/media/StageArt";
import { HomeHero } from "@/components/sections/HomeHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { ProgramCard } from "@/components/sections/ProgramCard";
import { ProgramFacts } from "@/components/sections/ProgramFacts";
import { VisionMission } from "@/components/sections/VisionMission";
import { CompanyHeadFeature } from "@/components/sections/CompanyHeadFeature";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { StoriesSection } from "@/components/sections/StoriesSection";
import { CtaBand } from "@/components/sections/CtaBand";

const publicSpeaking = programs[0];

export default function HomePage() {
  const previewPhotos = galleryPhotos.slice(0, 3);

  return (
    <>
      <HomeHero />
      <StatsBand />

      <section aria-labelledby="programs-title" className="py-20 lg:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              id="programs-title"
              eyebrow="Our training programs"
              title="Two programs. One stage."
              intro="Practical, interactive training that takes you from hesitation to confident speaking, and from confident speaking to effective leadership."
            />
            <ButtonLink href="/programs" variant="outline" className="self-start lg:self-auto">
              All program details
              <ArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            {programs.map((program, index) => (
              <ProgramCard key={program.slug} program={program} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="familiar-title" className="bg-paper py-20 lg:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow className="mb-4">Sound familiar?</Eyebrow>
            <h2 id="familiar-title" className="text-3xl leading-[1.1] font-medium text-navy sm:text-4xl lg:text-5xl">
              Stage fear is common. Staying stuck with it is optional.
            </h2>
            <ul className="mt-10 space-y-5">
              {publicSpeaking.audience.map((item) => (
                <li key={item} className="reveal flex gap-4 text-lg text-ink">
                  <span aria-hidden="true" className="mt-3 h-0.5 w-6 shrink-0 bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-10 text-lg leading-relaxed text-muted">
              Our Public Speaking program is built for exactly this: to help you overcome stage fear, express ideas
              clearly and speak confidently in public.
            </p>
            <div className="mt-8">
              <ButtonLink href="/programs/public-speaking" variant="secondary">
                Explore Public Speaking
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <MediaFrame
              image={null}
              variant="audience"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="reveal aspect-square rounded-[2rem]"
            />
          </div>
        </Container>
      </section>

      <section aria-labelledby="format-title" className="surface-dark bg-navy py-20 text-white lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <Eyebrow tone="dark" className="mb-4">
                How the training works
              </Eyebrow>
              <h2 id="format-title" className="text-3xl leading-[1.1] font-medium sm:text-4xl lg:text-5xl">
                15 days. Practical sessions. A certificate at the end.
              </h2>
            </div>
            <p className="text-lg leading-relaxed text-mist lg:col-span-5">
              Both programs follow the same format, so you can choose the class type and location that fit your life.
            </p>
          </div>
          <ProgramFacts tone="dark" className="mt-12" />
        </Container>
      </section>

      <VisionMission />
      <CompanyHeadFeature />
      <LocationsSection />

      <section aria-labelledby="gallery-title" className="py-20 lg:py-28">
        <Container>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeading
              id="gallery-title"
              eyebrow="Inside the training"
              title="The training experience"
              intro="Stage sessions, group activities and leadership training, captured from Easy Talks classes."
            />
            <div className="flex gap-3">
              <ButtonLink href="/gallery" variant="outline">
                Photos
              </ButtonLink>
              <ButtonLink href="/videos" variant="outline">
                Videos
              </ButtonLink>
            </div>
          </div>
          {previewPhotos.length > 0 ? (
            <ul className="mt-12 grid gap-4 sm:grid-cols-3">
              {previewPhotos.map((photo) => (
                <li key={photo.src}>
                  <Link href="/gallery" className="block">
                    <MediaFrame image={photo} className="aspect-[4/5] rounded-2xl" sizes="(min-width: 640px) 33vw, 100vw" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-12">
              <ul aria-hidden="true" className="grid gap-4 sm:grid-cols-3">
                {(["podium", "audience", "podium"] as const).map((variant, i) => (
                  <li key={i} className={`overflow-hidden rounded-2xl ${i === 1 ? "aspect-[4/5] sm:-mt-6" : "aspect-[4/5]"}`}>
                    <StageArt variant={variant} />
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-muted">
                Authentic training photos and videos are being prepared. The illustrations above are placeholders.
              </p>
            </div>
          )}
        </Container>
      </section>

      <StoriesSection />
      <CtaBand />
    </>
  );
}