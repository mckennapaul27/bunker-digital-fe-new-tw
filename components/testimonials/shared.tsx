import type { ReactNode, Ref } from "react";
import Image from "next/image";
import Link from "next/link";
import { Star } from "lucide-react";
import type { TestimonialComponent } from "@/lib/storyblok-types";
import { siteProof } from "@/lib/site";
import { cn } from "@/lib/utils";

export const LONG_QUOTE = 220;

const proofs = [
  {
    ...siteProof.google,
    mobileScore: siteProof.google.score,
  },
  siteProof.bark,
];

export function quoteIsLong(quote: string) {
  return quote.trim().length > LONG_QUOTE;
}

export function readMoreClassName() {
  return "cursor-pointer self-start border-b-2 border-[#FA7D54] pb-0.5 pt-2.5 font-heading text-sm font-semibold text-[#1A1614] lg:pt-0";
}

function Stars({
  className,
  iconClass,
}: {
  className?: string;
  iconClass: string;
}) {
  return (
    <span className={cn("inline-flex gap-px text-[#FFD401]", className)}>
      <span className="sr-only">5 out of 5 stars</span>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          aria-hidden="true"
          className={iconClass}
          fill="currentColor"
          strokeWidth={0}
        />
      ))}
    </span>
  );
}

export function ProofBadges() {
  return (
    <div className="grid grid-cols-2 gap-2 lg:flex lg:gap-3">
      {proofs.map((proof) => (
        <a
          key={proof.alt}
          href={proof.href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col gap-1.5 rounded-[2px] border border-[#EADBD1] p-3 transition-colors duration-200 hover:border-[#FA7D54] lg:flex-row lg:items-center lg:gap-3.5 lg:px-[18px] lg:py-3"
        >
          <Image
            src={proof.logo}
            alt={proof.alt}
            width={proof.logoWidth}
            height={proof.logoHeight}
            className="h-[18px] w-auto self-start lg:h-[22px] lg:self-center"
          />
          <span
            aria-hidden="true"
            className="hidden h-7 w-px bg-[#EADBD1] lg:block"
          />
          <span className="text-[13px] leading-snug text-[#4A4440] lg:text-[#6B615B]">
            <span className="lg:hidden">
              <span className="font-heading font-bold text-[#1A1614]">
                {proof.mobileScore}
              </span>{" "}
              {proof.mobileRest}
            </span>
            <span className="hidden lg:flex lg:flex-col lg:gap-0.5">
              <span className="flex items-center gap-1.5 font-heading text-base font-bold text-[#1A1614]">
                {proof.score}
                {proof.showStars ? <Stars iconClass="size-3.5" /> : null}
              </span>
              <span>{proof.detail}</span>
            </span>
          </span>
        </a>
      ))}
    </div>
  );
}

function TestimonialCard({
  testimonial,
  expanded,
  readMore,
  layout = "carousel",
}: {
  testimonial: TestimonialComponent;
  expanded: boolean;
  readMore?: ReactNode;
  layout?: "carousel" | "grid";
}) {
  const platform = testimonial.platform?.[0] || "";
  const isBark = platform.toLowerCase() === "bark";
  const logo = isBark ? siteProof.bark : siteProof.google;
  const quote = testimonial.testimonial?.trim() || "";
  const inGrid = layout === "grid";

  return (
    <article
      data-testimonial-card
      className={cn(
        "flex flex-col gap-3.5 rounded-[2px] border border-[#F0E2D9] bg-[#FFF6F1] p-[22px] lg:gap-[18px] lg:p-8",
        inGrid ? "h-full w-full" : "w-[310px] shrink-0 snap-start lg:w-96",
      )}
    >
      <div className="flex items-center justify-between gap-4">
        <Image
          src={logo.logo}
          alt={logo.alt}
          width={logo.logoWidth}
          height={logo.logoHeight}
          className="h-[18px] w-auto lg:h-[22px]"
        />
        <Stars
          className={inGrid ? "inline-flex" : "hidden lg:inline-flex"}
          iconClass="size-[15px]"
        />
      </div>
      {testimonial.snippet ? (
        <h3 className="font-heading text-lg leading-[1.3] font-bold text-[#1A1614] lg:text-[21px]">
          {testimonial.snippet}
        </h3>
      ) : null}
      {quote ? (
        <p
          className={cn(
            "font-body text-[15px] leading-[1.6] text-[#4A4440] lg:text-base lg:leading-[1.65]",
            !expanded && "line-clamp-5",
          )}
        >
          {quote}
        </p>
      ) : null}
      {readMore}
      <div className="mt-auto border-t border-[#EADBD1] pt-3.5 lg:pt-5">
        {testimonial.name ? (
          <p className="font-heading text-[15px] font-bold text-[#1A1614] lg:text-base">
            {testimonial.name}
          </p>
        ) : null}
        {testimonial.company ? (
          <p className="font-body text-[13px] text-[#6B615B] lg:text-sm">
            {testimonial.company}
          </p>
        ) : null}
      </div>
    </article>
  );
}

export function TestimonialGrid({
  testimonials,
  expandedIds = {},
  readMoreFor,
}: {
  testimonials: TestimonialComponent[];
  expandedIds?: Record<string, boolean>;
  readMoreFor?: (testimonial: TestimonialComponent) => ReactNode;
}) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3">
      {testimonials.map((testimonial) => (
        <TestimonialCard
          key={testimonial._uid}
          testimonial={testimonial}
          expanded={!!expandedIds[testimonial._uid]}
          layout="grid"
          readMore={readMoreFor?.(testimonial)}
        />
      ))}
    </div>
  );
}

export default function TestimonialsView({
  overline,
  heading,
  testimonials,
  expandedIds,
  scrollerRef,
  previous,
  next,
  readMoreFor,
}: {
  overline: string;
  heading: string;
  testimonials: TestimonialComponent[];
  expandedIds: Record<string, boolean>;
  scrollerRef?: Ref<HTMLDivElement>;
  previous?: ReactNode;
  next?: ReactNode;
  readMoreFor?: (testimonial: TestimonialComponent) => ReactNode;
}) {
  return (
    <section className="relative z-50 overflow-hidden bg-white py-16 lg:py-20 xl:py-28">
      <div className="@container container mx-auto flex flex-col gap-6 px-6 lg:gap-12 xl:px-12">
        <div className="flex max-w-[960px] flex-col gap-3.5 lg:gap-5">
          {/* <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
            <span
              aria-hidden="true"
              className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2"
            />
            {overline}
          </p> */}
          <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[3.25rem] lg:leading-[1.12]">
            {heading}
          </h2>
        </div>

        <div className="flex items-center justify-between gap-6">
          <div className="min-w-0 flex-1">
            <ProofBadges />
          </div>
          <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
            {previous}
            {next}
          </div>
        </div>

        {testimonials.length > 0 ? (
          <div
            ref={scrollerRef}
            role="region"
            aria-roledescription="carousel"
            aria-label="Client testimonials"
            className="flex w-[calc(100%+(100vw-100cqw)/2+1.5rem)] snap-x snap-mandatory items-stretch gap-3 overflow-x-auto pr-6 [scrollbar-width:none] lg:gap-6 xl:w-[calc(100%+(100vw-100cqw)/2+3rem)] xl:pr-12 [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((testimonial) => (
              <TestimonialCard
                key={testimonial._uid}
                testimonial={testimonial}
                expanded={!!expandedIds[testimonial._uid]}
                readMore={readMoreFor?.(testimonial)}
              />
            ))}
          </div>
        ) : null}

        <Link
          href="/testimonials"
          className="flex h-[52px] items-center justify-center rounded-[2px] border border-[#1F1A17] font-heading text-[15px] font-semibold text-[#1A1614] lg:hidden"
        >
          Read more testimonials
        </Link>
      </div>
    </section>
  );
}
