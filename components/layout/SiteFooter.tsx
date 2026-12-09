import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { footerNav } from "@/data/navigation";
import { company, contact, facebookHref, social } from "@/data/site";
import { telHref, mailtoHref, whatsappHref, defaultWhatsappMessage } from "@/lib/links";
import { Container } from "@/components/ui/Container";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { Wordmark } from "./Wordmark";

const socialLinks = [
  { href: social.instagram.url, label: `Instagram @${social.instagram.handle}`, Icon: InstagramIcon },
  { href: facebookHref(), label: "Facebook: Easy Talks", Icon: FacebookIcon },
  { href: whatsappHref(defaultWhatsappMessage), label: "WhatsApp", Icon: WhatsAppIcon },
];

export function SiteFooter() {
  return (
    <footer className="surface-dark bg-navy text-white">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Wordmark tone="light" />
            <p className="mt-6 max-w-sm leading-relaxed text-mist">
              Public Speaking and Leadership Development training in Kathmandu, Pokhara and online across Nepal.
            </p>
            <p className="mt-4 text-sm text-mist">Established {company.established}</p>
            <ul className="mt-6 flex gap-3">
              {socialLinks.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-white hover:bg-white hover:text-navy"
                  >
                    <Icon className="size-5" />
                    <span className="sr-only">{label} (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title} className="lg:col-span-2">
              <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-mist uppercase">{group.title}</h2>
              <ul className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-white/90 underline-offset-4 hover:text-white hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.18em] text-mist uppercase">Contact</h2>
            <ul className="mt-5 space-y-4 text-white/90">
              <li className="flex gap-3">
                <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                <address className="not-italic">{contact.address.full}</address>
              </li>
              <li className="flex gap-3">
                <Phone aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                <a href={telHref()} className="underline-offset-4 hover:underline">
                  {contact.primaryPhone.display}
                </a>
              </li>
              <li className="flex gap-3">
                <Mail aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                <a href={mailtoHref()} className="break-all underline-offset-4 hover:underline">
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <Clock aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent" />
                <span>
                  {company.hours.label}: {company.hours.value}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-8 text-sm text-mist sm:flex-row sm:items-center sm:justify-between">
          <p>© {company.brandLine}. All rights reserved.</p>
          <p>
            <Link href="/privacy" className="underline-offset-4 hover:text-white hover:underline">
              Privacy policy
            </Link>
          </p>
        </div>
      </Container>
    </footer>
  );
}