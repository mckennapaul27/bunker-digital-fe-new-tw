import { getCaseStudies } from "@/lib/storyblok";
import {
  cardsFromStudies,
  CaseStudyShowcase,
} from "@/components/case-studies/shared";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies | Bunker Digital",
  description:
    "Learn how we've helped businesses like yours grow their online presence and attract more customers.",
  openGraph: {
    title: "Case Studies | Bunker Digital",
    description:
      "Learn how we've helped businesses like yours grow their online presence and attract more customers.",
    images: [
      {
        url: "https://a.storyblok.com/f/288302830974942/1200x630/f1eb2b2497/bunker-digital-office_og.png",
        width: 1200,
        height: 630,
        alt: "Bunker Digital",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: "https://www.bunkerdigital.co.uk/case-studies",
  },
};

export default async function CaseStudiesPage() {
  const caseStudies = await getCaseStudies();
  const cards = cardsFromStudies(caseStudies);

  return (
    <>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
      <CaseStudyShowcase
        idPrefix="case-studies-page"
        headingLevel="h1"
        overline="Case Studies"
        heading="Learn how we've helped businesses like yours grow their online presence and attract more customers."
        cards={cards}
        shown={cards.length}
        emptyLabel="No case studies found."
      />
    </>
  );
}
