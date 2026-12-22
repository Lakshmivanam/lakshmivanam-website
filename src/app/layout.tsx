import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { RESORT } from "@/data/resort";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(RESORT.siteUrl),
  title: {
    default: `${RESORT.name} — Hillside Pavilion & Misty Stilt Cabin Retreat`,
    template: `%s | ${RESORT.name}`,
  },
  description: RESORT.description,
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: RESORT.siteUrl,
    siteName: RESORT.name,
    title: `${RESORT.name} — Hillside Pavilion & Misty Stilt Cabin`,
    description: RESORT.description,
    images: [
      {
        url: "/images/hero-branding.jpg",
        width: 1200,
        height: 1472,
        alt: "Lakshmi vanam octagonal terracotta-roofed hill pavilion at sunset",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${RESORT.name} — Hillside Nature Retreat`,
    description: RESORT.description,
    images: ["/images/hero-branding.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const siteUrl = RESORT.siteUrl.replace(/\/$/, "");
  const resortJsonLd = {
    "@context": "https://schema.org",
    "@type": "Resort",
    name: RESORT.name,
    description: RESORT.description,
    url: siteUrl,
    image: `${siteUrl}/images/hero-branding.jpg`,
    telephone: RESORT.contact.phoneDisplay,
    email: RESORT.contact.email,
    checkinTime: "14:00",
    checkoutTime: "11:00",
    sameAs: [RESORT.contact.instagramUrl],
  };

  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="flex min-h-screen flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(resortJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-forest focus:px-5 focus:py-2.5 focus:text-sm focus:font-medium focus:text-plaster"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
