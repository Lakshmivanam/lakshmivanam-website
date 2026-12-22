import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getStayBySlug } from "@/data/resort";
import { buildWhatsAppUrl } from "@/lib/booking";
import { checkInquiryRateLimit } from "@/lib/rate-limit";
import {
  inquirySchema,
  type InquiryErrorResponse,
  type InquirySuccessResponse,
} from "@/lib/validation";

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16_384; // 16 KB
const WEBHOOK_TIMEOUT_MS = 6_000;

function generateReferenceId(): string {
  const datePart = new Date().toISOString().slice(0, 10).replace(/-/g, "");
  const randPart = crypto.randomBytes(2).toString("hex").toUpperCase();
  return `LV-${datePart}-${randPart}`;
}

function getClientIdentifier(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  const firstIp = forwarded?.split(",")[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  return firstIp || realIp || "unknown";
}

function isAllowedWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    const body: InquiryErrorResponse = {
      ok: false,
      error: "Expected an application/json request body.",
    };
    return NextResponse.json(body, { status: 415 });
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredBytes = Number(contentLengthHeader);
    if (!Number.isNaN(declaredBytes) && declaredBytes > MAX_BODY_BYTES) {
      const body: InquiryErrorResponse = {
        ok: false,
        error: "Request payload is too large.",
      };
      return NextResponse.json(body, { status: 413 });
    }
  }

  const clientId = getClientIdentifier(request);
  const rateLimit = checkInquiryRateLimit(clientId);
  if (!rateLimit.allowed) {
    const body: InquiryErrorResponse = {
      ok: false,
      error: "Too many inquiries sent in a short time. Please try again shortly or message us on WhatsApp.",
    };
    return NextResponse.json(body, {
      status: 429,
      headers: { "Retry-After": String(rateLimit.retryAfterSeconds) },
    });
  }

  let rawText: string;
  try {
    rawText = await request.text();
  } catch {
    const body: InquiryErrorResponse = {
      ok: false,
      error: "Unable to read request body.",
    };
    return NextResponse.json(body, { status: 400 });
  }

  if (rawText.length > MAX_BODY_BYTES) {
    const body: InquiryErrorResponse = {
      ok: false,
      error: "Request payload is too large.",
    };
    return NextResponse.json(body, { status: 413 });
  }

  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawText);
  } catch {
    const body: InquiryErrorResponse = {
      ok: false,
      error: "Invalid JSON payload.",
    };
    return NextResponse.json(body, { status: 400 });
  }

  const validation = inquirySchema.safeParse(parsedJson);
  if (!validation.success) {
    const body: InquiryErrorResponse = {
      ok: false,
      error: "Please check the highlighted fields and resubmit.",
      fieldErrors: validation.error.flatten().fieldErrors,
    };
    return NextResponse.json(body, { status: 400 });
  }

  const inquiry = validation.data;
  const referenceId = generateReferenceId();

  // Honeypot triggered — silently pretend success without forwarding or logging
  if (inquiry.website.trim().length > 0) {
    const fakeBody: InquirySuccessResponse = {
      ok: true,
      referenceId,
      message: "Your stay inquiry has been logged.",
      whatsappUrl: buildWhatsAppUrl({ referenceId }),
      forwarded: false,
    };
    return NextResponse.json(fakeBody, { status: 200 });
  }

  const stay = getStayBySlug(inquiry.staySlug);
  const whatsappUrl = buildWhatsAppUrl({
    staySlug: inquiry.staySlug,
    checkIn: inquiry.checkIn,
    checkOut: inquiry.checkOut,
    guests: inquiry.guests,
    fullName: inquiry.fullName,
    notes: inquiry.notes || undefined,
    referenceId,
  });

  // Optional server-side forwarding to an HTTPS webhook (CRM / email relay / Sheets)
  let forwarded = false;
  const webhookUrl = process.env.INQUIRY_WEBHOOK_URL?.trim() ?? "";
  if (webhookUrl && isAllowedWebhookUrl(webhookUrl)) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), WEBHOOK_TIMEOUT_MS);
    try {
      const response = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          referenceId,
          submittedAt: new Date().toISOString(),
          staySlug: inquiry.staySlug,
          stayName: stay?.name ?? inquiry.staySlug,
          checkIn: inquiry.checkIn,
          checkOut: inquiry.checkOut,
          guests: inquiry.guests,
          fullName: inquiry.fullName,
          phone: inquiry.phone,
          email: inquiry.email,
          notes: inquiry.notes,
        }),
      });
      forwarded = response.ok;
    } catch {
      forwarded = false;
    } finally {
      clearTimeout(timer);
    }
  } else {
    // Log minimal non-PII telemetry when no webhook is configured
    console.info("[inquiry]", {
      referenceId,
      staySlug: inquiry.staySlug,
      checkIn: inquiry.checkIn,
      checkOut: inquiry.checkOut,
      guests: inquiry.guests,
      webhookConfigured: Boolean(webhookUrl),
    });
  }

  const successBody: InquirySuccessResponse = {
    ok: true,
    referenceId,
    message: forwarded
      ? `We received your inquiry for ${stay?.name ?? "Lakshmi vanam"} and forwarded it to our reservations desk.`
      : `Your inquiry details for ${stay?.name ?? "Lakshmi vanam"} are validated and ready — tap below to send directly via WhatsApp for the quickest reply.`,
    whatsappUrl,
    forwarded,
  };

  return NextResponse.json(successBody, {
    status: 201,
    headers: { "Cache-Control": "no-store" },
  });
}
