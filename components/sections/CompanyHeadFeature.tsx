import { ArrowRight, GraduationCap } from "lucide-react";
import { companyHead } from "@/data/founder";
import { company } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { MediaFrame } from "@/components/media/MediaFrame";

export function CompanyHeadFeature({ showLink = true }: { showLink?: boolean }) {
  return (
    <section aria-labelledby="head-title" className="py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-12">
        <MediaFrame
          image={companyHead.portrait}
          variant="portrait"
          placeholderLabel="Portrait coming soon"
          sizes="(min-width: 1024px) 33vw, 100vw"
          className="reveal aspect-[4/5] rounded-[1.75rem] lg:col-span-5"
        />
        <div className="lg:col-span-6 lg:col-start-7">
          <Eyebrow className="mb-4">Leadership at Easy Talks</Eyebrow>
          <h2 id="head-title" className="text-4xl leading-[1.05] font-medium text-navy sm:text-5xl">
            {companyHead.name}
          </h2>
          <p className="mt-3 font-display text-2xl text-accent italic">{companyHead.role}</p>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {companyHead.name} leads {company.name} as {companyHead.role}, guiding the institute and its Public
            Speaking and Leadership Development programs in Kathmandu, Pokhara and online across Nepal.
          </p>
          <dl className="mt-8 inline-flex items-center gap-4 rounded-2xl bg-paper px-5 py-4 ring-1 ring-line">
            <GraduationCap aria-hidden="true" className="size-6 text-royal" />
            <div>
              <dt className="text-xs font-semibold tracking-[0.14em] text-muted uppercase">Qualification</dt>
              <dd className="font-medium text-navy">{companyHead.qualification}</dd>
            </div>
          </dl>
          {showLink && (
            <div className="mt-9">
              <ButtonLink href="/company-head" variant="outline">
                About our company head
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}