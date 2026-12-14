import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Quote, Star } from "lucide-react";
import type { HeroTestimonialComponent } from "@/lib/storyblok-types";
import { siteProof } from "@/lib/site";

interface TrustBarProps {
  testimonial?: HeroTestimonialComponent | null;
}

const defaultTestimonial = {
  testimonial:
    "I would definitely recommend others to use Bunker Digital and we will certainly be continuing to work with them in the future.",
  name: "Jordan",
  company: "Unearthed.land",
};

function Stars() {
  return (
    <span
      className="flex gap-px text-[#FFD401] lg:gap-0.5"
      aria-label="5 out of 5 stars"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className="size-[13px] fill-current lg:size-[17px]"
          aria-hidden="true"
        />
      ))}
    </span>
  );
}

function Rating({
  href,
  logo,
  logoWidth,
  logoHeight,
  alt,
  mobileLabel,
  desktopLabel,
  divided,
}: {
  href: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  alt: string;
  mobileLabel: string;
  desktopLabel: string;
  divided?: boolean;
}) {
  return (
    <div
      className={`flex flex-col gap-1.5 p-[18px] lg:gap-2.5 lg:px-10 lg:py-9 ${divided ? "border-l border-[#F0E2D9]" : ""}`}
    >
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="self-start"
      >
        <Image
          src={logo}
          alt={alt}
          width={logoWidth}
          height={logoHeight}
          className="h-5 w-auto lg:h-7"
        />
      </a>
      <Stars />
      <p className="font-body text-xs font-semibold text-[#1A1614] lg:font-heading lg:text-[15px]">
        <span className="lg:hidden">{mobileLabel}</span>
        <span className="hidden lg:inline">{desktopLabel}</span>
      </p>
    </div>
  );
}

export default function TrustBar({ testimonial }: TrustBarProps) {
  const quote = (
    testimonial?.testimonial || defaultTestimonial.testimonial
  ).replace(/^["“]|["”]$/g, "");
  const name = testimonial?.name || defaultTestimonial.name;
  const company = testimonial?.company || defaultTestimonial.company;

  return (
    <section className="reviews-overlap relative z-[60] flex flex-col">
      <div className="container mx-auto -mt-[60px] -mb-12 px-6 lg:-mt-[90px] lg:-mb-16 xl:px-12">
        <div className="rounded-[2px] bg-white shadow-md">
          <div className="overflow-hidden rounded-[2px] lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
          <div className="grid grid-cols-2 bg-[#FFF6F1]">
            <Rating
              href={siteProof.google.href}
              logo={siteProof.google.logo}
              logoWidth={siteProof.google.logoWidth}
              logoHeight={siteProof.google.logoHeight}
              alt={siteProof.google.alt}
              mobileLabel={`Rated ${siteProof.google.score}`}
              desktopLabel={`Rated ${siteProof.google.score} on Google`}
            />
            <Rating
              href={siteProof.bark.href}
              logo={siteProof.bark.logo}
              logoWidth={siteProof.bark.logoWidth}
              logoHeight={siteProof.bark.logoHeight}
              alt={siteProof.bark.alt}
              mobileLabel={`${siteProof.bark.mobileScore} verified hires`}
              desktopLabel={`${siteProof.bark.mobileScore} verified Bark hires`}
              divided
            />
          </div>

          <div className="flex flex-col gap-2.5 p-[22px] lg:grid lg:grid-cols-[36px_minmax(0,1fr)] lg:items-start lg:gap-[18px] lg:px-11 lg:py-9">
            <Quote
              className="size-6 text-[#FA7D54] lg:size-8"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-2.5 lg:gap-3.5">
              <blockquote className="font-heading text-[15px] leading-[1.45] font-medium text-[#1A1614] lg:text-[19px]">
                {quote}
              </blockquote>
              <div className="flex flex-col gap-2.5 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between lg:gap-4">
                <cite className="font-body text-[13px] text-[#6B615B] not-italic lg:text-sm">
                  <span className="font-bold text-[#1A1614]">{name}</span>
                  {" · "}
                  {company}
                </cite>
                <Link
                  href="/testimonials"
                  className="group inline-flex items-center gap-2 pt-1.5 font-heading text-sm font-semibold text-[#E2643A] lg:pt-0"
                >
                  Read more testimonials
                  <ArrowRight
                    className="size-4 transition-transform duration-150 ease-out group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
