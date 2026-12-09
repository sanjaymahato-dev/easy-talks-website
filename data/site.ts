/**
 * Central company information. Everything here was supplied by Easy Talks.
 * Edit this file to update contact details, figures or messaging site-wide.
 */

export type PhoneNumber = {
  /** Human-readable, e.g. "+977 976-3689975" */
  display: string;
  /** E.164 format for tel: and WhatsApp links, e.g. "+9779763689975" */
  e164: string;
};

/** Builds a Nepali mobile number from its 10-digit local form. */
function nepaliMobile(local: string): PhoneNumber {
  return {
    display: `+977 ${local.slice(0, 3)}-${local.slice(3)}`,
    e164: `+977${local}`,
  };
}

export const company = {
  name: "Easy Talks",
  brandLine: "Easy Talks – Soft Skills Institute",
  institute: "Soft Skills Institute",
  established: "2080 BS",
  industry: "Education, Public Speaking and Leadership Development",
  description:
    "Easy Talks is a public speaking and leadership development institute in Nepal, offering 15-day training programs in Kathmandu, Pokhara and online across the country.",
  headline: "Your Voice. Your Confidence. Your Leadership.",
  subheadline: "Speak with Confidence. Lead with Impact.",
  supportingMessage:
    "Transform your fear into confidence through practical Public Speaking and Leadership Development training.",
  vision:
    "To empower every individual to speak confidently, lead effectively, and create a positive impact in society.",
  mission:
    "To transform individuals into confident communicators and capable leaders through practical, interactive, and accessible public speaking and leadership training.",
  hours: {
    label: "Training & office hours",
    value: "10 AM – 5 PM",
  },
} as const;

export const contact = {
  primaryPhone: nepaliMobile("9763689975"),
  whatsapp: nepaliMobile("9763689975"),
  /** Additional numbers shown in the company-supplied screenshot. */
  additionalPhones: [
    "9768989578",
    "9768988643",
    "9768524301",
    "9768988942",
    "9768909541",
    "9768909542",
    "9744465638",
    "9765012224",
    "9768989579",
    "9744465637",
  ].map(nepaliMobile),
  email: "team@easytalks.com.np",
  address: {
    street: "CTC Mall, 3rd Floor",
    locality: "Sundhara",
    city: "Kathmandu",
    postalCode: "44600",
    country: "Nepal",
    countryCode: "NP",
    full: "CTC Mall, 3rd Floor, Sundhara, Kathmandu, Nepal, 44600",
  },
} as const;

export const social = {
  instagram: {
    handle: "easytalks1",
    url: "https://www.instagram.com/easytalks1/",
  },
  facebook: {
    name: "Easy Talks",
    /**
     * Exact page URL not yet supplied. While null, links fall back to a
     * Facebook search for "Easy Talks". Paste the page URL here when known.
     */
    url: null as string | null,
  },
} as const;

export function facebookHref(): string {
  return social.facebook.url ?? "https://www.facebook.com/search/top?q=Easy%20Talks";
}

export type StatSource = "company" | "facebook";

export const stats: ReadonlyArray<{
  value: string;
  label: string;
  source: StatSource;
}> = [
  { value: "50,000+", label: "People trained", source: "company" },
  { value: "77", label: "Districts of Nepal reached", source: "company" },
  { value: "28K", label: "Facebook followers (approx.)", source: "facebook" },
  { value: "100%", label: "Recommend · 495 Facebook reviews", source: "facebook" },
];

export const statSourceNotes: Record<StatSource, string> = {
  company: "Figures provided by Easy Talks.",
  facebook:
    "As displayed on the Easy Talks Facebook page in a company-supplied screenshot. Live figures may differ.",
};
