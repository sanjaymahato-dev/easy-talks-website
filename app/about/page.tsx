import { ArrowRight, Building2, CalendarCheck, MapPinned, Users } from "lucide-react";
import { company } from "@/data/site";
import { media } from "@/data/media";
import { pageMetadata } from "@/lib/metadata";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/media/MediaFrame";
import { PageHero } from "@/components/sections/PageHero";
import { StatsBand } from "@/components/sections/StatsBand";
import { VisionMission } from "@/components/sections/VisionMission";
import { CompanyHeadFeature } from "@/components/sections/CompanyHeadFeature";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = pageMetadata({
  title: "About Us",
  description:
    "Easy Talks – Soft Skills Institute, established in 2080 BS, trains people across Nepal in public speaking and leadership development, in Kathmandu, Pokhara and online.",
  path: "/about",
});

const facts = [
  { Icon: CalendarCheck, label: "Established", value: company.established },
  { Icon: Users, label: "People trained", value: "50,000+" },
  { Icon: MapPinned, label: "Districts reached", value: "All 77" },
  { Icon: Building2, label: "Physical classes", value: "Kathmandu & Pokhara" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Easy Talks"
        title={
          <>
            Helping Nepal speak with confidence and <em className="text-accent">lead with impact.</em>
          </>
        }
        intro={company.supportingMessage}
      />

      <section aria-labelledby="who-title" className="py-20 lg:py-28">
        <Container className="grid items-center gap-14 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <Eyebrow className="mb-4">Who we are</Eyebrow>
            <h2 id="who-title" className="text-3xl leading-[1.1] font-medium text-navy sm:text-4xl lg:text-5xl">
              A soft skills institute focused on the voice and the leader in you.
            </h2>
            <div className="mt-8 space-y-5 text-lg leading-relaxed text-muted">
              <p>
                {company.brandLine} was established in {company.established}. We specialise in two areas that shape
                how people are heard and how they lead: <strong className="text-ink">Public Speaking</strong> and{" "}
                <strong className="text-ink">Leadership Development</strong>.
              </p>
              <p>
                Our 15-day programs are practical and interactive. They run as physical classes in Kathmandu and
                Pokhara, and online for learners anywhere in Nepal. Participants receive a certificate on completion.
              </p>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-4">
              {facts.map(({ Icon, label, value }) => (
                <div key={label} className="rounded-2xl bg-paper p-5 ring-1 ring-line">
                  <Icon aria-hidden="true" className="size-5 text-accent" />
                  <dt className="mt-3 text-xs font-semibold tracking-[0.14em] text-muted uppercase">{label}</dt>
                  <dd className="mt-1 font-display text-2xl text-navy">{value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 text-xs text-muted">Figures provided by Easy Talks.</p>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <MediaFrame
              image={media.about}
              variant="audience"
              placeholderLabel="Training photo coming soon"
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="aspect-[4/5] rounded-[2rem]"
            />
          </div>
        </Container>
      </section>

      <VisionMission />
      <CompanyHeadFeature />
      <StatsBand overlap={false} />
      <LocationsSection />

      <section className="pt-20">
        <Container className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-2xl text-navy">See what you will learn in each program.</p>
          <ButtonLink href="/programs" variant="secondary">
            Explore programs
            <ArrowRight aria-hidden="true" className="size-4" />
          </ButtonLink>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}