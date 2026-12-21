import type { Metadata } from "next";
import { Open_Sans, Poppins } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import dynamic from "next/dynamic";
import { draftMode } from "next/headers";
import WhatsAppBtnWrapper from "@/components/layout/whatsapp-btn-wrapper";
import Analytics from "@/components/google/analytics";
import { siteProof } from "@/lib/site";
import { buildWebSiteJsonLd, escapeJsonLd } from "@/lib/seo/json-ld";
// import NavbarDesktop from "@/components/layout/navbar-desktop";
import SiteFooter from "@/components/layout/site-footer";

/** Bridge script loads only while Next.js draft mode is on. */
const StoryblokPreviewWrapper = dynamic(() =>
  import("@/components/storyblok/storyblok-preview-wrapper").then(
    (mod) => mod.StoryblokPreviewWrapper,
  ),
);

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.bunkerdigital.co.uk"),
  title: "BunkerDigital - Web Design & Digital Marketing Agency",
  description:
    "BunkerDigital is a web design and digital marketing agency that helps businesses grow their online presence.",
  // "./" resolves against the current path, so every page self-canonicals
  // on the www host unless that page sets its own canonical.
  alternates: {
    canonical: "./",
  },
};

const jsonLd = {
  logo: {
    "@type": "ImageObject",
    url: "https://a.storyblok.com/f/288302830974942/1800x1800/5a6177ec98/bunkerdigital-logo-square.png",
  },
  "@context": "https://schema.org",
  "@type": ["LocalBusiness", "ProfessionalService"],
  "@id": "https://www.bunkerdigital.co.uk/#bunker-digital",
  name: "BunkerDigital",
  alternateName: "Bunker Digital",
  legalName: "BUNKER DIGITAL LIMITED",
  url: "https://www.bunkerdigital.co.uk/",
  email: "info@bunkerdigital.co.uk",
  telephone: "+441613838568",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Bank Chambers",
    addressLocality: "Stockport",
    addressRegion: "Stockport",
    postalCode: "SK1 1AR",
    addressCountry: "GB",
  },
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+441613838568",
      contactType: "customer service",
      areaServed: "GB",
      availableLanguage: ["en-GB"],
    },
    {
      "@type": "ContactPoint",
      telephone: "+447935157365",
      contactType: "customer service",
      areaServed: "GB",
      availableLanguage: ["en-GB"],
    },
  ],
  sameAs: [
    "https://www.facebook.com/BunkerDigitalUk/",
    "https://www.instagram.com/bunkerdigitaluk/",
    "https://www.linkedin.com/company/bunker-digital-uk/",
    "https://www.google.com/search?kgmid=/g/11l6ymcs8q&q=BunkerDigital",
    "https://www.bark.com/en/gb/b/bunkerdigital/Xo0AX/",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: Number(siteProof.google.score),
    reviewCount: siteProof.google.reviewCount,
    bestRating: 5,
    worstRating: 1,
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
      opens: "00:00",
      closes: "23:59",
    },
  ],
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const draft = await draftMode();

  return (
    <html lang="en">
      <head>
        {/* Add JSON-LD to your page */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: escapeJsonLd(jsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: escapeJsonLd(buildWebSiteJsonLd()),
          }}
        />
      </head>
      <body className={`${poppins.variable} ${openSans.variable} antialiased`}>
        {draft.isEnabled ? <StoryblokPreviewWrapper /> : null}
        <Suspense>
          <Analytics />
        </Suspense>
        <WhatsAppBtnWrapper />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
