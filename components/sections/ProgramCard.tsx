import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { programDetails, type Program } from "@/data/programs";
import { buttonClasses } from "@/components/ui/Button";

export function ProgramCard({ program, index }: { program: Program; index: number }) {
  const href = `/programs/${program.slug}`;
  return (
    <article className="reveal group relative flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-white p-8 transition-shadow duration-300 hover:shadow-2xl hover:shadow-navy/10 sm:p-10">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" />
      <div className="flex items-start justify-between gap-6">
        <p className="font-display text-6xl leading-none text-royal/15">{String(index + 1).padStart(2, "0")}</p>
        <ul className="flex flex-wrap justify-end gap-2 text-xs font-semibold text-navy">
          <li className="rounded-full bg-royal-50 px-3 py-1">{programDetails.duration}</li>
          <li className="rounded-full bg-royal-50 px-3 py-1">Online &amp; Physical</li>
          <li className="rounded-full bg-royal-50 px-3 py-1">Certificate</li>
        </ul>
      </div>
      <h3 className="mt-8 text-3xl font-medium text-navy sm:text-4xl">{program.name}</h3>
      <p className="mt-2 font-display text-xl text-accent italic">{program.tagline}</p>
      <p className="mt-5 leading-relaxed text-muted">{program.summary}</p>
      <ul className="mt-7 grid gap-3 sm:grid-cols-2">
        {program.outcomes.slice(0, 6).map((outcome) => (
          <li key={outcome} className="flex items-start gap-2.5 text-ink">
            <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-royal" />
            {outcome}
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-3 pt-9">
        <Link href={href} className={buttonClasses("secondary")}>
          Program details
          <ArrowRight aria-hidden="true" className="size-4" />
          <span className="sr-only">: {program.name}</span>
        </Link>
        <Link href={`/enroll?program=${program.slug}`} className={buttonClasses("outline")}>
          Inquire
          <span className="sr-only"> about {program.name}</span>
        </Link>
      </div>
    </article>
  );
}