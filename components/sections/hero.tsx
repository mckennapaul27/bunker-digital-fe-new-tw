import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star } from "lucide-react";
import { getProjectsPage } from "@/lib/storyblok";
import type {
  HomeHeroComponent,
  ProjectCardComponent,
} from "@/lib/storyblok-types";
import { siteProof } from "@/lib/site";
import { Button } from "@/components/ui/button";
import { isValidHref, warnInvalidHref } from "@/lib/utils";

const HERO_PROJECTS = [
  "Blue Gap Air",
  "Health & Healing Festivals",
  "Dalton Cyber",
  "PT Hub Stockport",
  "Eluxe Detail",
  "Funatic",
  "Edinburgh Festival Voluntary Guides Association",
  "Watlington Dental Centre",
  "Unearthed.land",
  "Setu Kamal barrister",
] as const;

type HeroMockup = {
  src: string;
  name: string;
};

function storyblokImageSrc(filename?: string) {
  if (!filename) return "";
  if (filename.startsWith("//")) return `https:${filename}`;
  return filename;
}

function MockupTile({ src, className }: { src: string; className: string }) {
  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-[2px] bg-[#2A2420] ${className}`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes="(min-width: 1280px) 292px, 300px"
        className="object-cover object-top"
      />
    </div>
  );
}

function MockupTrack({
  mockups,
  className,
  tileClassName,
}: {
  mockups: HeroMockup[];
  className: string;
  tileClassName: string;
}) {
  const tiles = [...mockups, ...mockups];

  return (
    <div className={className}>
      {tiles.map((mockup, index) => (
        <MockupTile
          key={`${mockup.name}-${index}`}
          src={mockup.src}
          className={tileClassName}
        />
      ))}
    </div>
  );
}

function HeroMockups({ mockups }: { mockups: HeroMockup[] }) {
  if (mockups.length === 0) return null;

  const columnA = mockups.filter((_, index) => index % 2 === 0);
  const columnB = mockups.filter((_, index) => index % 2 === 1);

  return (
    <div className="lg:h-full">
      <div className="pointer-events-none relative overflow-hidden pb-4 md:hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#1A1614] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#1A1614] to-transparent"
        />
        <MockupTrack
          mockups={mockups}
          className="hero-marquee-left flex w-max gap-2.5"
          tileClassName="aspect-[840/537] w-[280px]"
        />
      </div>

      <div className="group relative hidden overflow-hidden pb-4 md:block lg:hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-[60px] bg-gradient-to-r from-[#1A1614] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-[60px] bg-gradient-to-l from-[#1A1614] to-transparent"
        />
        <div className="flex flex-col gap-3.5">
          <MockupTrack
            mockups={columnA}
            className="hero-marquee-left -ml-10 flex w-max gap-3.5"
            tileClassName="aspect-[840/537] w-[300px]"
          />
          <MockupTrack
            mockups={columnB}
            className="hero-marquee-right -ml-[190px] flex w-max gap-3.5"
            tileClassName="aspect-[840/537] w-[300px]"
          />
        </div>
      </div>

      <div className="group absolute inset-0 hidden overflow-hidden lg:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-[120px] bg-gradient-to-b from-[#1A1614] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[160px] bg-gradient-to-t from-[#1A1614] to-transparent"
        />
        <div className="grid h-full grid-cols-2 items-start gap-4">
          <MockupTrack
            mockups={columnA}
            className="hero-marquee-up -mt-[140px] flex flex-col gap-4"
            tileClassName="aspect-[840/537] w-full"
          />
          <MockupTrack
            mockups={columnB}
            className="hero-marquee-down -mt-5 flex flex-col gap-4"
            tileClassName="aspect-[840/537] w-full"
          />
        </div>
      </div>
    </div>
  );
}

function Stars() {
  return (
    <span className="flex gap-0.5 text-[#FFD401]" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className="size-[11px] fill-current md:size-3 lg:size-[13px]"
        />
      ))}
    </span>
  );
}

function ProofLink({
  href,
  logo,
  logoWidth,
  logoHeight,
  alt,
  label,
}: {
  href: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  alt: string;
  label: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-3.5"
    >
      <Image
        src={logo}
        alt={alt}
        width={logoWidth}
        height={logoHeight}
        className="h-auto w-[45px] lg:w-auto lg:h-6"
      />
      <span className="flex flex-col gap-1">
        <Stars />
        <span className="font-body text-xs text-[#E6DCD6] md:text-[13px] lg:text-sm">
          {label}
        </span>
      </span>
    </a>
  );
}

async function heroMockups(): Promise<HeroMockup[]> {
  const projectsPage = await getProjectsPage();
  const cards = (projectsPage?.content?.body || []).filter(
    (item): item is ProjectCardComponent => item.component === "project_card",
  );

  return HERO_PROJECTS.flatMap((name) => {
    const card = cards.find((item) => item.name === name);
    const src = storyblokImageSrc(card?.mockup?.filename);
    return src ? [{ src, name }] : [];
  });
}

export default async function Hero({ data }: { data: HomeHeroComponent }) {
  const heading = data.heading || "";
  const coloredPeriod = heading.endsWith(".");
  const headingText = coloredPeriod ? heading.slice(0, -1) : heading;
  const mockups = await heroMockups();

  warnInvalidHref({
    href: data.cta_link,
    context: "components/sections/hero.tsx data.cta_link",
    extra: { uid: data._uid, cta_text: data.cta_text },
  });

  const hasCta = Boolean(data.cta_text) && isValidHref(data.cta_link);

  return (
    <section
      aria-label="Introduction"
      className="overflow-hidden bg-[#1A1614] pb-[152px] text-[#FFF6F1] lg:pb-[288px]"
    >
      <div className="lg:grid lg:min-h-[780px] lg:grid-cols-[minmax(0,1fr)_minmax(300px,42vw)] lg:grid-rows-[minmax(0,1fr)] lg:gap-[72px] xl:grid-cols-[minmax(0,1fr)_600px]">
        <div className="flex flex-col justify-center gap-[18px] px-6 py-10 md:gap-[22px] md:px-12 md:pt-16 md:pb-12 lg:gap-7 lg:py-16 lg:pr-0 lg:pl-[max(1.5rem,calc((100vw-64rem)/2+1.5rem))] xl:pl-[max(3rem,calc((100vw-80rem)/2+3rem))] 2xl:pl-[max(3rem,calc((100vw-96rem)/2+3rem))]">
          {data.eyebrow ? (
            <p className="flex items-center gap-2.5 font-heading text-xs font-semibold tracking-[0.14em] text-[#FA7D54] uppercase md:text-[13px] lg:text-sm">
              <span
                aria-hidden="true"
                className="h-0.5 w-5 bg-[#FA7D54] lg:w-6"
              />
              {data.eyebrow}
            </p>
          ) : null}

          {heading ? (
            <h1 className="max-w-[680px] font-heading text-[2.125rem] leading-[1.1] font-bold tracking-[-0.025em] text-balance md:text-[3.125rem] md:leading-[1.08] lg:max-w-none lg:text-[3.75rem] lg:tracking-[-0.03em]">
              {headingText}
              {coloredPeriod ? <span className="text-[#FA7D54]">.</span> : null}
            </h1>
          ) : null}

          {data.body ? (
            <p className="max-w-[620px] font-body text-base leading-[1.6] text-[#D9CFC9] md:text-lg lg:max-w-none lg:text-[19px]">
              {data.body}
            </p>
          ) : null}

          <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-x-6 md:gap-y-4 lg:gap-x-5">
            {hasCta ? (
              <Button size="lg" className="w-full md:w-auto" asChild>
                <Link href={data.cta_link as string}>
                  {data.cta_text}
                  <ArrowRight aria-hidden="true" />
                </Link>
              </Button>
            ) : null}
            <Link
              href="/work"
              className="hidden border-b-2 border-[#FA7D54] pb-0.5 font-heading text-[15px] font-semibold text-[#FFF6F1] transition-colors hover:border-[#FFA07F] hover:text-[#FA7D54] lg:inline"
            >
              See recent work
            </Link>
            <div className="flex flex-col sm:flex-row justify-start gap-5 md:justify-start sm:gap-6 lg:basis-full lg:gap-7 mt-6">
              <ProofLink
                href={siteProof.google.href}
                logo={siteProof.google.logo}
                logoWidth={siteProof.google.logoWidth}
                logoHeight={siteProof.google.logoHeight}
                alt={siteProof.google.alt}
                label={`Rated ${siteProof.google.score} on Google`}
              />
              <span
                aria-hidden="true"
                className="hidden h-9 w-px bg-[#FFF6F1]/15 lg:block"
              />
              <ProofLink
                href={siteProof.bark.href}
                logo={siteProof.bark.logo}
                logoWidth={siteProof.bark.logoWidth}
                logoHeight={siteProof.bark.logoHeight}
                alt={siteProof.bark.alt}
                label={`${siteProof.bark.mobileScore} verified Bark hires`}
              />
            </div>
          </div>
        </div>

        <div aria-hidden="true" className="relative lg:h-full lg:min-h-[780px]">
          <HeroMockups mockups={mockups} />
        </div>
      </div>
    </section>
  );
}
