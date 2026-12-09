import { Compass, Target } from "lucide-react";
import { company } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function VisionMission() {
  const items = [
    { Icon: Compass, label: "Our vision", text: company.vision },
    { Icon: Target, label: "Our mission", text: company.mission },
  ];
  return (
    <section aria-labelledby="vision-title" className="bg-paper py-20 lg:py-28">
      <Container>
        <Eyebrow className="mb-4">Why we exist</Eyebrow>
        <h2 id="vision-title" className="max-w-3xl text-3xl leading-[1.1] font-medium text-navy sm:text-4xl lg:text-5xl">
          Confident voices. Capable leaders. Positive impact.
        </h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {items.map(({ Icon, label, text }) => (
            <figure key={label} className="reveal relative rounded-[1.75rem] bg-white p-8 ring-1 ring-line sm:p-10">
              <figcaption className="flex items-center gap-3 text-sm font-semibold tracking-[0.14em] text-royal uppercase">
                <Icon aria-hidden="true" className="size-5 text-accent" />
                {label}
              </figcaption>
              <blockquote className="mt-6 font-display text-2xl leading-snug text-navy sm:text-[1.7rem]">
                <p>&ldquo;{text}&rdquo;</p>
              </blockquote>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}