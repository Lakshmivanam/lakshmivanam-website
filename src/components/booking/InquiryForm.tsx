"use client";

import { CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { RESORT, STAYS, type StaySlug } from "@/data/resort";
import {
  buildBookingSummaryText,
  buildInstagramDmUrl,
  buildWhatsAppUrl,
  calculateNights,
  getLocalIsoDate,
  type BookingMessageParams,
} from "@/lib/booking";
import {
  inquirySchema,
  type InquiryErrorResponse,
  type InquirySuccessResponse,
} from "@/lib/validation";

interface InquiryFormProps {
  initialStaySlug?: StaySlug;
  initialCheckIn?: string;
  initialCheckOut?: string;
  initialGuests?: number;
  compact?: boolean;
}

export function InquiryForm({
  initialStaySlug = "hill-pavilion",
  initialCheckIn,
  initialCheckOut,
  initialGuests = 2,
  compact = false,
}: InquiryFormProps) {
  const [staySlug, setStaySlug] = useState<StaySlug>(initialStaySlug);
  const [todayIso, setTodayIso] = useState("");
  const [checkIn, setCheckIn] = useState(initialCheckIn ?? "");
  const [checkOut, setCheckOut] = useState(initialCheckOut ?? "");
  const [guests, setGuests] = useState(initialGuests);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string[] | undefined>>({});
  const [result, setResult] = useState<InquirySuccessResponse | null>(null);
  const [dmNotice, setDmNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setTodayIso(getLocalIsoDate(0));
    if (!initialCheckIn) setCheckIn(getLocalIsoDate(2));
    if (!initialCheckOut) setCheckOut(getLocalIsoDate(4));
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, [initialCheckIn, initialCheckOut]);

  const nights = calculateNights(checkIn, checkOut);
  const bookingParams: BookingMessageParams = {
    staySlug,
    checkIn: checkIn || undefined,
    checkOut: checkOut || undefined,
    guests,
    fullName: fullName.trim() || undefined,
    notes: notes.trim() || undefined,
  };
  const liveWhatsappUrl = buildWhatsAppUrl(bookingParams);
  const instagramDmUrl = buildInstagramDmUrl();

  const showDmNotice = (message: string) => {
    setDmNotice(message);
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setDmNotice(null), 6000);
  };

  const handleInstagramDmClick = (referenceId?: string) => {
    const summaryText = buildBookingSummaryText(
      referenceId ? { ...bookingParams, referenceId } : bookingParams
    );
    try {
      const clipboard = navigator.clipboard;
      if (clipboard?.writeText) {
        void clipboard
          .writeText(summaryText)
          .then(() => {
            showDmNotice(
              `Booking details copied — paste into ${RESORT.contact.instagramHandle} DM`
            );
          })
          .catch(() => {
            showDmNotice(
              `Opening ${RESORT.contact.instagramHandle} DM — share your dates there`
            );
          });
      } else {
        showDmNotice(
          `Opening ${RESORT.contact.instagramHandle} DM — share your dates there`
        );
      }
    } catch {
      showDmNotice(
        `Opening ${RESORT.contact.instagramHandle} DM — share your dates there`
      );
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setFieldErrors({});

    const payload = {
      staySlug,
      checkIn,
      checkOut,
      guests,
      fullName,
      phone,
      email,
      notes,
      website,
    };

    const parsed = inquirySchema.safeParse(payload);
    if (!parsed.success) {
      setFieldErrors(parsed.error.flatten().fieldErrors);
      setFormError("Please review the highlighted fields and try again.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = (await response.json()) as
        | InquirySuccessResponse
        | InquiryErrorResponse;

      if (!response.ok || !data.ok) {
        const errorData = data as InquiryErrorResponse;
        setFormError(
          errorData.error ||
            "Could not send your inquiry right now. Please message us directly on WhatsApp."
        );
        if (errorData.fieldErrors) setFieldErrors(errorData.fieldErrors);
        return;
      }

      setResult(data);
    } catch {
      setFormError(
        "Network error while submitting your inquiry. You can send the exact details on WhatsApp below."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-card border border-forest/20 bg-forest-mist/70 p-6 sm:p-8"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-forest" aria-hidden="true" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-forest">
              Inquiry Received · Ref {result.referenceId}
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-deep">
              Thank you — we look forward to hosting you.
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {result.message} No payment has been taken. For the fastest confirmation,
              share your reference directly on WhatsApp.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={result.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                <MessageCircle className="h-4 w-4 text-amber-lantern" aria-hidden="true" />
                Continue on WhatsApp
              </a>
              <a
                href={instagramDmUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => handleInstagramDmClick(result.referenceId)}
                className="btn-outline"
              >
                <InstagramIcon className="h-4 w-4" />
                Book via Instagram DM
              </a>
              <button
                type="button"
                onClick={() => {
                  setResult(null);
                  setNotes("");
                  setDmNotice(null);
                }}
                className="btn-outline"
              >
                Send another inquiry
              </button>
            </div>
            {dmNotice && (
              <p
                role="status"
                aria-live="polite"
                className="mt-3 rounded-xl border border-forest/20 bg-white/80 px-3.5 py-2 text-xs font-medium text-forest-deep"
              >
                {dmNotice}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  const getFieldError = (name: string): string | undefined => fieldErrors[name]?.[0];

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={`rounded-card border border-plaster-stone bg-white/80 shadow-card ${
        compact ? "p-5 sm:p-6" : "p-6 sm:p-8"
      }`}
    >
      <div className="mb-5">
        <p className="eyebrow">Direct Reservation Inquiry</p>
        <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-deep sm:text-3xl">
          Check dates &amp; direct tariff
        </h3>
        <p className="mt-1.5 text-sm text-ink-muted">
          No upfront charge or automated billing. {RESORT.contact.responseWindow}.
        </p>
      </div>

      {/* Honeypot anti-spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {formError && (
        <div
          role="alert"
          className="mb-5 rounded-xl border border-terracotta/30 bg-terracotta-soft px-4 py-3 text-sm text-terracotta-deep"
        >
          {formError}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="inquiry-stay" className="field-label">
            Preferred Stay
          </label>
          <select
            id="inquiry-stay"
            name="staySlug"
            value={staySlug}
            onChange={(e) => setStaySlug(e.target.value as StaySlug)}
            className="field-input"
          >
            {STAYS.map((stay) => (
              <option key={stay.slug} value={stay.slug}>
                {stay.name} (Up to {stay.maxGuests} guests)
              </option>
            ))}
          </select>
          {getFieldError("staySlug") && (
            <p className="mt-1 text-xs text-terracotta-deep">{getFieldError("staySlug")}</p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-checkin" className="field-label">
            Check-in
          </label>
          <input
            id="inquiry-checkin"
            name="checkIn"
            type="date"
            required
            min={todayIso || undefined}
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="field-input"
          />
          {getFieldError("checkIn") && (
            <p className="mt-1 text-xs text-terracotta-deep">{getFieldError("checkIn")}</p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-checkout" className="field-label">
            Check-out
          </label>
          <input
            id="inquiry-checkout"
            name="checkOut"
            type="date"
            required
            min={checkIn || todayIso || undefined}
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="field-input"
          />
          {getFieldError("checkOut") && (
            <p className="mt-1 text-xs text-terracotta-deep">{getFieldError("checkOut")}</p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-guests" className="field-label">
            Guests
          </label>
          <select
            id="inquiry-guests"
            name="guests"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="field-input"
          >
            {[1, 2, 3, 4, 5, 6, 7, 8].map((count) => (
              <option key={count} value={count}>
                {count} {count === 1 ? "Guest" : "Guests"}
              </option>
            ))}
          </select>
          {getFieldError("guests") && (
            <p className="mt-1 text-xs text-terracotta-deep">{getFieldError("guests")}</p>
          )}
        </div>

        <div className="flex items-end pb-2.5 text-xs text-ink-muted">
          {nights ? (
            <span>
              Selected stay: <strong className="text-forest">{nights}</strong>{" "}
              {nights === 1 ? "night" : "nights"} · Check-in {RESORT.timings.checkIn}
            </span>
          ) : (
            <span>Select dates to calculate nights.</span>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-name" className="field-label">
            Full Name *
          </label>
          <input
            id="inquiry-name"
            name="fullName"
            type="text"
            required
            autoComplete="name"
            maxLength={100}
            placeholder="Your name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="field-input"
          />
          {getFieldError("fullName") && (
            <p className="mt-1 text-xs text-terracotta-deep">{getFieldError("fullName")}</p>
          )}
        </div>

        <div>
          <label htmlFor="inquiry-phone" className="field-label">
            Phone / WhatsApp *
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            maxLength={24}
            placeholder="+91 98765 43210"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="field-input"
          />
          {getFieldError("phone") && (
            <p className="mt-1 text-xs text-terracotta-deep">{getFieldError("phone")}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="inquiry-email" className="field-label">
            Email (Optional)
          </label>
          <input
            id="inquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={120}
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="field-input"
          />
          {getFieldError("email") && (
            <p className="mt-1 text-xs text-terracotta-deep">{getFieldError("email")}</p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label htmlFor="inquiry-notes" className="field-label">
            Preferences / Questions (Optional)
          </label>
          <textarea
            id="inquiry-notes"
            name="notes"
            rows={3}
            maxLength={1000}
            placeholder="Arrival time, home-style meal preferences, extra bedding, or special occasions..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="field-input resize-y"
          />
          {getFieldError("notes") && (
            <p className="mt-1 text-xs text-terracotta-deep">{getFieldError("notes")}</p>
          )}
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <button type="submit" disabled={submitting} className="btn-terracotta w-full sm:w-auto">
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Sending Inquiry...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" aria-hidden="true" />
              Submit Inquiry
            </>
          )}
        </button>

        <a
          href={liveWhatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary w-full sm:w-auto"
        >
          <MessageCircle className="h-4 w-4 text-amber-lantern" aria-hidden="true" />
          WhatsApp
        </a>

        <a
          href={instagramDmUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => handleInstagramDmClick()}
          className="btn-outline w-full sm:w-auto"
        >
          <InstagramIcon className="h-4 w-4" />
          Book via Instagram DM
        </a>
      </div>
      {dmNotice && (
        <p
          role="status"
          aria-live="polite"
          className="mt-3 rounded-xl border border-forest/20 bg-forest-mist/80 px-3.5 py-2 text-xs font-medium text-forest-deep"
        >
          {dmNotice}
        </p>
      )}
    </form>
  );
}
