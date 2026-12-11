import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { CtaVariantProps } from "./cta";

export default function CtaBigType({
  title,
  description,
  primaryLinkText,
  primaryHref,
  secondaryLinkText,
  secondaryHref,
  className = "",
}: CtaVariantProps) {
  return (
    <section
      className={cn(
        "relative z-50 overflow-hidden bg-[#FA7D54] text-[#1F1A17]",
        className
      )}
    >
      <div className="container mx-auto flex flex-col gap-6 px-6 pt-14 pb-10 xl:gap-12 xl:px-12 xl:pt-28 xl:pb-[88px]">
        <h2 className="max-w-[1100px] font-heading text-[2.75rem] leading-none font-bold tracking-[-0.03em] lg:text-7xl lg:leading-[0.98] lg:tracking-[-0.04em] xl:text-[6.5rem]">
          {title}
        </h2>
        <div className="flex flex-col gap-6 border-t-2 border-[#1F1A17] pt-6 xl:grid xl:grid-cols-[minmax(0,1fr)_auto] xl:items-end xl:gap-20 xl:pt-10">
          {description ? (
            <p className="max-w-[640px] font-body text-[15px] leading-[1.65] xl:col-start-1 xl:text-[19px]">
              {description}
            </p>
          ) : null}
          <div className="flex flex-col items-center gap-4 xl:col-start-2 xl:items-end">
            {primaryHref ? (
              <Link
                href={primaryHref}
                className="inline-flex h-[58px] w-full items-center justify-center gap-2.5 rounded-[2px] bg-[#1F1A17] px-8 font-heading text-base font-semibold text-[#FFF6F1] transition-[gap] duration-200 hover:gap-5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F1A17] xl:h-16 xl:w-auto xl:gap-3.5 xl:text-[17px]"
              >
                {primaryLinkText}
                <ArrowRight className="hidden size-5 xl:block" aria-hidden="true" />
              </Link>
            ) : (
              <span className="inline-flex h-[58px] w-full items-center justify-center rounded-[2px] bg-[#1F1A17]/60 px-8 font-heading text-base font-semibold text-[#FFF6F1] xl:h-16 xl:w-auto xl:text-[17px]">
                {primaryLinkText}
              </span>
            )}
            {secondaryLinkText && secondaryHref ? (
              <Link
                href={secondaryHref}
                className="border-b-2 border-[#1F1A17] pb-[3px] font-heading text-[15px] font-semibold hover:opacity-75"
              >
                {secondaryLinkText}
              </Link>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
