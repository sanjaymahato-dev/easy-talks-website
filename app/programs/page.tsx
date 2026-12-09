import { programs } from "@/data/programs";
import { pageMetadata } from "@/lib/metadata";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { ProgramCard } from "@/components/sections/ProgramCard";
import { ProgramFacts } from "@/components/sections/ProgramFacts";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { CtaBand } from "@/components/sections/CtaBand";

export const metadata = pageMetadata({
  title: "Training Programs: Public Speaking & Leadership",
  description:
    "15-day Public Speaking and Leadership Development training in Nepal. Online and physical classes in Kathmandu and Pokhara, with a certificate on completion.",
  path: "/programs",
});

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Our training programs"
        title="Public Speaking and Leadership Development"
        intro="Two focused 15-day programs, available online across Nepal and as physical classes in Kathmandu and Pokhara."
      />

      <section aria-label="Programs" className="py-20 lg:py-24">
        <Container>
          <div className="grid gap-6 lg:grid-cols-2">
            {programs.map((program, index) => (
              <ProgramCard key={program.slug} program={program} index={index} />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="details-title" className="bg-paper py-20 lg:py-24">
        <Container>
          <SectionHeading
            id="details-title"
            eyebrow="Program details"
            title="What both programs include"
            intro="Fees and upcoming batch dates are shared when you inquire, so you always get current information."
          />
          <ProgramFacts className="mt-12 ring-1 ring-line" />
        </Container>
      </section>

      <LocationsSection />
      <CtaBand />
    </>
  );
}