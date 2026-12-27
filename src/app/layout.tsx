import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/config/brand";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#080808",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(BRAND.siteUrl),
  title: {
    default: "Auric Cafe Jaipur | A Premium Cafe Experience in Malviya Nagar",
    template: "%s | Auric Cafe Jaipur",
  },
  description:
    "Discover Auric Cafe in Malviya Nagar, Jaipur. Explore the ambience, Italian & continental flavours, handcrafted coffee, and memorable evenings near World Trade Park. Order online on Swiggy.",
  keywords: [
    "Auric Cafe Jaipur",
    "Auric Cafe Malviya Nagar",
    "luxury cafe Jaipur",
    "rooftop cafe Malviya Nagar",
    "cafe near WTP Jaipur",
    "best coffee Girdhar Marg Jaipur",
    "Auric Cafe Swiggy",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: BRAND.siteUrl,
    siteName: BRAND.name,
    title: "Auric Cafe Jaipur — Where Moments Turn Golden",
    description: BRAND.description,
    images: [
      {
        url: "/images/hero-bg.jpg",
        width: 1920,
        height: 1080,
        alt: "Auric Cafe Jaipur — Dark Luxury Hospitality Experience",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Auric Cafe Jaipur — Where Moments Turn Golden",
    description: BRAND.description,
    images: ["/images/hero-bg.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: BRAND.name,
    description: BRAND.description,
    url: BRAND.siteUrl,
    image: `${BRAND.siteUrl}/images/hero-bg.jpg`,
    telephone: BRAND.contact.phoneDisplay,
    servesCuisine: BRAND.cuisines,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${BRAND.location.addressLine1}, ${BRAND.location.addressLine2}`,
      addressLocality: "Jaipur",
      addressRegion: "Rajasthan",
      postalCode: "302017",
      addressCountry: "IN",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: BRAND.location.coordinates.lat,
      longitude: BRAND.location.coordinates.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: BRAND.hours.opens,
        closes: BRAND.hours.closes,
      },
    ],
    sameAs: [BRAND.links.swiggy, BRAND.links.district],
  };

  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${manrope.variable} bg-obsidian text-ivory`}
    >
      <body className="min-h-screen bg-obsidian text-ivory antialiased overflow-x-clip">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div className="grain-overlay" aria-hidden="true" />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
