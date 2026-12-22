"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { buildWhatsAppUrl } from "@/lib/booking";

const NAV_LINKS = [
  { href: "/stays", label: "Stays" },
  { href: "/gallery", label: "Gallery" },
  { href: "/policies", label: "Policies" },
  { href: "/contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const whatsappHref = buildWhatsAppUrl();

  return (
    <header className="sticky top-0 z-40 border-b border-plaster-stone/70 bg-plaster/95 backdrop-blur-md">
      <div className="container-site flex h-16 items-center justify-between gap-4 sm:h-[72px]">
        <Link
          href="/"
          className="rounded-md py-1 transition-opacity hover:opacity-85"
          aria-label="Lakshmi vanam Home"
        >
          <BrandMark tone="forest" compact />
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-7 md:flex">
          {NAV_LINKS.map((link) => {
            const active =
              pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  active
                    ? "text-terracotta underline decoration-terracotta/50 decoration-2 underline-offset-8"
                    : "text-ink-muted hover:text-forest"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full border border-forest/25 px-3.5 py-2 text-xs font-medium text-forest transition-colors hover:border-forest hover:bg-forest/5"
          >
            <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
            WhatsApp
          </a>
          <Link href="/contact#inquire" className="btn-terracotta px-5 py-2 text-xs">
            Book / Inquire
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-plaster-stone text-forest transition-colors hover:bg-plaster-warm md:hidden"
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-nav"
          className="border-t border-plaster-stone bg-plaster px-5 pb-6 pt-3 shadow-soft md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col divide-y divide-plaster-sand">
            {NAV_LINKS.map((link) => {
              const active =
                pathname === link.href || pathname.startsWith(`${link.href}/`);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`py-3.5 text-base font-medium transition-colors ${
                    active ? "text-terracotta" : "text-ink hover:text-forest"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <Link href="/contact#inquire" className="btn-terracotta w-full">
              Book / Inquire
            </Link>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline w-full"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
