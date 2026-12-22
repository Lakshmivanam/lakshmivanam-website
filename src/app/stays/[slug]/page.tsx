import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  Check,
  Clock,
  Info,
  MapPin,
  MessageCircle,
  Users,
} from "lucide-react";
import { InquiryForm } from "@/components/booking/InquiryForm";
import { StayPhotoViewer } from "@/components/stays/StayPhotoViewer";
import {
  RESORT,
  STAYS,
  getPhotoById,
  getStayBySlug,
  type ResortPhoto,
} from "@/data/resort";
import { buildWhatsAppUrl } from "@/lib/booking";

interface StayDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return STAYS.map((stay) => ({ slug: stay.slug }));
}

export async function generateMetadata({
  params,
}: StayDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const stay = getStayBySlug(slug);
  if (!stay) {
    return { title: "Stay Not Found" };
  }
  const hero = getPhotoById(stay.heroImageId);
  return {
    title: stay.name,
    description: stay.tagline,
    openGraph: {
      title: `${stay.name} | ${RESORT.name}`,
      description: stay.tagline,
      images: hero ? [{ url: hero.src, alt: hero.alt }] : undefined,
    },
  };
}

export default async function StayDetailPage({ params }: StayDetailPageProps) {
  const { slug } = await params;
  const stay = getStayBySlug(slug);
  if (!stay) notFound();

  const photos: ResortPhoto[] = stay.galleryImageIds
    .map((id) => getPhotoById(id))
    .filter((photo): photo is ResortPhoto => photo !== undefined);

  const whatsappUrl = buildWhatsAppUrl({
    staySlug: stay.slug,
    guests: stay.slug === "misty-stilt-cabin" ? 2 : 4,
  });

  const otherStays = STAYS.filter((item) => item.slug !== stay.slug);

  return (
    <div className="container-site py-10 sm:py-14">
      <Link
        href="/stays"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-forest"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to all stays
      </Link>

      <div className="mt-6 grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Full uncropped photography + story */}
        <div className="lg:col-span-7">
          <StayPhotoViewer photos={photos} />

          <div className="mt-8">
            <p className="eyebrow">{stay.eyebrow}</p>
            <h1 className="mt-2 font-serif text-4xl font-semibold text-forest-deep sm:text-5xl">
              {stay.name}
            </h1>
            <p className="mt-3 text-base leading-relaxed text-ink sm:text-lg">
              {stay.tagline}
            </p>

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 border-y border-plaster-stone py-4 text-sm text-ink-muted">
              <span className="inline-flex items-center gap-2">
                <Users className="h-4 w-4 text-terracotta" aria-hidden="true" />
                Up to {stay.maxGuests} guests
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-terracotta" aria-hidden="true" />
                {stay.settingLabel}
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-terracotta" aria-hidden="true" />
                In {RESORT.timings.checkIn} · Out {RESORT.timings.checkOut}
              </span>
            </div>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {stay.longDescription.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div className="rounded-card border border-plaster-stone/80 bg-white/75 p-5">
                <h2 className="font-serif text-2xl font-semibold text-forest-deep">
                  Architectural highlights
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                  {stay.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-card border border-plaster-stone/80 bg-white/75 p-5">
                <h2 className="font-serif text-2xl font-semibold text-forest-deep">
                  Included comforts
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-ink-muted">
                  {stay.amenities.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex items-start gap-3 rounded-2xl border border-forest/20 bg-forest-mist/70 p-4 text-sm text-forest-deep">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
              <p>
                <strong>Access &amp; terrain note:</strong> {stay.checkInNote} Review
                full{" "}
                <Link href="/policies" className="font-semibold underline underline-offset-2">
                  house &amp; cancellation policies
                </Link>
                .
              </p>
            </div>
          </div>
        </div>

        {/* Right: Sticky direct inquiry & WhatsApp booking */}
        <aside className="space-y-4 lg:sticky lg:top-24 lg:col-span-5">
          <div className="rounded-card border border-plaster-stone bg-forest-deep p-5 text-plaster">
            <p className="text-xs uppercase tracking-[0.16em] text-amber-lantern">
              Direct Booking
            </p>
            <p className="mt-1 font-serif text-3xl font-semibold">{stay.rateLabel}</p>
            <p className="mt-1.5 text-xs leading-relaxed text-plaster/80">
              {stay.rateNote}
            </p>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-terracotta mt-4 w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Instant WhatsApp Inquiry
            </a>
          </div>

          <InquiryForm
            initialStaySlug={stay.slug}
            initialGuests={stay.slug === "misty-stilt-cabin" ? 2 : 4}
            compact
          />
        </aside>
      </div>

      {otherStays.length > 0 && (
        <section className="mt-20 border-t border-plaster-stone pt-12">
          <h2 className="font-serif text-2xl font-semibold text-forest-deep sm:text-3xl">
            Also at {RESORT.name}
          </h2>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {otherStays.map((other) => (
              <Link
                key={other.slug}
                href={`/stays/${other.slug}`}
                className="rounded-card border border-plaster-stone bg-white/80 p-5 transition-colors hover:border-forest/40"
              >
                <p className="eyebrow">{other.eyebrow}</p>
                <h3 className="mt-1 font-serif text-2xl font-semibold text-forest-deep">
                  {other.name}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{other.tagline}</p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
