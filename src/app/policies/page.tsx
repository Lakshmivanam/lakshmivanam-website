import type { Metadata } from "next";
import Link from "next/link";
import { Check, MessageCircle, ShieldCheck } from "lucide-react";
import { POLICY_GROUPS, RESORT } from "@/data/resort";
import { buildWhatsAppUrl } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Transparent Policies & Guest Guide",
  description:
    "Check-in timings, direct booking and cancellation rules, quiet hours, and hill-stay guidance for Lakshmi vanam.",
};

export default function PoliciesPage() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="container-site py-14 sm:py-20">
      <div className="max-w-2xl">
        <p className="eyebrow inline-flex items-center gap-2">
          <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          Guest Transparency
        </p>
        <h1 className="mt-2 font-serif text-4xl font-semibold text-forest-deep sm:text-5xl">
          House policies &amp; booking guide
        </h1>
        <p className="mt-4 text-base leading-relaxed text-ink-muted">
          We prefer honest expectations over fine print. Every booking request is
          confirmed personally in writing before any advance is requested.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {POLICY_GROUPS.map((group) => (
          <section
            key={group.id}
            id={group.id}
            className="rounded-card border border-plaster-stone bg-white/85 p-6 shadow-card sm:p-7"
          >
            <h2 className="font-serif text-2xl font-semibold text-forest-deep">
              {group.title}
            </h2>
            <p className="mt-1.5 text-sm text-ink-muted">{group.summary}</p>
            <ul className="mt-5 space-y-3 text-sm leading-relaxed text-ink">
              {group.items.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-terracotta" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className="mt-12 rounded-card border border-plaster-stone bg-plaster-warm p-6 sm:flex sm:items-center sm:justify-between sm:gap-6 sm:p-8">
        <div>
          <h2 className="font-serif text-2xl font-semibold text-forest-deep">
            Have a specific request or question?
          </h2>
          <p className="mt-1 text-sm text-ink-muted">
            {RESORT.contact.responseWindow}. Reach out before booking for elderly access,
            extra bedding, or custom meal timings.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-3 sm:mt-0 sm:shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <MessageCircle className="h-4 w-4 text-amber-lantern" aria-hidden="true" />
            Ask on WhatsApp
          </a>
          <Link href="/contact#inquire" className="btn-terracotta">
            Send Inquiry
          </Link>
        </div>
      </div>
    </div>
  );
}
