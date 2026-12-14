import Image from "next/image";
import Link from "next/link";
import { getCaseStudies } from "@/lib/storyblok";
import {
  cardsFromStudies,
  CaseStudyShowcase,
} from "@/components/case-studies/shared";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import TrustBar from "@/components/sections/trust-bar";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Case Studies | Websites, Google Ads and Local Search",
  description:
    "See how new websites, Google Ads and local SEO have helped small businesses win more enquiries across the UK in practice.",
  openGraph: {
    title: "Case Studies | Websites, Google Ads and Local Search",
    description:
      "See how new websites, Google Ads and local SEO have helped small businesses win more enquiries across the UK in practice.",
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
      <section className="relative overflow-hidden bg-[#1A1614] pb-[100px] text-[#FFF6F1] lg:pb-[162px]">
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={460}
          height={434}
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -right-[100px] hidden w-[460px] opacity-[0.04] lg:block"
        />
        <div className="relative container mx-auto flex flex-col gap-4 px-6 pt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end lg:gap-24 lg:pt-[72px] xl:px-12">
          <div className="flex flex-col gap-4 lg:gap-[26px]">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2.5 font-heading text-[13px] font-medium text-[#B8ADA6] lg:text-sm">
                <li>
                  <Link href="/" className="hover:text-[#FFF6F1]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#5E544E]">
                  /
                </li>
                <li>
                  <span aria-current="page" className="font-semibold text-[#FA7D54]">
                    Case Studies
                  </span>
                </li>
              </ol>
            </nav>
            <h1 className="font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-balance lg:text-[3.75rem] lg:leading-[1.08] lg:tracking-[-0.03em]">
              Case Studies
            </h1>
          </div>
          <p className="font-body text-base leading-[1.6] text-[#D9CFC9] lg:text-[19px]">
            Learn how we&apos;ve helped businesses like yours grow their online
            presence and attract more customers.
          </p>
        </div>
      </section>
      <TrustBar />
      <CaseStudyShowcase
        idPrefix="case-studies-page"
        cards={cards}
        shown={cards.length}
        emptyLabel="No case studies found."
        sectionClassName="z-0 pt-28 pb-16 lg:pt-[160px] lg:pb-28 xl:pt-[160px] xl:pb-28"
      />
    </>
  );
}
