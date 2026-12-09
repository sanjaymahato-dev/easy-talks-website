import { company, contact } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { mailtoHref } from "@/lib/links";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";

export const metadata = pageMetadata({
  title: "Privacy Policy",
  description: "How the Easy Talks website handles your information.",
  path: "/privacy",
});

const LAST_UPDATED = "9 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Privacy policy" title="Your privacy" intro={`Last updated: ${LAST_UPDATED}`} />
      <section className="py-16 lg:py-24">
        <Container>
          <div className="max-w-3xl space-y-10 text-lg leading-relaxed text-ink [&_h2]:font-display [&_h2]:text-2xl [&_h2]:text-navy [&_p]:mt-3 [&_p]:text-muted">
            <div>
              <h2>Who we are</h2>
              <p>
                This website is operated by {company.brandLine}, {contact.address.full}. You can reach us at{" "}
                <a href={mailtoHref()} className="text-royal underline underline-offset-2">
                  {contact.email}
                </a>
                .
              </p>
            </div>
            <div>
              <h2>The enrollment inquiry form</h2>
              <p>
                The details you enter in the enrollment form (name, phone number, optional email, program, class type
                and message) are used only inside your browser to prepare a message. When you submit, WhatsApp opens
                with that message prefilled. Nothing is sent until you press Send in WhatsApp, and this website does
                not store your details on any server or database.
              </p>
              <p>
                Once you send your inquiry by WhatsApp, email or phone, Easy Talks uses your details only to respond to
                you about our training programs.
              </p>
            </div>
            <div>
              <h2>Third-party services</h2>
              <p>
                When you choose to contact us by WhatsApp, email, Instagram or Facebook, or open the Google Maps
                location, those services process your information under their own privacy policies.
              </p>
            </div>
            <div>
              <h2>Cookies and analytics</h2>
              <p>
                This website does not use advertising or analytics cookies. The embedded Google Map on the Contact page
                is provided by Google and may set its own cookies when it loads.
              </p>
            </div>
            <div>
              <h2>Your choices</h2>
              <p>
                To ask what information we hold about you from an inquiry, or to have it deleted, contact us at{" "}
                <a href={mailtoHref("Privacy request")} className="text-royal underline underline-offset-2">
                  {contact.email}
                </a>
                .
              </p>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}