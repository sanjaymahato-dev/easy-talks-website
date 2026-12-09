"use client";

import Link from "next/link";
import { useId, useRef, useState, useSyncExternalStore } from "react";
import { AlertCircle, CheckCircle2, Mail, Pencil } from "lucide-react";
import {
  MESSAGE_MAX_LENGTH,
  buildInquiryMessage,
  emptyEnrollValues,
  isProgramChoice,
  programChoices,
  validateEnroll,
  type EnrollErrors,
  type EnrollField,
  type EnrollValues,
} from "@/lib/enroll";
import { mailtoHref, whatsappHref } from "@/lib/links";
import { cn } from "@/lib/cn";
import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";

const fieldOrder: EnrollField[] = ["fullName", "phone", "email", "program", "mode", "city", "message", "consent"];

const noopSubscribe = () => () => {};

/** Reads ?program= from the URL after hydration, so program pages can preselect it. */
function useProgramFromUrl(): EnrollValues["program"] {
  const value = useSyncExternalStore(
    noopSubscribe,
    () => new URLSearchParams(window.location.search).get("program"),
    () => null,
  );
  return isProgramChoice(value) ? value : "";
}

const inputBase =
  "mt-2 block w-full rounded-xl border bg-white px-4 py-3 text-ink placeholder:text-muted/70 transition-colors focus:border-royal focus:outline-none focus-visible:ring-3 focus-visible:ring-royal/25";

export function EnrollForm() {
  const id = useId();
  const fid = (field: string) => `${id}-${field}`;
  const urlProgram = useProgramFromUrl();

  const [values, setValues] = useState<EnrollValues>(emptyEnrollValues);
  const [programTouched, setProgramTouched] = useState(false);
  const [errors, setErrors] = useState<EnrollErrors>({});
  const [submitted, setSubmitted] = useState<string | null>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const effective: EnrollValues = { ...values, program: programTouched ? values.program : values.program || urlProgram };

  function update<K extends EnrollField>(field: K, value: EnrollValues[K]) {
    if (field === "program") setProgramTouched(true);
    setValues((prev) => {
      const next = { ...prev, [field]: value };
      if (field === "mode" && value === "online") next.city = "";
      return next;
    });
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateEnroll(effective);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }

    const message = buildInquiryMessage(effective);
    setSubmitted(message);
    window.open(whatsappHref(message), "_blank", "noopener,noreferrer");
    requestAnimationFrame(() => successRef.current?.focus());
  }

  const errorList = fieldOrder.filter((field) => errors[field]);
  const describedBy = (field: EnrollField, hint?: string) =>
    [hint, errors[field] ? fid(`${field}-error`) : undefined].filter(Boolean).join(" ") || undefined;

  const fieldError = (field: EnrollField) =>
    errors[field] ? (
      <p id={fid(`${field}-error`)} className="mt-2 flex items-start gap-1.5 text-sm font-medium text-accent-700">
        <AlertCircle aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
        {errors[field]}
      </p>
    ) : null;

  if (submitted) {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="rounded-[1.75rem] bg-white p-8 ring-1 ring-line focus:outline-none sm:p-10"
      >
        <CheckCircle2 aria-hidden="true" className="size-10 text-[#128C4A]" />
        <h2 className="mt-5 text-3xl font-medium text-navy">Your inquiry is ready to send</h2>
        <p className="mt-4 leading-relaxed text-muted">
          We opened WhatsApp with your inquiry already written. <strong className="text-ink">It is only sent when you
          press Send in WhatsApp.</strong> Nothing has been stored or sent by this website.
        </p>
        <pre className="mt-6 overflow-x-auto rounded-xl bg-paper p-4 font-sans text-sm whitespace-pre-wrap text-ink ring-1 ring-line">
          {submitted}
        </pre>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a
            href={whatsappHref(submitted)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClasses("whatsapp", "lg")}
          >
            <WhatsAppIcon className="size-5" />
            Open WhatsApp again
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={mailtoHref("Enrollment inquiry", submitted)} className={buttonClasses("outline", "lg")}>
            <Mail aria-hidden="true" className="size-4" />
            Send by email instead
          </a>
          <button type="button" onClick={() => setSubmitted(null)} className={buttonClasses("outline", "lg")}>
            <Pencil aria-hidden="true" className="size-4" />
            Edit details
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={handleSubmit}
      aria-describedby={fid("intro")}
      className="rounded-[1.75rem] bg-white p-6 ring-1 ring-line sm:p-10"
    >
      <p id={fid("intro")} className="text-sm text-muted">
        Fields marked <span aria-hidden="true" className="text-accent">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {errorList.length > 0 && (
        <div
          ref={summaryRef}
          tabIndex={-1}
          role="alert"
          className="mt-6 rounded-xl border border-accent/30 bg-accent/5 p-5 focus:outline-none"
        >
          <p className="font-semibold text-accent-700">Please fix {errorList.length === 1 ? "1 field" : `${errorList.length} fields`}:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
            {errorList.map((field) => (
              <li key={field}>
                <a href={`#${fid(field)}`} className="text-accent-700 underline underline-offset-2">
                  {errors[field]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor={fid("fullName")} className="font-medium text-navy">
            Full name <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <input
            id={fid("fullName")}
            name="fullName"
            type="text"
            autoComplete="name"
            required
            maxLength={80}
            value={values.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            aria-invalid={errors.fullName ? true : undefined}
            aria-describedby={describedBy("fullName")}
            className={cn(inputBase, errors.fullName ? "border-accent" : "border-line")}
          />
          {fieldError("fullName")}
        </div>

        <div>
          <label htmlFor={fid("phone")} className="font-medium text-navy">
            Phone number <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <input
            id={fid("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            maxLength={20}
            placeholder="98XXXXXXXX"
            value={values.phone}
            onChange={(e) => update("phone", e.target.value)}
            aria-invalid={errors.phone ? true : undefined}
            aria-describedby={describedBy("phone")}
            className={cn(inputBase, errors.phone ? "border-accent" : "border-line")}
          />
          {fieldError("phone")}
        </div>

        <div>
          <label htmlFor={fid("email")} className="font-medium text-navy">
            Email <span className="font-normal text-muted">(optional)</span>
          </label>
          <input
            id={fid("email")}
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            value={values.email}
            onChange={(e) => update("email", e.target.value)}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={cn(inputBase, errors.email ? "border-accent" : "border-line")}
          />
          {fieldError("email")}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor={fid("program")} className="font-medium text-navy">
            Training program <span aria-hidden="true" className="text-accent">*</span>
          </label>
          <select
            id={fid("program")}
            name="program"
            required
            value={effective.program}
            onChange={(e) => update("program", e.target.value as EnrollValues["program"])}
            aria-invalid={errors.program ? true : undefined}
            aria-describedby={describedBy("program")}
            className={cn(inputBase, "appearance-auto", errors.program ? "border-accent" : "border-line")}
          >
            <option value="">Select a program</option>
            {programChoices.map((choice) => (
              <option key={choice.value} value={choice.value}>
                {choice.label}
              </option>
            ))}
          </select>
          {fieldError("program")}
        </div>

        <fieldset
          id={fid("mode")}
          tabIndex={-1}
          aria-describedby={describedBy("mode")}
          className="focus:outline-none sm:col-span-2"
        >
          <legend className="font-medium text-navy">
            Class type <span aria-hidden="true" className="text-accent">*</span>
          </legend>
          <div className="mt-2 grid gap-3 sm:grid-cols-2">
            {(
              [
                { value: "online", label: "Online", hint: "Join from anywhere in Nepal" },
                { value: "physical", label: "Physical", hint: "Kathmandu or Pokhara" },
              ] as const
            ).map((option) => (
              <label
                key={option.value}
                className={cn(
                  "flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-royal/25",
                  values.mode === option.value ? "border-royal bg-royal-50" : errors.mode ? "border-accent" : "border-line hover:border-navy/30",
                )}
              >
                <input
                  type="radio"
                  name={fid("mode-radio")}
                  value={option.value}
                  checked={values.mode === option.value}
                  onChange={() => update("mode", option.value)}
                  className="mt-1 size-4 accent-royal"
                />
                <span>
                  <span className="block font-semibold text-navy">{option.label}</span>
                  <span className="block text-sm text-muted">{option.hint}</span>
                </span>
              </label>
            ))}
          </div>
          {fieldError("mode")}
        </fieldset>

        {values.mode === "physical" && (
          <fieldset
            id={fid("city")}
            tabIndex={-1}
            aria-describedby={describedBy("city")}
            className="focus:outline-none sm:col-span-2"
          >
            <legend className="font-medium text-navy">
              Location <span aria-hidden="true" className="text-accent">*</span>
            </legend>
            <div className="mt-2 grid gap-3 sm:grid-cols-2">
              {(
                [
                  { value: "kathmandu", label: "Kathmandu" },
                  { value: "pokhara", label: "Pokhara" },
                ] as const
              ).map((option) => (
                <label
                  key={option.value}
                  className={cn(
                    "flex cursor-pointer items-center gap-3 rounded-xl border p-4 font-semibold text-navy transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-royal/25",
                    values.city === option.value ? "border-royal bg-royal-50" : errors.city ? "border-accent" : "border-line hover:border-navy/30",
                  )}
                >
                  <input
                    type="radio"
                    name={fid("city-radio")}
                    value={option.value}
                    checked={values.city === option.value}
                    onChange={() => update("city", option.value)}
                    className="size-4 accent-royal"
                  />
                  {option.label}
                </label>
              ))}
            </div>
            {fieldError("city")}
          </fieldset>
        )}

        <div className="sm:col-span-2">
          <label htmlFor={fid("message")} className="font-medium text-navy">
            Message <span className="font-normal text-muted">(optional)</span>
          </label>
          <textarea
            id={fid("message")}
            name="message"
            rows={4}
            maxLength={MESSAGE_MAX_LENGTH}
            value={values.message}
            onChange={(e) => update("message", e.target.value)}
            placeholder="Anything you would like us to know, e.g. your preferred time to be contacted."
            aria-invalid={errors.message ? true : undefined}
            aria-describedby={describedBy("message", fid("message-count"))}
            className={cn(inputBase, "resize-y", errors.message ? "border-accent" : "border-line")}
          />
          <p id={fid("message-count")} className="mt-1 text-right text-xs text-muted">
            {values.message.length} / {MESSAGE_MAX_LENGTH}
          </p>
          {fieldError("message")}
        </div>

        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              id={fid("consent")}
              type="checkbox"
              checked={values.consent}
              onChange={(e) => update("consent", e.target.checked)}
              aria-invalid={errors.consent ? true : undefined}
              aria-describedby={describedBy("consent")}
              className="mt-1 size-5 shrink-0 accent-royal"
            />
            <span className="text-sm leading-relaxed text-ink">
              I agree that Easy Talks may contact me by phone, WhatsApp or email about this inquiry.{" "}
              <Link href="/privacy" className="font-medium text-royal underline underline-offset-2">
                Privacy policy
              </Link>
              <span aria-hidden="true" className="text-accent"> *</span>
            </span>
          </label>
          {fieldError("consent")}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-sm text-muted">
          Submitting opens WhatsApp with your inquiry prefilled. You review it and press Send. This website does not
          store your details.
        </p>
        <button type="submit" className={buttonClasses("whatsapp", "lg", "shrink-0")}>
          <WhatsAppIcon className="size-5" />
          Send inquiry via WhatsApp
        </button>
      </div>
    </form>
  );
}