import type { ProgramSlug } from "@/data/programs";

export type ProgramChoice = ProgramSlug | "not-sure";
export type ClassMode = "online" | "physical";
export type PhysicalCity = "kathmandu" | "pokhara";

export type EnrollValues = {
  fullName: string;
  phone: string;
  email: string;
  program: ProgramChoice | "";
  mode: ClassMode | "";
  city: PhysicalCity | "";
  message: string;
  consent: boolean;
};

export type EnrollField = keyof EnrollValues;
export type EnrollErrors = Partial<Record<EnrollField, string>>;

export const programChoices: { value: ProgramChoice; label: string }[] = [
  { value: "public-speaking", label: "Public Speaking" },
  { value: "leadership-development", label: "Leadership Development" },
  { value: "not-sure", label: "Not sure yet: please advise me" },
];

export const emptyEnrollValues: EnrollValues = {
  fullName: "",
  phone: "",
  email: "",
  program: "",
  mode: "",
  city: "",
  message: "",
  consent: false,
};

export const MESSAGE_MAX_LENGTH = 600;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isProgramChoice(value: string | null): value is ProgramChoice {
  return programChoices.some((choice) => choice.value === value);
}

/** Validates the enrollment inquiry. Returns an empty object when valid. */
export function validateEnroll(values: EnrollValues): EnrollErrors {
  const errors: EnrollErrors = {};
  const name = values.fullName.trim();
  const phoneDigits = values.phone.replace(/\D/g, "");
  const email = values.email.trim();

  if (name.length < 2) errors.fullName = "Please enter your full name.";
  else if (name.length > 80) errors.fullName = "Name must be 80 characters or fewer.";
  else if (!/^[\p{L}\p{M}\s.'-]+$/u.test(name))
    errors.fullName = "Name can only contain letters, spaces, dots, apostrophes and hyphens.";

  if (!values.phone.trim()) errors.phone = "Please enter your phone number.";
  else if (!/^[\d\s()+-]+$/.test(values.phone.trim()) || phoneDigits.length < 7 || phoneDigits.length > 15)
    errors.phone = "Please enter a valid phone number, e.g. 98XXXXXXXX.";

  if (email && (!EMAIL_PATTERN.test(email) || email.length > 120))
    errors.email = "Please enter a valid email address, or leave it blank.";

  if (!values.program) errors.program = "Please choose a training program.";
  if (!values.mode) errors.mode = "Please choose online or physical classes.";
  if (values.mode === "physical" && !values.city)
    errors.city = "Please choose Kathmandu or Pokhara.";

  if (values.message.length > MESSAGE_MAX_LENGTH)
    errors.message = `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`;

  if (!values.consent)
    errors.consent = "Please confirm that Easy Talks may contact you about this inquiry.";

  return errors;
}

/** Builds the plain-text inquiry used for WhatsApp and email. */
export function buildInquiryMessage(values: EnrollValues): string {
  const program = programChoices.find((c) => c.value === values.program)?.label ?? "-";
  const mode =
    values.mode === "online"
      ? "Online"
      : `Physical (${values.city === "pokhara" ? "Pokhara" : "Kathmandu"})`;

  const lines = [
    "Hello Easy Talks, I would like to inquire about enrollment.",
    "",
    `Name: ${values.fullName.trim()}`,
    `Phone: ${values.phone.trim()}`,
  ];
  if (values.email.trim()) lines.push(`Email: ${values.email.trim()}`);
  lines.push(`Program: ${program}`, `Class type: ${mode}`);
  if (values.message.trim()) lines.push("", `Message: ${values.message.trim()}`);
  return lines.join("\n");
}
