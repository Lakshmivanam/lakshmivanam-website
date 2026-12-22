import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Compass,
  Leaf,
  MessageCircle,
  ShieldCheck,
  Trees,
} from "lucide-react";
import { QuickBookingBar } from "@/components/booking/QuickBookingBar";
import { InquiryForm } from "@/components/booking/InquiryForm";
import { StayCard } from "@/components/stays/StayCard";
import {
  EXPERIENCES,
  PHOTOS,
  POLICY_GROUPS,
  RESORT,
  STAYS,
} from "@/data/resort";
import { buildWhatsAppUrl } from "@/lib/booking";

export default function HomePage() {
  const heroPhoto = PHOTOS["hero-branding"]!;
  const verandaPhoto = PHOTOS["veranda-swing"]!;
  const exteriorPhoto = PHOTOS["exterior-hill"]!;
  const mistOne = PHOTOS["stilt-cabin-mist-1"]!;
  const mistTwo = PHOTOS["stilt-cabin-mist-2"]!;
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <>
      {/* Editorial Split Hero — preserves 100% of the embedded wordmark, roof & steps */}
      <section className="relative overflow-hidden bg-gradient-to-b from-plaster via-plaster to-plaster-warm pb-16 pt-8 sm:pb-24 sm:pt-12">
        <div className="container-site grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="eyebrow inline-flex items-center gap-2">
              <Leaf className="h-3.5 w-3.5" aria-hidden="true" />
              {RESORT.location.region}
            </p>
            <h1 className="mt-4 font-serif text-4xl font-semibold leading-[1.06] text-forest-deep sm:text-5xl lg:text-6xl">
              Terracotta warmth, hill breeze, and misty forest mornings.
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {RESORT.description} Book directly with the hosts for calm stays,
              honest guidance, and zero platform fees.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/stays" className="btn-terracotta">
                Explore Stays
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Booking
              </a>
            </div>

            <div className="mt-8 grid max-w-lg grid-cols-3 gap-4 border-t border-plaster-stone pt-6">
              <div>
                <p className="font-serif text-2xl font-semibold text-forest">2</p>
                <p className="text-xs text-ink-muted">Distinct sanctuaries</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-forest">
                  {RESORT.timings.checkIn}
                </p>
                <p className="text-xs text-ink-muted">Calm check-in</p>
              </div>
              <div>
                <p className="font-serif text-2xl font-semibold text-forest">Direct</p>
                <p className="text-xs text-ink-muted">Host confirmation</p>
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="mx-auto max-w-md overflow-hidden rounded-[1.75rem] border border-plaster-stone/80 bg-forest-deep/5 shadow-soft lg:max-w-lg">
              <div className="relative aspect-[4/4.9] w-full">
                <Image
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 480px"
                  style={{ objectPosition: "50% 45%" }}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fast date / guest / WhatsApp bar */}
      <QuickBookingBar />

      {/* Sanctuary Story */}
      <section className="container-site py-20 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-card border border-plaster-stone bg-plaster-warm shadow-card">
              <div className="relative aspect-[16/11] w-full">
                <Image
                  src={exteriorPhoto.src}
                  alt={exteriorPhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  style={{ objectPosition: exteriorPhoto.objectPosition }}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
          <div className="lg:col-span-5">
            <p className="eyebrow">The Sanctuary</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold leading-tight text-forest-deep sm:text-4xl">
              Architecture shaped around stone, shade, and sky.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              Lakshmi vanam pairs lime-plaster walls and clay-tile roofing on the
              sunlit ridge with a thatched steel-stilt cabin tucked into the
              wooded slope below. Every line leaves room for cross-breeze, birdsong,
              and shifting mountain cloud.
            </p>
            <div className="mt-6 space-y-3 text-sm text-ink-muted">
              <p className="flex items-start gap-2.5">
                <Trees className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <span>Surrounded by mature canopy with low-impact stone pathways.</span>
              </p>
              <p className="flex items-start gap-2.5">
                <Compass className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <span>Built for slow mornings, unhurried conversations, and sunset walks.</span>
              </p>
              <p className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
                <span>Transparent house policies and direct host support before arrival.</span>
              </p>
            </div>
            <Link
              href="/gallery"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-terracotta transition-colors hover:text-terracotta-deep"
            >
              Browse the full gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Stays */}
      <section className="border-y border-plaster-stone/70 bg-plaster-warm/70 py-20 sm:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Where You Stay</p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-deep sm:text-4xl">
                Two distinct ways to inhabit the hills
              </h2>
            </div>
            <Link
              href="/stays"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-terracotta"
            >
              Compare stays
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {STAYS.map((stay) => (
              <StayCard key={stay.slug} stay={stay} />
            ))}
          </div>
        </div>
      </section>

      {/* Veranda Swing & Slow Living */}
      <section className="container-site py-20 sm:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p className="eyebrow">Slow Living</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-deep sm:text-4xl">
              Evenings gathered under the lantern veranda
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              The curved terracotta roof keeps the walkway cool in midday sun and
              dry during passing hill showers. As twilight settles, warm pendant
              lanterns glow against lime plaster and teak doors.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {EXPERIENCES.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-plaster-stone/80 bg-white/70 p-4"
                >
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-terracotta">
                    <Clock className="h-3 w-3" aria-hidden="true" />
                    {item.timing}
                  </p>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-forest-deep">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <div className="mx-auto max-w-md overflow-hidden rounded-card border border-plaster-stone bg-plaster-warm shadow-soft">
              <div className="relative aspect-[3/4] w-full">
                <Image
                  src={verandaPhoto.src}
                  alt={verandaPhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 92vw, 450px"
                  style={{ objectPosition: verandaPhoto.objectPosition }}
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Misty Stilt Cabin Spotlight */}
      <section className="bg-forest-deep py-20 text-plaster sm:py-24">
        <div className="container-site">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-lantern">
                Forest Immersion
              </p>
              <h2 className="mt-2 font-serif text-3xl font-semibold text-plaster sm:text-4xl">
                Suspended among young canopy and drifting mist
              </h2>
            </div>
            <Link
              href="/stays/misty-stilt-cabin"
              className="btn-outline-light self-start sm:self-auto"
            >
              View Stilt Cabin
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[mistOne, mistTwo].map((photo) => (
              <figure
                key={photo.id}
                className="overflow-hidden rounded-card border border-plaster/15 bg-forest/40"
              >
                <div className="relative aspect-[9/10] w-full">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    style={{ objectPosition: photo.objectPosition }}
                    className="object-cover"
                  />
                </div>
                <figcaption className="px-5 py-4 text-sm text-plaster/80">
                  <strong className="font-serif text-lg font-medium text-plaster">
                    {photo.title}
                  </strong>
                  <span className="mt-0.5 block text-xs text-plaster/70">
                    {photo.caption}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Policies Preview */}
      <section className="container-site py-20 sm:py-24">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-xl">
            <p className="eyebrow">Transparent Policies</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-deep sm:text-4xl">
              Clear expectations before you pack
            </h2>
          </div>
          <Link
            href="/policies"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest hover:text-terracotta"
          >
            Read all policies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {POLICY_GROUPS.map((group) => (
            <div
              key={group.id}
              className="rounded-card border border-plaster-stone/85 bg-white/80 p-5"
            >
              <h3 className="font-serif text-xl font-semibold text-forest-deep">
                {group.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                {group.summary}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-ink">
                {group.items[0]}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Direct Booking & Inquiry Section */}
      <section
        id="inquire"
        className="border-t border-plaster-stone/80 bg-plaster-warm py-20 sm:py-24"
      >
        <div className="container-site grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="eyebrow">Plan Your Stay</p>
            <h2 className="mt-2 font-serif text-3xl font-semibold text-forest-deep sm:text-4xl">
              Reach out directly to reserve your dates
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              Share your preferred dates, group size, and whether you are drawn to
              the Octagonal Hill Pavilion or the Misty Stilt Cabin. We reply
              personally with availability, direct tariffs, and arrival notes.
            </p>
            <div className="mt-6 space-y-3 rounded-2xl border border-plaster-stone bg-plaster p-5 text-sm text-ink-muted">
              <p>
                <strong className="text-forest-deep">Check-in / Out:</strong>{" "}
                {RESORT.timings.checkIn} / {RESORT.timings.checkOut}
              </p>
              <p>
                <strong className="text-forest-deep">WhatsApp / Phone:</strong>{" "}
                {RESORT.contact.phoneDisplay}
              </p>
              <p>
                <strong className="text-forest-deep">Email:</strong>{" "}
                {RESORT.contact.email}
              </p>
              <p className="text-xs text-ink-subtle">
                {RESORT.location.addressPlaceholder}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <InquiryForm compact />
          </div>
        </div>
      </section>
    </>
  );
}
