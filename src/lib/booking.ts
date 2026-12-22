import { RESORT, getStayBySlug, type StaySlug } from "@/data/resort";

export interface BookingMessageParams {
  staySlug?: StaySlug;
  checkIn?: string;
  checkOut?: string;
  guests?: number;
  estimatedTotal?: string;
  fullName?: string;
  notes?: string;
  referenceId?: string;
}

export type WhatsAppMessageParams = BookingMessageParams;

const ALLOWED_INSTAGRAM_HOSTS = new Set([
  "ig.me",
  "instagram.com",
  "www.instagram.com",
]);

export function getLocalIsoDate(offsetDays = 0): string {
  const date = new Date();
  date.setDate(date.getDate() + offsetDays);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function calculateNights(checkIn: string, checkOut: string): number | null {
  if (!checkIn || !checkOut) return null;
  const start = new Date(`${checkIn}T00:00:00.000Z`);
  const end = new Date(`${checkOut}T00:00:00.000Z`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return null;
  const diff = Math.round((end.getTime() - start.getTime()) / 86_400_000);
  return diff > 0 ? diff : null;
}

export function formatReadableDate(iso: string): string {
  if (!iso) return "";
  const parsed = new Date(`${iso}T00:00:00.000Z`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsed);
}

/**
 * Shared plain-text booking summary reused by both WhatsApp deep links
 * and Instagram DM clipboard copy.
 */
export function buildBookingSummaryText(params: BookingMessageParams = {}): string {
  const stay = params.staySlug ? getStayBySlug(params.staySlug) : undefined;
  const nights =
    params.checkIn && params.checkOut
      ? calculateNights(params.checkIn, params.checkOut)
      : null;

  const lines: string[] = ["Hello Lakshmi vanam team,"];
  if (params.referenceId) {
    lines.push(`I just submitted an inquiry (Ref: ${params.referenceId}).`);
  } else {
    lines.push("I would like to check availability for a stay.");
  }

  if (stay) lines.push(`• Stay: ${stay.name}`);
  if (params.checkIn) {
    lines.push(`• Check-in: ${formatReadableDate(params.checkIn)}`);
  }
  if (params.checkOut) {
    lines.push(`• Check-out: ${formatReadableDate(params.checkOut)}`);
  }
  if (nights) {
    lines.push(`• Nights: ${nights} ${nights === 1 ? "night" : "nights"}`);
  }
  if (typeof params.guests === "number" && params.guests > 0) {
    lines.push(`• Guests: ${params.guests}`);
  }
  if (params.estimatedTotal) {
    lines.push(`• Estimated Total: ${params.estimatedTotal}`);
  } else if (stay) {
    lines.push(`• Estimated Total: ${stay.rateLabel}`);
  }
  if (params.fullName) lines.push(`• Name: ${params.fullName}`);
  if (params.notes) lines.push(`• Notes: ${params.notes}`);

  lines.push("Please share availability and direct tariff details. Thank you!");

  return lines.join("\n");
}

/**
 * Strictly constructs an allowlisted https://wa.me/<digits>?text=... URL.
 * Never accepts arbitrary hosts or unencoded query strings.
 */
export function buildWhatsAppUrl(params: BookingMessageParams = {}): string {
  const digits = RESORT.contact.whatsappNumber.replace(/\D/g, "");
  const encodedText = encodeURIComponent(buildBookingSummaryText(params));
  return `https://wa.me/${digits}?text=${encodedText}`;
}

/**
 * Returns the validated Instagram DM deep link (https://ig.me/m/staylakshmivanam),
 * falling back to the official Instagram profile URL.
 */
export function buildInstagramDmUrl(): string {
  const candidates = [
    RESORT.contact.instagramDmUrl,
    RESORT.contact.instagramUrl,
    "https://www.instagram.com/staylakshmivanam",
  ];

  for (const candidate of candidates) {
    try {
      const parsed = new URL(candidate);
      if (
        parsed.protocol === "https:" &&
        ALLOWED_INSTAGRAM_HOSTS.has(parsed.hostname.toLowerCase())
      ) {
        return parsed.toString();
      }
    } catch {
      // Try next fallback
    }
  }

  return "https://www.instagram.com/staylakshmivanam";
}
