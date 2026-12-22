import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { StayCard } from "@/components/stays/StayCard";
import { RESORT, STAYS } from "@/data/resort";
import { buildWhatsAppUrl } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Stays — Pavilion & Misty Stilt Cabin",
  description:
    "Compare the Octagonal Hill Pavilion and the Misty Stilt Cabin at Lakshmi vanam. Direct inquiries and WhatsApp booking.",
};

export default function StaysPage() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="container-site py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="eyebrow">Accommodations</p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-forest-deep sm:text-5xl">
          Choose your hillside sanctuary
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          Whether you are gathering with family beneath the tiered terracotta roof
          or slipping away for quiet misty mornings in the elevated stilt cabin,
          both stays are reserved directly with our hosts.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
        {STAYS.map((stay) => (
          <StayCard key={stay.slug} stay={stay} />
        ))}
      </div>

      {/* Comparison table */}
      <section className="mt-16 overflow-hidden rounded-card border border-plaster-stone bg-white/85 shadow-card">
        <div className="border-b border-plaster-sand px-6 py-4">
          <h2 className="font-serif text-2xl font-semibold text-forest-deep">
            At a glance
          </h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-plaster-sand bg-plaster-warm/60 text-xs uppercase tracking-[0.12em] text-ink-muted">
                <th className="px-6 py-3.5 font-semibold">Feature</th>
                {STAYS.map((stay) => (
                  <th key={stay.slug} className="px-6 py-3.5 font-semibold text-forest-deep">
                    {stay.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-plaster-sand/70 text-ink-muted">
              <tr>
                <td className="px-6 py-3.5 font-medium text-ink">Guest capacity</td>
                {STAYS.map((stay) => (
                  <td key={stay.slug} className="px-6 py-3.5">
                    Up to {stay.maxGuests} guests
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-ink">Space</td>
                {STAYS.map((stay) => (
                  <td key={stay.slug} className="px-6 py-3.5">
                    {stay.bedroomsLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-ink">Setting</td>
                {STAYS.map((stay) => (
                  <td key={stay.slug} className="px-6 py-3.5">
                    {stay.settingLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-ink">Ideal for</td>
                {STAYS.map((stay) => (
                  <td key={stay.slug} className="px-6 py-3.5">
                    {stay.idealFor.join(", ")}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="px-6 py-3.5 font-medium text-ink">Timings</td>
                {STAYS.map((stay) => (
                  <td key={stay.slug} className="px-6 py-3.5">
                    In {RESORT.timings.checkIn} · Out {RESORT.timings.checkOut}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-card bg-forest-deep p-7 text-plaster sm:flex-row sm:items-center sm:p-9">
        <div>
          <h2 className="font-serif text-2xl font-semibold sm:text-3xl">
            Not sure which stay fits your group?
          </h2>
          <p className="mt-1 text-sm text-plaster/80">
            Message us on WhatsApp and we will help plan rooms, extra bedding, and meals.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-terracotta"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            WhatsApp Us
          </a>
          <Link href="/policies" className="btn-outline-light">
            Read Policies
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
