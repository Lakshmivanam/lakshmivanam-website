import { z } from "zod";
import type { StaySlug } from "@/data/resort";

const STAY_SLUGS = ["hill-pavilion", "misty-stilt-cabin"] as const satisfies readonly StaySlug[];
const ISO_DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;

/** Strip ASCII control characters (except spaces) to prevent log/CRLF injection. */
export function sanitizeSingleLine(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, " ").replace(/\s+/g, " ").trim();
}

export function sanitizeMultiline(value: string): string {
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

function isValidIsoDate(value: string): boolean {
  if (!ISO_DATE_REGEX.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00.000Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

export const inquirySchema = z
  .object({
    staySlug: z.enum(STAY_SLUGS, {
      errorMap: () => ({ message: "Please select a valid stay." }),
    }),
    checkIn: z
      .string()
      .trim()
      .refine(isValidIsoDate, { message: "Enter a valid check-in date (YYYY-MM-DD)." }),
    checkOut: z
      .string()
      .trim()
      .refine(isValidIsoDate, { message: "Enter a valid check-out date (YYYY-MM-DD)." }),
    guests: z.coerce
      .number()
      .int("Guest count must be a whole number.")
      .min(1, "At least 1 guest is required.")
      .max(8, "Please note up to 8 guests here; mention larger groups in notes."),
    fullName: z
      .string()
      .transform(sanitizeSingleLine)
      .pipe(
        z
          .string()
          .min(2, "Please share your name.")
          .max(100, "Name must be 100 characters or fewer.")
      ),
    phone: z
      .string()
      .transform(sanitizeSingleLine)
      .pipe(
        z
          .string()
          .min(7, "Please enter a valid phone or WhatsApp number.")
          .max(24, "Phone number is too long.")
          .regex(/^[+\d\s()-]+$/, "Use only digits, spaces, +, -, or parentheses.")
      ),
    email: z
      .union([
        z.literal(""),
        z
          .string()
          .transform(sanitizeSingleLine)
          .pipe(z.string().email("Enter a valid email address.").max(120)),
      ])
      .optional()
      .default(""),
    notes: z
      .string()
      .optional()
      .default("")
      .transform(sanitizeMultiline)
      .pipe(z.string().max(1000, "Notes must be 1,000 characters or fewer.")),
    /** Hidden honeypot field — should always be empty for real guests */
    website: z.string().max(200).optional().default(""),
  })
  .superRefine((data, ctx) => {
    const start = new Date(`${data.checkIn}T00:00:00.000Z`);
    const end = new Date(`${data.checkOut}T00:00:00.000Z`);

    // Allow a 1-day cushion for global timezone differences
    const earliest = new Date();
    earliest.setUTCHours(0, 0, 0, 0);
    earliest.setUTCDate(earliest.getUTCDate() - 1);

    if (start < earliest) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["checkIn"],
        message: "Check-in date cannot be in the past.",
      });
    }

    if (end <= start) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["checkOut"],
        message: "Check-out must be after check-in.",
      });
    } else {
      const nights = Math.round((end.getTime() - start.getTime()) / 86_400_000);
      if (nights > 30) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["checkOut"],
          message: "For stays longer than 30 nights, please message us directly on WhatsApp.",
        });
      }
    }

    if (data.staySlug === "misty-stilt-cabin" && data.guests > 3) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["guests"],
        message:
          "The Misty Stilt Cabin is best for 2 guests (max 3 on request). Consider the Octagonal Hill Pavilion for larger groups.",
      });
    }
  });

export type InquiryInput = z.input<typeof inquirySchema>;
export type ValidatedInquiry = z.output<typeof inquirySchema>;

export interface InquirySuccessResponse {
  ok: true;
  referenceId: string;
  message: string;
  whatsappUrl: string;
  forwarded: boolean;
}

export interface InquiryErrorResponse {
  ok: false;
  error: string;
  fieldErrors?: Record<string, string[] | undefined>;
}
