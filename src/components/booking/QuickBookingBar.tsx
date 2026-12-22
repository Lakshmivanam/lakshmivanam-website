"use client";

import Link from "next/link";
import { CalendarDays, MessageCircle, Users } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { RESORT, STAYS, type StaySlug } from "@/data/resort";
import {
  buildBookingSummaryText,
  buildInstagramDmUrl,
  buildWhatsAppUrl,
  calculateNights,
  getLocalIsoDate,
} from "@/lib/booking";

interface QuickBookingBarProps {
  defaultStaySlug?: StaySlug;
}

export function QuickBookingBar({
  defaultStaySlug = "hill-pavilion",
}: QuickBookingBarProps) {
  const [staySlug, setStaySlug] = useState<StaySlug>(defaultStaySlug);
  const [todayIso, setTodayIso] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [dmNotice, setDmNotice] = useState<string | null>(null);
  const noticeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setTodayIso(getLocalIsoDate(0));
    setCheckIn(getLocalIsoDate(2));
    setCheckOut(getLocalIsoDate(4));
    return () => {
      if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    };
  }, []);

  const nights = calculateNights(checkIn, checkOut);
  const query = new URLSearchParams({
    stay: staySlug,
    guests: String(guests),
    ...(checkIn ? { checkIn } : {}),
    ...(checkOut ? { checkOut } : {}),
  }).toString();

  const bookingParams = {
    staySlug,
    checkIn: checkIn || undefined,
    checkOut: checkOut || undefined,
    guests,
  };
  const whatsappUrl = buildWhatsAppUrl(bookingParams);
  const instagramDmUrl = buildInstagramDmUrl();

  const showNotice = (message: string) => {
    setDmNotice(message);
    if (noticeTimerRef.current) clearTimeout(noticeTimerRef.current);
    noticeTimerRef.current = setTimeout(() => setDmNotice(null), 6000);
  };

  const handleInstagramDmClick = () => {
    const summaryText = buildBookingSummaryText(bookingParams);
    try {
      const clipboard = navigator.clipboard;
      if (clipboard?.writeText) {
        void clipboard
          .writeText(summaryText)
          .then(() => {
            showNotice(
              `Booking details copied — paste into ${RESORT.contact.instagramHandle} DM`
            );
          })
          .catch(() => {
            showNotice(
              `Opening ${RESORT.contact.instagramHandle} DM — share your dates there`
            );
          });
      } else {
        showNotice(
          `Opening ${RESORT.contact.instagramHandle} DM — share your dates there`
        );
      }
    } catch {
      showNotice(
        `Opening ${RESORT.contact.instagramHandle} DM — share your dates there`
      );
    }
  };

  const handleCheckInChange = (value: string) => {
    setCheckIn(value);
    if (checkOut && value >= checkOut) {
      const next = new Date(`${value}T00:00:00.000Z`);
      if (!Number.isNaN(next.getTime())) {
        next.setUTCDate(next.getUTCDate() + 2);
        setCheckOut(next.toISOString().slice(0, 10));
      }
    }
  };

  return (
    <section
      aria-label="Quick availability checker"
      className="relative z-20 -mt-8 px-4 sm:-mt-12 sm:px-8"
    >
      <div className="mx-auto max-w-5xl rounded-2xl border border-plaster-stone/80 bg-plaster/95 p-4 shadow-soft backdrop-blur-md sm:p-5">
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-3">
            <label htmlFor="quick-stay" className="field-label">
              Stay
            </label>
            <select
              id="quick-stay"
              value={staySlug}
              onChange={(e) => setStaySlug(e.target.value as StaySlug)}
              className="field-input"
            >
              {STAYS.map((stay) => (
                <option key={stay.slug} value={stay.slug}>
                  {stay.name}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="quick-checkin" className="field-label flex items-center gap-1">
              <CalendarDays className="h-3 w-3" aria-hidden="true" />
              Check-in
            </label>
            <input
              id="quick-checkin"
              type="date"
              value={checkIn}
              min={todayIso || undefined}
              onChange={(e) => handleCheckInChange(e.target.value)}
              className="field-input"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="quick-checkout" className="field-label flex items-center gap-1">
              <CalendarDays className="h-3 w-3" aria-hidden="true" />
              Check-out
            </label>
            <input
              id="quick-checkout"
              type="date"
              value={checkOut}
              min={checkIn || todayIso || undefined}
              onChange={(e) => setCheckOut(e.target.value)}
              className="field-input"
            />
          </div>

          <div className="lg:col-span-2">
            <label htmlFor="quick-guests" className="field-label flex items-center gap-1">
              <Users className="h-3 w-3" aria-hidden="true" />
              Guests
            </label>
            <select
              id="quick-guests"
              value={guests}
              onChange={(e) => setGuests(Number(e.target.value))}
              className="field-input"
            >
              {[1, 2, 3, 4, 5, 6].map((count) => (
                <option key={count} value={count}>
                  {count} {count === 1 ? "Guest" : "Guests"}
                </option>
              ))}
            </select>
          </div>

          <div className="flex flex-col gap-2 sm:col-span-2 lg:col-span-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full px-4 py-2.5 text-xs"
            >
              <MessageCircle className="h-4 w-4 text-amber-lantern" aria-hidden="true" />
              Check on WhatsApp
            </a>
            <a
              href={instagramDmUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={handleInstagramDmClick}
              className="btn-outline w-full px-4 py-2 text-xs"
            >
              <InstagramIcon className="h-3.5 w-3.5" />
              Book via Instagram DM
            </a>
            <Link
              href={`/contact?${query}#inquire`}
              className="inline-flex items-center justify-center rounded-full border border-terracotta/40 px-4 py-2 text-xs font-medium text-terracotta transition-colors hover:bg-terracotta-soft"
            >
              Send Direct Inquiry{nights ? ` · ${nights} ${nights === 1 ? "night" : "nights"}` : ""}
            </Link>
          </div>
        </div>
        {dmNotice && (
          <p
            role="status"
            aria-live="polite"
            className="mt-3 rounded-xl border border-forest/20 bg-forest-mist/80 px-3.5 py-2 text-center text-xs font-medium text-forest-deep"
          >
            {dmNotice}
          </p>
        )}
      </div>
    </section>
  );
}
