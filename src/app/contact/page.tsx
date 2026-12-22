import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { InquiryForm } from "@/components/booking/InquiryForm";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { RESORT, type StaySlug } from "@/data/resort";
import { buildInstagramDmUrl, buildWhatsAppUrl } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Contact & Direct Booking",
  description:
    "Send a booking inquiry or chat directly on WhatsApp with Lakshmi vanam for availability, seasonal rates, and directions.",
};

interface ContactPageProps {
  searchParams: Promise<{
    stay?: string | string[];
    checkIn?: string | string[];
    checkOut?: string | string[];
    guests?: string | string[];
  }>;
}

function firstParam(value: string | string[] | undefined): string | undefined {
  return Array.isArray(value) ? value[0] : value;
}

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const params = await searchParams;
  const rawStay = firstParam(params.stay);
  const initialStaySlug: StaySlug =
    rawStay === "misty-stilt-cabin" ? "misty-stilt-cabin" : "hill-pavilion";

  const rawCheckIn = firstParam(params.checkIn);
  const rawCheckOut = firstParam(params.checkOut);
  const isoPattern = /^\d{4}-\d{2}-\d{2}$/;
  const initialCheckIn =
    rawCheckIn && isoPattern.test(rawCheckIn) ? rawCheckIn : undefined;
  const initialCheckOut =
    rawCheckOut && isoPattern.test(rawCheckOut) ? rawCheckOut : undefined;

  const parsedGuests = Number(firstParam(params.guests));
  const initialGuests =
    Number.isInteger(parsedGuests) && parsedGuests >= 1 && parsedGuests <= 8
      ? parsedGuests
      : initialStaySlug === "misty-stilt-cabin"
        ? 2
        : 4;

  const whatsappUrl = buildWhatsAppUrl({
    staySlug: initialStaySlug,
    checkIn: initialCheckIn,
    checkOut: initialCheckOut,
    guests: initialGuests,
  });
  const instagramDmUrl = buildInstagramDmUrl();

  return (
    <div className="container-site py-14 sm:py-20">
      <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <p className="eyebrow">Direct Reservations</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-forest-deep sm:text-5xl">
            Let&apos;s plan your time in the hills
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ink-muted">
            Every stay is coordinated personally so you receive accurate seasonal
            pricing, meal options, and clear daylight directions to the gate.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full sm:w-auto"
            >
              <MessageCircle className="h-4 w-4 text-amber-lantern" aria-hidden="true" />
              Chat Instantly on WhatsApp
            </a>
            <a
              href={instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full sm:w-auto"
            >
              <InstagramIcon className="h-4 w-4" />
              DM {RESORT.contact.instagramHandle}
            </a>
          </div>

          <div className="mt-8 space-y-5 rounded-card border border-plaster-stone bg-white/80 p-6 shadow-card">
            <div className="flex items-start gap-3">
              <Phone className="mt-1 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Phone / WhatsApp
                </p>
                <p className="mt-0.5 text-sm font-medium text-forest-deep">
                  {RESORT.contact.phoneDisplay}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Email
                </p>
                <a
                  href={`mailto:${RESORT.contact.email}`}
                  className="mt-0.5 block break-all text-sm font-medium text-forest-deep hover:text-terracotta"
                >
                  {RESORT.contact.email}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <InstagramIcon className="mt-1 h-4 w-4 shrink-0 text-terracotta" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Instagram
                </p>
                <a
                  href={RESORT.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 block text-sm font-medium text-forest-deep hover:text-terracotta"
                >
                  {RESORT.contact.instagramHandle}
                </a>
                <p className="mt-0.5 text-xs text-ink-muted">
                  Recent reels, misty mornings &amp; direct messages.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Timings
                </p>
                <p className="mt-0.5 text-sm text-ink-muted">
                  Check-in {RESORT.timings.checkIn} · Check-out {RESORT.timings.checkOut}
                  <br />
                  Quiet hours {RESORT.timings.quietHours}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-subtle">
                  Getting Here
                </p>
                <p className="mt-0.5 text-sm font-medium text-forest-deep">
                  {RESORT.location.region}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {RESORT.location.addressPlaceholder} {RESORT.location.arrivalTip}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div id="inquire" className="scroll-mt-24 lg:col-span-7">
          <InquiryForm
            initialStaySlug={initialStaySlug}
            initialCheckIn={initialCheckIn}
            initialCheckOut={initialCheckOut}
            initialGuests={initialGuests}
          />
        </div>
      </div>
    </div>
  );
}
