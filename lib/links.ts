import { contact, type PhoneNumber } from "@/data/site";

export function telHref(phone: PhoneNumber = contact.primaryPhone): string {
  return `tel:${phone.e164}`;
}

export function mailtoHref(subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${contact.email}${query ? `?${query}` : ""}`;
}

/** wa.me link to the institute WhatsApp number, optionally with a prefilled message. */
export function whatsappHref(message?: string): string {
  const number = contact.whatsapp.e164.replace(/\D/g, "");
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export const defaultWhatsappMessage =
  "Hello Easy Talks, I would like to know more about your training programs.";

export function googleMapsSearchHref(query: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function googleMapsEmbedSrc(query: string): string {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=17&output=embed`;
}
