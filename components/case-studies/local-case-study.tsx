import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Quote } from "lucide-react";
import { Button } from "@/components/ui/button";

export type LocalCaseStudyProps = {
  heading: string;
  name: string;
  title: string;
  href: string;
  imageSrc?: string;
  logoSrc?: string;
  tags?: string[];
  takeaways?: string[];
  colours?: string[];
  primaryFont?: string;
  quote?: string;
};

function storyblokImage(src: string) {
  return src.includes("a.storyblok.com");
}

export default function LocalCaseStudy({
  heading,
  name,
  title,
  href,
  imageSrc,
  logoSrc,
  tags = [],
  takeaways = [],
  colours = [],
  primaryFont,
  quote,
}: LocalCaseStudyProps) {
  const points = takeaways.map((item) => item.trim()).filter(Boolean).slice(0, 3);
  const swatches = colours.map((colour) => colour.trim()).filter(Boolean).slice(0, 3);
  const services = tags.map((tag) => tag.trim()).filter(Boolean);
  const showMeta = Boolean(primaryFont) || swatches.length > 0;

  return (
    <section className="bg-white py-14 lg:py-[120px]">
      <div className="container mx-auto flex flex-col gap-7 px-6 lg:gap-12 xl:px-12">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between lg:gap-12">
          <div className="flex max-w-[760px] flex-col gap-3.5 lg:gap-[18px]">
            {/* <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
              <span aria-hidden="true" className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2" />
              Case study
            </p> */}
            <h2 className="font-heading text-[1.75rem] leading-[1.15] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[2.75rem] lg:leading-[1.12] lg:tracking-[-0.025em]">
              {heading}
            </h2>
          </div>
          <Link
            href="/case-studies"
            className="hidden border-b-2 border-[#FA7D54] pb-[3px] font-heading text-[15px] font-semibold text-[#1A1614] transition-colors hover:border-[#FFA07F] hover:text-[#E2643A] lg:inline"
          >
            All case studies
          </Link>
        </div>

        <article className="flex flex-col overflow-hidden rounded-[2px]">
          <div className="grid bg-[#FFF6F1] lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] xl:grid-cols-[560px_minmax(0,1fr)]">
            <div className="relative aspect-square bg-[#EADBD1]">
              {imageSrc ? (
                <Image
                  src={imageSrc}
                  alt={`${name} website`}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1280px) 560px, (min-width: 1024px) 50vw, 100vw"
                  unoptimized={storyblokImage(imageSrc)}
                />
              ) : null}
            </div>
            <div className="flex flex-col justify-center gap-[18px] px-5 py-6 lg:gap-6 lg:px-8 lg:py-8 xl:px-[52px] xl:py-11">
              <div className="flex flex-wrap items-center gap-2.5 lg:gap-3">
                {logoSrc ? (
                  <Image
                    src={logoSrc}
                    alt={`${name} logo`}
                    width={52}
                    height={52}
                    className="size-11 rounded-[2px] bg-[#0f0f0f] object-contain lg:size-[52px]"
                    unoptimized={storyblokImage(logoSrc)}
                  />
                ) : null}
                {services.length > 0 ? (
                  <ul className="flex flex-wrap gap-1.5">
                    {services.map((tag) => (
                      <li
                        key={tag}
                        className="inline-flex h-[26px] items-center rounded-[2px] border border-[#F0E2D9] bg-white px-2.5 font-body text-xs font-semibold text-[#4A4440] lg:h-7"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              <h3 className="font-heading text-xl leading-[1.3] font-bold tracking-[-0.015em] text-[#1A1614] lg:text-[26px] lg:leading-[1.25]">
                {title}
              </h3>

              {points.length > 0 ? (
                <div className="flex flex-col gap-2.5">
                  <p className="font-heading text-[11px] font-semibold tracking-[0.14em] text-[#6B615B] uppercase lg:text-xs">
                    Key takeaways
                  </p>
                  <ul className="flex flex-col gap-2.5">
                    {points.map((point) => (
                      <li key={point} className="grid grid-cols-[20px_minmax(0,1fr)] items-start gap-1">
                        <Check className="mt-0.5 size-[15px] text-[#E2643A] lg:size-4" aria-hidden="true" />
                        <span className="font-body text-sm leading-[1.55] text-[#4A4440] lg:text-[15px]">
                          {point}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              <div className="flex flex-col gap-4 border-t border-[#EADBD1] pt-5 lg:flex-row lg:items-center lg:justify-between">
                {showMeta ? (
                  <div className="flex flex-wrap items-center gap-3">
                    {swatches.length > 0 ? (
                      <span className="flex" aria-hidden="true">
                        {swatches.map((colour) => (
                          <span
                            key={colour}
                            className="-mr-1.5 size-5 rounded-full shadow-[0_0_0_2px_#FFF6F1] last:mr-0 lg:size-6"
                            style={{ backgroundColor: colour }}
                          />
                        ))}
                      </span>
                    ) : null}
                    {primaryFont ? (
                      <p className="font-body text-[13px] text-[#6B615B] lg:text-sm">
                        Primary font:{" "}
                        <span className="font-bold text-[#1A1614]">{primaryFont}</span>
                      </p>
                    ) : null}
                  </div>
                ) : null}
                <Button
                  variant="charcoal"
                  size="lg"
                  className="h-14 w-full border-[#1F1A17] bg-[#1F1A17] hover:border-[#E2643A] hover:bg-[#E2643A] hover:text-white lg:w-auto"
                  asChild
                >
                  <Link href={href}>
                    Read case study
                    <ArrowRight aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>

          {quote ? (
            <div className="flex flex-col gap-3.5 bg-[#1A1614] px-5 py-7 text-[#FFF6F1] lg:gap-[18px] lg:px-[52px] lg:pt-12 lg:pb-[52px]">
              <Quote className="size-[30px] text-[#FA7D54] lg:size-10" aria-hidden="true" />
              <blockquote className="max-w-[880px] font-heading text-[15px] leading-[1.6] font-medium text-pretty lg:text-[19px]">
                {quote}
              </blockquote>
            </div>
          ) : null}
        </article>

        <Link
          href="/case-studies"
          className="self-center border-b-2 border-[#FA7D54] pb-[3px] font-heading text-[15px] font-semibold text-[#1A1614] transition-colors hover:border-[#FFA07F] hover:text-[#E2643A] lg:hidden"
        >
          All case studies
        </Link>
      </div>
    </section>
  );
}
