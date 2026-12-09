import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { media } from "@/data/media";
import { programs, type Program } from "@/data/programs";
import { whatsappHref } from "@/lib/links";
import { courseJsonLd, jsonLdScript } from "@/lib/structured-data";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PageHero } from "./PageHero";
import { ProgramFacts } from "./ProgramFacts";
import { CtaBand } from "./CtaBand";

export function ProgramDetail({ program }: { program: Program }) {
  const image = program.slug === "public-speaking" ? media.publicSpeaking : media.leadership;
  const other = programs.find((p) => p.slug !== program.slug);
  const whatsappMessage = `Hello Easy Talks, I would like to know more about the ${program.name} program.`;

  return (
    <>
      <PageHero eyebrow={`Training program · ${program.tagline}`} title={`${program.name} Training`} intro={program.summary}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/enroll?program=${program.slug}`} size="lg">
            Inquire about this program
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
          <ButtonLink href={whatsappHref(whatsappMessage)} external variant="whatsapp" size="lg">
            <WhatsAppIcon className="size-5" />
            Ask on WhatsApp
          </ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="outcomes-title" className="py-20 lg:py-28">
        <Container className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            {program.audience.length > 0 && (
              <div className="mb-14">
                <Eyebrow className="mb-4">Who it is for</Eyebrow>
                <h2 className="text-3xl leading-[1.1] font-medium text-navy sm:text-4xl">This program is for you if…</h2>
                <ul className="mt-8 space-y-4">
                  {program.audience.map((item) => (
                    <li key={item} className="flex gap-4 border-b border-line pb-4 text-lg text-ink">
                      <span aria-hidden="true" className="mt-2.5 h-0.5 w-5 shrink-0 bg-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <Eyebrow className="mb-4">{program.outcomesTitle}</Eyebrow>
            <h2 id="outcomes-title" className="text-3xl leading-[1.1] font-medium text-navy sm:text-4xl">
              {program.slug === "public-speaking"
                ? "From stage fear to stage presence."
                : "The skills that make people follow."}
            </h2>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {program.outcomes.map((outcome) => (
                <li key={outcome} className="reveal flex items-center gap-3 rounded-2xl bg-paper p-5 font-medium text-navy ring-1 ring-line">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-royal text-white">
                    <Check aria-hidden="true" className="size-4" />
                  </span>
                  {outcome}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5">
            <MediaFrame
              image={image}
              variant={program.slug === "public-speaking" ? "podium" : "audience"}
              placeholderLabel="Training photo coming soon"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] rounded-[1.75rem] lg:sticky lg:top-28"
            />
          </div>
        </Container>
      </section>

      <section aria-labelledby="facts-title" className="surface-dark bg-navy py-20 text-white lg:py-24">
        <Container>
          <Eyebrow tone="dark" className="mb-4">
            Program details
          </Eyebrow>
          <h2 id="facts-title" className="text-3xl font-medium sm:text-4xl">
            How the {program.name} program runs
          </h2>
          <ProgramFacts tone="dark" className="mt-10" />
        </Container>
      </section>

      {other && (
        <section aria-label="Other program" className="pt-20">
          <Container>
            <Link
              href={`/programs/${other.slug}`}
              className="group flex flex-col justify-between gap-4 rounded-[1.75rem] border border-line p-8 transition-colors hover:border-navy sm:flex-row sm:items-center"
            >
              <span>
                <span className="block text-sm font-semibold tracking-[0.14em] text-muted uppercase">Also offered</span>
                <span className="mt-2 block font-display text-3xl text-navy">{other.name}</span>
                <span className="mt-1 block text-muted">{other.tagline}</span>
              </span>
              <span className="inline-flex items-center gap-2 font-semibold text-royal">
                View program
                <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </Link>
          </Container>
        </section>
      )}

      <CtaBand title={`Start your ${program.name} journey`} />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdScript(courseJsonLd(program)) }} />
    </>
  );
}