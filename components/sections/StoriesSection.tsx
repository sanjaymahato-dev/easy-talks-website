import { Quote, Star } from "lucide-react";
import { testimonials } from "@/data/testimonials";
import { facebookHref } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FacebookIcon } from "@/components/ui/BrandIcons";

/**
 * Student success stories. Renders real testimonials from data/testimonials.ts;
 * until any are added, shows an honest notice instead of sample quotes.
 */
export function StoriesSection({ headingLevel = "h2" }: { headingLevel?: "h1" | "h2" }) {
  const hasStories = testimonials.length > 0;

  return (
    <section aria-labelledby="stories-title" className="bg-paper py-20 lg:py-28">
      <Container>
        {headingLevel === "h2" && (
          <SectionHeading
            id="stories-title"
            eyebrow="Student success stories"
            title="Real people. Real progress."
            intro="Stories from Easy Talks participants, published with their permission."
          />
        )}
        {headingLevel === "h1" && (
          <h2 id="stories-title" className="sr-only">
            Stories
          </h2>
        )}

        {hasStories ? (
          <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((story) => (
              <li key={story.name} className="reveal">
                <figure className="flex h-full flex-col rounded-[1.75rem] bg-white p-8 ring-1 ring-line">
                  <Quote aria-hidden="true" className="size-8 text-accent" />
                  <blockquote className="mt-5 flex-1 font-display text-xl leading-snug text-navy">
                    <p>{story.quote}</p>
                  </blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5">
                    <p className="font-semibold text-navy">{story.name}</p>
                    {story.context && <p className="text-sm text-muted">{story.context}</p>}
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-12 grid gap-6 lg:grid-cols-5">
            <div className="rounded-[1.75rem] border-2 border-dashed border-line bg-white p-8 sm:p-10 lg:col-span-3">
              <Quote aria-hidden="true" className="size-8 text-royal/30" />
              <p className="mt-5 font-display text-2xl leading-snug text-navy">
                Student success stories are being collected.
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                Easy Talks participants have shared their progress with us. Their stories will be published here
                once each student has approved how their name and words appear.
              </p>
            </div>
            <div className="surface-dark flex flex-col rounded-[1.75rem] bg-navy p-8 text-white sm:p-10 lg:col-span-2">
              <div className="flex gap-1 text-accent" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} className="size-5 fill-current" />
                ))}
              </div>
              <p className="mt-5 font-display text-4xl">100% recommend</p>
              <p className="mt-2 text-mist">
                Based on 495 reviews, as displayed on the Easy Talks Facebook page in a company-supplied screenshot.
              </p>
              <div className="mt-auto pt-8">
                <ButtonLink href={facebookHref()} external variant="outline-light">
                  <FacebookIcon className="size-4" />
                  Read reviews on Facebook
                </ButtonLink>
              </div>
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}