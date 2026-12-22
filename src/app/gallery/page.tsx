import type { Metadata } from "next";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { InstagramIcon } from "@/components/ui/InstagramIcon";
import { RESORT } from "@/data/resort";
import { buildWhatsAppUrl } from "@/lib/booking";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Explore photography of the octagonal terracotta hill pavilion, lantern-lit veranda swing, and misty thatched stilt cabin at Lakshmi vanam.",
};

export default function GalleryPage() {
  const whatsappUrl = buildWhatsAppUrl();

  return (
    <div className="container-site py-14 sm:py-20">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="eyebrow">Visual Story</p>
          <h1 className="mt-2 font-serif text-4xl font-semibold text-forest-deep sm:text-5xl">
            Light, terracotta, and woodland mist
          </h1>
          <p className="mt-3 text-base leading-relaxed text-ink-muted">
            Select any frame to inspect full architecture, rooflines, and steel-stilt
            elevation. Use left/right arrow keys or Escape inside the viewer.
          </p>
        </div>
        <div className="flex flex-wrap gap-2.5">
          <Link href="/contact#inquire" className="btn-terracotta px-5 py-2.5 text-xs">
            Plan a Visit
          </Link>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline px-5 py-2.5 text-xs"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="mt-10">
        <GalleryGrid />
      </div>

      <div className="mt-12 flex flex-col items-center justify-center gap-2 text-center">
        <p className="text-sm text-ink-muted">
          See recent reels and seasonal mornings directly from the hills.
        </p>
        <a
          href={RESORT.contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-outline px-5 py-2.5 text-xs"
        >
          <InstagramIcon className="h-4 w-4" />
          Follow {RESORT.contact.instagramHandle}
        </a>
      </div>
    </div>
  );
}
