import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { company, contact, facebookHref, social } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { mailtoHref, telHref, whatsappHref, defaultWhatsappMessage } from "@/lib/links";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { PageHero } from "@/components/sections/PageHero";
import { LocationsSection } from "@/components/sections/LocationsSection";
import { MapEmbed } from "@/components/contact/MapEmbed";

export const metadata = pageMetadata({
  title: "Contact Us",
  description: `Contact Easy Talks in Kathmandu: ${contact.address.full}. Call ${contact.primaryPhone.display}, WhatsApp or email ${contact.email}.`,
  path: "/contact",
});

export default function ContactPage() {
  const channels = [
    { Icon: Phone, label: "Call us", value: contact.primaryPhone.display, href: telHref(), external: false },
    { Icon: WhatsAppIcon, label: "WhatsApp", value: contact.whatsapp.display, href: whatsappHref(defaultWhatsappMessage), external: true },
    { Icon: Mail, label: "Email", value: contact.email, href: mailtoHref(), external: false },
    { Icon: InstagramIcon, label: "Instagram", value: `@${social.instagram.handle}`, href: social.instagram.url, external: true },
    { Icon: FacebookIcon, label: "Facebook", value: social.facebook.name, href: facebookHref(), external: true },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact us"
        title="Let us talk about your next step."
        intro="Call, message or visit us. We are happy to help you choose the right program and class type."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={whatsappHref(defaultWhatsappMessage)} external variant="whatsapp" size="lg">
            <WhatsAppIcon className="size-5" />
            Chat on WhatsApp
          </ButtonLink>
          <ButtonLink href={telHref()} variant="outline-light" size="lg">
            <Phone aria-hidden="true" className="size-4" />
            Call now
          </ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="channels-title" className="py-20 lg:py-24">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading id="channels-title" eyebrow="Get in touch" title="Reach the Easy Talks team" />
            <ul className="mt-10 divide-y divide-line border-y border-line">
              {channels.map(({ Icon, label, value, href, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center gap-4 py-5"
                  >
                    <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-royal-50 text-royal transition-colors group-hover:bg-royal group-hover:text-white">
                      <Icon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold tracking-[0.14em] text-muted uppercase">{label}</span>
                      <span className="block font-medium break-all text-navy group-hover:underline">{value}</span>
                    </span>
                    {external && <span className="sr-only"> (opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
            <dl className="mt-8 space-y-5">
              <div className="flex gap-4">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                <div>
                  <dt className="font-semibold text-navy">Kathmandu office</dt>
                  <dd className="text-muted">
                    <address className="not-italic">{contact.address.full}</address>
                  </dd>
                </div>
              </div>
              <div className="flex gap-4">
                <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                <div>
                  <dt className="font-semibold text-navy">{company.hours.label}</dt>
                  <dd className="text-muted">{company.hours.value}</dd>
                </div>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7">
            <MapEmbed />
          </div>
        </Container>
      </section>

      <section aria-labelledby="numbers-title" className="bg-paper py-16 lg:py-20">
        <Container>
          <h2 id="numbers-title" className="text-2xl font-medium text-navy sm:text-3xl">
            Other contact numbers
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {contact.additionalPhones.map((phone) => (
              <li key={phone.e164}>
                <a
                  href={telHref(phone)}
                  className="flex items-center gap-2 rounded-xl bg-white px-4 py-3 font-medium text-navy ring-1 ring-line transition-colors hover:ring-navy"
                >
                  <Phone aria-hidden="true" className="size-4 shrink-0 text-royal" />
                  <span className="truncate">{phone.display.replace("+977 ", "")}</span>
                  <span className="sr-only">: call {phone.display}</span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <LocationsSection />
    </>
  );
}