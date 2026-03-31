import type { Metadata } from "next";
import { Outfit, Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { COMPANY } from "@/lib/constants";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title:
    "HVAC & Sub-Zero/Wolf Service in Wheeling, WV | Earth & Sun, LLC — 5-Star Rated",
  description:
    "Factory authorized Sub-Zero & Wolf service centre in Wheeling, WV. HVAC installation, repair & maintenance. 5-star rated. Serving the Ohio Valley. Call (304) 312-9295.",
  keywords: [
    "HVAC contractor Wheeling WV",
    "furnace repair Wheeling WV",
    "AC repair Wheeling WV",
    "Sub-Zero repair Wheeling WV",
    "Wolf range repair WV",
    "factory authorized Sub-Zero service West Virginia",
    "HVAC installation Ohio County WV",
    "heating repair Wheeling WV",
    "refrigeration service Wheeling",
    "Earth and Sun LLC",
  ],
  openGraph: {
    title: "Earth & Sun, LLC — HVAC & Factory Authorized Sub-Zero/Wolf Service",
    description:
      "5-star rated HVAC installation, repair, and Sub-Zero/Wolf authorized service in Wheeling, WV. Serving the Ohio Valley for 16+ years.",
    locale: "en_US",
    type: "website",
  },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://earth-and-sun.vercel.app" },
};

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const businessData = {
    "@context": "https://schema.org",
    "@type": "HVACBusiness",
    name: COMPANY.name,
    description:
      "Factory Authorized Sub-Zero & Wolf Service Centre. HVAC installation, repair, maintenance, and refrigeration service in Wheeling, WV.",
    url: "https://earth-and-sun.vercel.app",
    telephone: COMPANY.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY.address.street,
      addressLocality: COMPANY.address.city,
      addressRegion: COMPANY.address.state,
      postalCode: COMPANY.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: COMPANY.geo.lat,
      longitude: COMPANY.geo.lng,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "17:00",
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: COMPANY.googleRating,
      reviewCount: COMPANY.googleReviewCount,
      bestRating: 5,
    },
    areaServed: [
      "Wheeling, WV",
      "Elm Grove, WV",
      "Triadelphia, WV",
      "Valley Grove, WV",
      "Warwood, WV",
      "Bellaire, OH",
      "St. Clairsville, OH",
      "Moundsville, WV",
      "Weirton, WV",
    ],
    sameAs: [COMPANY.social.yelp],
    priceRange: "$$",
  };

  const faqData = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: [
      {
        "@type": "Question",
        name: "Are you a factory authorized Sub-Zero and Wolf service center?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "Yes. Earth & Sun, LLC is a Factory Authorized Sub-Zero and Wolf Service Centre with factory-trained technicians and genuine parts.",
        },
      },
      {
        "@type": "Question",
        name: "What areas in the Ohio Valley do you serve?",
        acceptedAnswer: {
          "@type": "Answer",
          text: "We serve Wheeling, Elm Grove, Triadelphia, Valley Grove, Warwood, Bellaire (OH), St. Clairsville (OH), Moundsville, Glen Dale, McMechen, Weirton, and surrounding communities.",
        },
      },
    ],
  };

  return (
    <html lang="en" className={`${outfit.variable} ${sourceSans.variable}`}>
      <head>
        <JsonLd data={businessData} />
        <JsonLd data={faqData} />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
