import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Users } from "lucide-react";
import { getPhotoById, type Stay } from "@/data/resort";

interface StayCardProps {
  stay: Stay;
}

export function StayCard({ stay }: StayCardProps) {
  const heroPhoto = getPhotoById(stay.heroImageId);

  return (
    <article className="group flex flex-col overflow-hidden rounded-card border border-plaster-stone/85 bg-white/85 shadow-card transition-shadow hover:shadow-soft">
      {heroPhoto && (
        <Link
          href={`/stays/${stay.slug}`}
          className="relative block aspect-[4/3.6] w-full overflow-hidden bg-plaster-warm"
        >
          <Image
            src={heroPhoto.src}
            alt={heroPhoto.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            style={{ objectPosition: heroPhoto.objectPosition }}
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-forest-deep/85 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-plaster backdrop-blur-sm">
            {stay.rateLabel}
          </span>
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6">
        <p className="eyebrow">{stay.eyebrow}</p>
        <h3 className="mt-1.5 font-serif text-2xl font-semibold text-forest-deep sm:text-[28px]">
          <Link href={`/stays/${stay.slug}`} className="hover:text-terracotta transition-colors">
            {stay.name}
          </Link>
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
          {stay.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-y border-plaster-sand py-3 text-xs font-medium text-ink-muted">
          <span className="inline-flex items-center gap-1.5">
            <Users className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            Up to {stay.maxGuests} guests
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            {stay.settingLabel}
          </span>
        </div>

        <ul className="mt-4 space-y-1.5 text-sm text-ink-muted">
          {stay.highlights.slice(0, 3).map((item) => (
            <li key={item} className="flex items-start gap-2">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest/65"
                aria-hidden="true"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-2">
          <Link
            href={`/stays/${stay.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-forest transition-colors hover:text-terracotta"
          >
            Explore stay details
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
          <Link
            href={`/contact?stay=${stay.slug}#inquire`}
            className="btn-terracotta px-4 py-2 text-xs"
          >
            Inquire
          </Link>
        </div>
      </div>
    </article>
  );
}
