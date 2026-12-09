/**
 * Training programs, as confirmed by Easy Talks.
 * Fees and batch schedules have not been published, so the site directs
 * people to inquire rather than showing them.
 */

export type ProgramSlug = "public-speaking" | "leadership-development";

export type Program = {
  slug: ProgramSlug;
  name: string;
  tagline: string;
  summary: string;
  /** Who the program is for. Empty when not supplied by the company. */
  audience: string[];
  outcomesTitle: string;
  outcomes: string[];
};

export const programDetails = {
  duration: "15 days",
  modes: ["Online", "Physical"],
  physicalLocations: ["Kathmandu", "Pokhara"],
  onlineCoverage: "Throughout Nepal",
  certificate: "Certificate on completion",
  hours: "10 AM – 5 PM",
  feesAndSchedule: "Shared on inquiry",
} as const;

export const programs: Program[] = [
  {
    slug: "public-speaking",
    name: "Public Speaking",
    tagline: "Speak with Confidence.",
    summary:
      "For anyone who freezes, hesitates or feels nervous in front of an audience, and wants to speak clearly and confidently instead.",
    audience: [
      "You find it hard to speak confidently in front of an audience",
      "You feel nervous on stage",
      "You hesitate while speaking",
      "You want to improve your communication abilities",
    ],
    outcomesTitle: "What you will work on",
    outcomes: [
      "Overcome stage fear",
      "Build speaking confidence",
      "Improve communication skills",
      "Develop presentation skills",
      "Learn storytelling",
      "Express ideas clearly",
      "Speak confidently in public",
    ],
  },
  {
    slug: "leadership-development",
    name: "Leadership Development",
    tagline: "Lead with Impact.",
    summary:
      "Build the confidence, communication and judgement to lead people: in a team, in an organisation and in public.",
    audience: [],
    outcomesTitle: "Training focus",
    outcomes: [
      "Leadership confidence",
      "Teamwork",
      "Communication",
      "Decision-making",
      "Personal development",
      "Public interaction",
    ],
  },
];

export function getProgram(slug: ProgramSlug): Program {
  const program = programs.find((p) => p.slug === slug);
  if (!program) throw new Error(`Unknown program: ${slug}`);
  return program;
}
