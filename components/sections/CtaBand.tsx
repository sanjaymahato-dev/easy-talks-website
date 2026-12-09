import { ArrowRight, Phone } from "lucide-react";
import { contact } from "@/data/site";
import { telHref, whatsappHref, defaultWhatsappMessage } from "@/lib/links";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

export function CtaBand({
  title = "Ready to find your voice?",
  text = "Tell us which program interests you and how you would like to learn. Our team will get back to you with batch dates and fees.",
}: {
  title?: string;
  text?: string;
}) {
  return (
    <section aria-labelledby="cta-title" className="py-20 lg:py-24">
      <Container>
        <div className="surface-dark relative overflow-hidden rounded-[2rem] bg-deep px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 right-10 h-[150%] w-80 rotate-[18deg] bg-white/[0.05] [clip-path:polygon(40%_0,60%_0,100%_100%,0_100%)]"
          />
          <div aria-hidden="true" className="absolute inset-y-0 left-0 w-1.5 bg-accent" />
          <div className="relative grid items-end gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2 id="cta-title" className="text-4xl leading-[1.05] font-medium sm:text-5xl">
                {title}
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist">{text}</p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-5 lg:flex-col lg:items-stretch">
              <ButtonLink href="/enroll" size="lg">
                Enroll / Inquire Now
                <ArrowRight aria-hidden="true" className="size-4" />
              </ButtonLink>
              <ButtonLink href={whatsappHref(defaultWhatsappMessage)} external variant="whatsapp" size="lg">
                <WhatsAppIcon className="size-5" />
                Chat on WhatsApp
              </ButtonLink>
              <ButtonLink href={telHref()} variant="outline-light" size="lg">
                <Phone aria-hidden="true" className="size-4" />
                Call {contact.primaryPhone.display}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}