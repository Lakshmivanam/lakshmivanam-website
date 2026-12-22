import Link from "next/link";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { RESORT, STAYS } from "@/data/resort";
import { buildWhatsAppUrl } from "@/lib/booking";

export function SiteFooter() {
  const whatsappHref = buildWhatsAppUrl();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-deep text-plaster">
      <div className="container-site py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <BrandMark tone="light" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-plaster/80">
              {RESORT.tagline}
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta px-4 py-2 text-xs font-medium text-plaster transition-colors hover:bg-terracotta-deep"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp Booking
              </a>
              <Link
                href="/contact#inquire"
                className="inline-flex items-center rounded-full border border-plaster/30 px-4 py-2 text-xs font-medium text-plaster transition-colors hover:bg-plaster/10"
              >
                Direct Inquiry
              </Link>
            </div>
          </div>

          <div className="md:col-span-2">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-plaster/65">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-plaster/85">
              <li>
                <Link href="/" className="transition-colors hover:text-plaster">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/stays" className="transition-colors hover:text-plaster">
                  Stays
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="transition-colors hover:text-plaster">
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/policies" className="transition-colors hover:text-plaster">
                  Policies
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-plaster">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-plaster/65">
              Our Stays
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-plaster/85">
              {STAYS.map((stay) => (
                <li key={stay.slug}>
                  <Link
                    href={`/stays/${stay.slug}`}
                    className="transition-colors hover:text-plaster"
                  >
                    {stay.name}
                  </Link>
                  <span className="block text-xs text-plaster/60">
                    Up to {stay.maxGuests} guests
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-5 flex items-start gap-2 text-xs text-plaster/75">
              <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-lantern" aria-hidden="true" />
              <span>
                Check-in {RESORT.timings.checkIn} · Check-out {RESORT.timings.checkOut}
                <br />
                Quiet hours {RESORT.timings.quietHours}
              </span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-plaster/65">
              Direct Reservations
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-plaster/85">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-amber-lantern" aria-hidden="true" />
                <span>{RESORT.contact.phoneDisplay}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-amber-lantern" aria-hidden="true" />
                <a
                  href={`mailto:${RESORT.contact.email}`}
                  className="break-all transition-colors hover:text-plaster"
                >
                  {RESORT.contact.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <InstagramIcon className="mt-0.5 h-4 w-4 shrink-0 text-amber-lantern" />
                <a
                  href={RESORT.contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow Lakshmi vanam on Instagram (${RESORT.contact.instagramHandle})`}
                  className="transition-colors hover:text-plaster"
                >
                  {RESORT.contact.instagramHandle}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-amber-lantern" aria-hidden="true" />
                <span className="text-xs leading-relaxed text-plaster/75">
                  {RESORT.location.region}
                  <br />
                  {RESORT.location.addressPlaceholder}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-plaster/15 pt-6 text-xs text-plaster/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {RESORT.name}. All rights reserved.</p>
          <p>
            Direct bookings confirmed personally — no payment is charged via this inquiry site.
          </p>
        </div>
      </div>
    </footer>
  );
}
