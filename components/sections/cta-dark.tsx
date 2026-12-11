import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { siteProof } from "@/lib/site";
import type { CtaVariantProps } from "./cta";

export default function CtaDark({
  title,
  description,
  primaryLinkText,
  primaryHref,
  secondaryLinkText,
  secondaryHref,
  highlight,
  className = "",
}: CtaVariantProps) {
  return (
    <section className={cn("relative z-50 bg-[#FFF6F1] py-10 xl:py-24", className)}>
      <div className="container mx-auto px-6 xl:px-12">
        <div className="relative overflow-hidden rounded-[2px] bg-[#1F1A17] px-[22px] py-10 text-center text-[#FFF6F1] xl:px-20 xl:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[-200px] left-1/2 h-[300px] w-[420px] -translate-x-1/2 bg-[radial-gradient(closest-side,rgba(250,125,84,0.45),rgba(250,125,84,0))] xl:bottom-[-340px] xl:h-[480px] xl:w-[900px]"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pricing/bunker-mark.svg"
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-[60px] hidden w-[360px] opacity-[0.07] xl:block"
          />
          <div className="relative flex flex-col items-center gap-[18px] xl:gap-7">
            <h2 className="max-w-[880px] font-heading text-[1.875rem] leading-[1.12] font-bold tracking-[-0.02em] text-balance xl:text-[3.75rem] xl:leading-[1.06] xl:tracking-[-0.025em]">
              {title}
              {highlight ? (
                <>
                  {" "}
                  <span className="text-[#FA7D54]">{highlight}</span>
                </>
              ) : null}
            </h2>
            {description ? (
              <p className="max-w-[720px] font-body text-[15px] leading-[1.65] text-[#C9BEB7] xl:text-lg">
                {description}
              </p>
            ) : null}
            <div className="flex w-full flex-col gap-3 xl:mt-2 xl:w-auto xl:flex-row">
              {primaryHref ? (
                <Link
                  href={primaryHref}
                  className="inline-flex h-14 w-full items-center justify-center gap-3 rounded-[2px] bg-[#FA7D54] px-7 font-heading text-base font-semibold text-[#1F1A17] transition-[gap,background-color] duration-200 hover:gap-[18px] hover:bg-[#FFA07F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FA7D54] xl:h-[58px] xl:w-auto"
                >
                  {primaryLinkText}
                  <ArrowRight className="hidden size-[18px] xl:block" aria-hidden="true" />
                </Link>
              ) : null}
              {secondaryLinkText && secondaryHref ? (
                <Link
                  href={secondaryHref}
                  className="inline-flex h-[52px] w-full items-center justify-center rounded-[2px] border border-[#FFF6F1]/30 px-7 font-heading text-[15px] font-semibold text-[#FFF6F1] transition-colors duration-200 hover:border-[#FFF6F1] xl:h-[58px] xl:w-auto xl:text-base"
                >
                  {secondaryLinkText}
                </Link>
              ) : null}
            </div>
            <ProofRow />
          </div>
        </div>
      </div>
    </section>
  );
}

function ProofRow() {
  const items = [siteProof.google, siteProof.bark];

  return (
    <div className="mt-1.5 flex flex-col items-center gap-2 text-[13px] text-[#E6DCD6] xl:mt-3 xl:flex-row xl:gap-7 xl:text-sm">
      {items.map((item, index) => (
        <div key={item.alt} className="contents xl:flex xl:items-center xl:gap-7">
          {index > 0 ? (
            <span
              aria-hidden="true"
              className="hidden h-5 w-px bg-[#FFF6F1]/20 xl:block"
            />
          ) : null}
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 hover:text-[#FFF6F1]"
          >
            <span className="hidden rounded-[2px] bg-white px-2 py-[5px] xl:flex">
              <Image
                src={item.logo}
                alt={item.alt}
                width={item.logoWidth}
                height={item.logoHeight}
                className="h-[15px] w-auto"
              />
            </span>
            <span className="xl:hidden">{item.mobile}</span>
            <span className="hidden xl:inline">{item.desktop}</span>
          </a>
        </div>
      ))}
    </div>
  );
}
