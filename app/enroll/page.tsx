import { Clock, MessageCircleQuestion, Phone } from "lucide-react";
import { company, contact } from "@/data/site";
import { programDetails } from "@/data/programs";
import { pageMetadata } from "@/lib/metadata";
import { telHref } from "@/lib/links";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { EnrollForm } from "@/components/forms/EnrollForm";

export const metadata = pageMetadata({
  title: "Enrollment Inquiry",
  description:
    "Inquire about Easy Talks Public Speaking or Leadership Development training: online, or in Kathmandu and Pokhara. Send your inquiry instantly via WhatsApp.",
  path: "/enroll",
});

const steps = [
  "Fill in the form and choose your program and class type.",
  "WhatsApp opens with your inquiry written for you. Review it and press Send.",
  "The Easy Talks team replies with batch dates, fees and next steps.",
];

export default function EnrollPage() {
  return (
    <>
      <PageHero
        eyebrow="Enrollment inquiry"
        title="Take the first step to the stage"
        intro="Tell us what you would like to learn and how. It takes less than a minute."
      />
      <section className="bg-paper py-16 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <EnrollForm />
          </div>
          <aside aria-labelledby="how-title" className="space-y-6 lg:col-span-5">
            <div className="rounded-[1.75rem] bg-white p-8 ring-1 ring-line">
              <h2 id="how-title" className="text-2xl font-medium text-navy">
                How it works
              </h2>
              <ol className="mt-6 space-y-5">
                {steps.map((step, i) => (
                  <li key={step} className="flex gap-4">
                    <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-navy font-display text-white">
                      {i + 1}
                    </span>
                    <span className="pt-1 text-ink">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="surface-dark rounded-[1.75rem] bg-navy p-8 text-white">
              <h2 className="text-2xl font-medium">Prefer to talk?</h2>
              <ul className="mt-6 space-y-4">
                <li className="flex gap-3">
                  <Phone aria-hidden="true" className="mt-0.5 size-5 text-accent" />
                  <a href={telHref()} className="font-semibold underline-offset-4 hover:underline">
                    {contact.primaryPhone.display}
                  </a>
                </li>
                <li className="flex gap-3">
                  <Clock aria-hidden="true" className="mt-0.5 size-5 text-accent" />
                  <span className="text-white/90">
                    {company.hours.label}: {company.hours.value}
                  </span>
                </li>
                <li className="flex gap-3">
                  <MessageCircleQuestion aria-hidden="true" className="mt-0.5 size-5 text-accent" />
                  <span className="text-white/90">
                    Programs run for {programDetails.duration}, online or in Kathmandu and Pokhara, with a certificate
                    on completion.
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}