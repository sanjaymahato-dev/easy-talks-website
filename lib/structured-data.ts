import { company, contact, social } from "@/data/site";
import { programDetails, type Program } from "@/data/programs";
import { siteUrl } from "./site-url";

/** EducationalOrganization schema, built only from company-confirmed facts. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    "@id": `${siteUrl}/#organization`,
    name: company.name,
    alternateName: company.brandLine,
    description: company.description,
    url: siteUrl,
    email: contact.email,
    telephone: contact.primaryPhone.e164,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${contact.address.street}, ${contact.address.locality}`,
      addressLocality: contact.address.city,
      postalCode: contact.address.postalCode,
      addressCountry: contact.address.countryCode,
    },
    areaServed: { "@type": "Country", name: "Nepal" },
    sameAs: [social.instagram.url, ...(social.facebook.url ? [social.facebook.url] : [])],
  };
}

export function courseJsonLd(program: Program) {
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: `${program.name} Training`,
    description: program.summary,
    url: `${siteUrl}/programs/${program.slug}`,
    provider: { "@id": `${siteUrl}/#organization` },
    inLanguage: "en",
    educationalCredentialAwarded: "Certificate of completion",
    hasCourseInstance: [
      {
        "@type": "CourseInstance",
        courseMode: "Online",
        courseWorkload: "P15D",
        location: { "@type": "VirtualLocation", url: siteUrl },
      },
      ...programDetails.physicalLocations.map((city) => ({
        "@type": "CourseInstance",
        courseMode: "Onsite",
        courseWorkload: "P15D",
        location: {
          "@type": "Place",
          name: `${company.name}, ${city}`,
          address: { "@type": "PostalAddress", addressLocality: city, addressCountry: "NP" },
        },
      })),
    ],
  };
}

/** Serialises JSON-LD safely for inline script tags. */
export function jsonLdScript(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\u003c");
}
