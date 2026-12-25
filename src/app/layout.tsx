import type { Metadata, Viewport } from "next";
import {
  Martian_Mono,
  Sofia_Sans,
  Sofia_Sans_Extra_Condensed,
} from "next/font/google";
import "./globals.css";

import { SITE, HOURS_TABLE } from "@/lib/site";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Navbar from "@/components/chrome/Navbar";
import Footer from "@/components/chrome/Footer";
import MobileActionBar from "@/components/chrome/MobileActionBar";
import HappyHourBanner from "@/components/ui/HappyHourBanner";
import ToastProvider from "@/components/ui/ToastProvider";
import LangProvider, { T } from "@/components/providers/LangProvider";
import CartProvider from "@/lib/cart";
import CartDrawer from "@/components/cart/CartDrawer";
import CookieConsent from "@/components/chrome/CookieConsent";

// Painted-sign capitals for titles, a plain sans for reading, a till-printer
// mono for tickets. Armenian letters come from Noto (globals.css): next/font adds an
// Arial stand-in to each family, and Arial has Armenian letters of its own.
const cond = Sofia_Sans_Extra_Condensed({
  subsets: ["latin", "cyrillic"],
  weight: ["900"],
  variable: "--font-cond",
  display: "swap",
});
const body = Sofia_Sans({
  subsets: ["latin", "cyrillic"],
  variable: "--font-body",
  display: "swap",
});
const mono = Martian_Mono({
  subsets: ["latin", "cyrillic"],
  axes: ["wdth"],
  variable: "--font-mono-pass",
  display: "swap",
  preload: false,
});

const TITLE = "BurgerHouse · Smash burgers in Yerevan (concept)";
const OG = { url: "/og.jpg", width: 1200, height: 630, alt: "A double cheeseburger under a copper heat lamp" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: TITLE,
    template: "%s · BurgerHouse",
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: [
    "burger",
    "Yerevan",
    "Armenia",
    "smash burger",
    "restaurant",
    "Saryan Street",
    "Angus beef",
  ],
  alternates: { canonical: "/" },
  // A made-up restaurant should not turn up in search beside real ones. Remove for a real client.
  robots: { index: false, follow: true },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE.url,
    siteName: SITE.name,
    title: TITLE,
    description: SITE.description,
    images: [OG],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: SITE.description,
    images: [OG.url],
  },
  icons: { icon: "/favicon.ico", apple: "/icon.svg" },
};

export const viewport: Viewport = {
  themeColor: SITE.themeColor,
  colorScheme: "light",
};

function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: SITE.name,
    description: SITE.description,
    url: SITE.url,
    image: `${SITE.url}/og.jpg`,
    servesCuisine: ["Burgers", "American"],
    priceRange: "֏֏",
    telephone: SITE.contact.phoneDisplay,
    address: {
      "@type": "PostalAddress",
      streetAddress: SITE.contact.street,
      addressLocality: SITE.contact.city,
      postalCode: SITE.contact.postal,
      addressCountry: "AM",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: SITE.contact.geo.lat,
      longitude: SITE.contact.geo.lng,
    },
    openingHoursSpecification: HOURS_TABLE.map((h) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.hours.split(" – ")[0],
      closes: h.hours.split(" – ")[1],
    })),
    hasMenu: `${SITE.url}/menu`,
    acceptsReservations: "True",
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${cond.variable} ${body.variable} ${mono.variable}`}>
      <head>
        {/* No-JS safety net: scroll-reveal elements start hidden and are shown by the
            IntersectionObserver. If scripts never run, reveal them so nothing is stranded. */}
        <noscript>
          {/* eslint-disable-next-line react/no-danger */}
          <style dangerouslySetInnerHTML={{ __html: ".reveal,.fade-up{opacity:1!important;transform:none!important}.film{height:auto!important}.film-stage{position:static!important;height:auto!important}.film-shot{position:relative!important;min-height:70vh;opacity:1!important}" }} />
        </noscript>
      </head>
      <body className="bg-paper font-sans text-coal antialiased">
        <LangProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-(--z-skiplink) focus:rounded focus:bg-cheese focus:px-5 focus:py-3 focus:font-bold focus:text-coal"
          >
            <T k="nav.skip" />
          </a>
          <ToastProvider>
            <CartProvider>
              <SmoothScroll>
                <Navbar />
                <main id="main" className="pt-(--rail-h)">{children}</main>
                <HappyHourBanner />
                <Footer />
              </SmoothScroll>

              <MobileActionBar />
              <CartDrawer />
              <CookieConsent />
            </CartProvider>
          </ToastProvider>
        </LangProvider>
        <JsonLd />
      </body>
    </html>
  );
}
