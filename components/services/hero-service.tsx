import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import TrustBar from "@/components/sections/trust-bar";
import type {
  HeroFeatureComponent,
  HeroServiceComponent,
  HeroTestimonialComponent,
  StoryblokComponent,
} from "@/lib/storyblok-types";
import { isValidHref, warnInvalidHref } from "@/lib/utils";

export type ServiceHeroBreadcrumb = {
  parentLabel: string;
  parentHref?: string;
  current: string;
};

interface HeroServiceProps {
  data: HeroServiceComponent;
  breadcrumb?: ServiceHeroBreadcrumb;
  pagePath?: string;
}

function getTestimonial(
  blocks?: StoryblokComponent[],
): HeroTestimonialComponent | null {
  if (!blocks) return null;
  const testimonial = blocks.find(
    (item): item is HeroTestimonialComponent => item.component === "testimonial",
  );
  return testimonial || null;
}

function featureLabels(features?: HeroFeatureComponent[]) {
  return (features || []).map((feature) => feature.label?.trim()).filter(Boolean) as string[];
}

function FeatureItem({
  label,
  compact,
  className,
}: {
  label: string;
  compact?: boolean;
  className?: string;
}) {
  return (
    <li
      className={
        compact
          ? `flex items-center gap-3 border-b border-[#FFF6F1]/10 py-3 ${className || ""}`
          : "grid grid-cols-[28px_minmax(0,1fr)] items-center gap-3.5 border-t border-[#FFF6F1]/8 py-[15px]"
      }
    >
      {compact ? (
        <Check className="size-4 shrink-0 text-[#FA7D54]" aria-hidden="true" />
      ) : (
        <span
          aria-hidden="true"
          className="grid size-7 place-items-center rounded-full bg-[#FA7D54]/14 text-[#FA7D54]"
        >
          <Check className="size-[15px]" />
        </span>
      )}
      <span className="font-heading text-[15px] font-medium text-[#FFF6F1] lg:text-[17px]">
        {label}
      </span>
    </li>
  );
}

export default function HeroService({ data, breadcrumb, pagePath }: HeroServiceProps) {
  const testimonial = getTestimonial(data.blocks);
  const features = featureLabels(data.features);

  warnInvalidHref({
    href: data.cta_link,
    context: "components/services/hero-service.tsx data.cta_link",
    extra: {
      uid: data._uid,
      cta_text: data.cta_text,
      headline: data.headline,
      pagePath,
    },
  });
  warnInvalidHref({
    href: data.secondary_cta_link,
    context: "components/services/hero-service.tsx data.secondary_cta_link",
    extra: {
      uid: data._uid,
      secondary_cta_text: data.secondary_cta_text,
      headline: data.headline,
      pagePath,
    },
  });

  const hasPrimaryCta = Boolean(data.cta_text) && isValidHref(data.cta_link);
  const hasSecondaryCta =
    Boolean(data.secondary_cta_text) && isValidHref(data.secondary_cta_link);

  return (
    <>
      <section
        className={`relative overflow-hidden bg-[#1A1614] text-[#FFF6F1] ${data.trust_bar_below ? "pb-[100px] lg:pb-[162px]" : "pb-16 lg:pb-24"}`}
      >
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={520}
          height={491}
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -right-[120px] hidden w-[520px] opacity-[0.04] lg:block"
        />
        <div
          className={`relative container mx-auto flex flex-col gap-4 px-6 pt-8 lg:pt-[72px] xl:px-12 ${
            features.length > 0
              ? "xl:grid xl:grid-cols-[minmax(0,1fr)_480px] xl:items-center xl:gap-24"
              : ""
          }`}
        >
          <div className="flex flex-col gap-4 lg:gap-[26px]">
            {breadcrumb ? (
              <nav aria-label="Breadcrumb">
                <ol className="flex items-center gap-2.5 font-heading text-[13px] font-medium text-[#B8ADA6] lg:text-sm">
                  <li>
                    {breadcrumb.parentHref ? (
                      <Link href={breadcrumb.parentHref} className="hover:text-[#FFF6F1]">
                        {breadcrumb.parentLabel}
                      </Link>
                    ) : (
                      breadcrumb.parentLabel
                    )}
                  </li>
                  <li aria-hidden="true" className="text-[#5E544E]">
                    /
                  </li>
                  <li>
                    <span aria-current="page" className="font-semibold text-[#FA7D54]">
                      {breadcrumb.current}
                    </span>
                  </li>
                </ol>
              </nav>
            ) : null}

            {data.headline ? (
              <h1 className="font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-balance lg:text-[3.75rem] lg:leading-[1.08] lg:tracking-[-0.03em]">
                {data.headline}
              </h1>
            ) : null}

            {data.subheadline ? (
              <p className="font-body text-base leading-[1.6] text-[#D9CFC9] lg:max-w-[640px] lg:text-[19px]">
                {data.subheadline}
              </p>
            ) : null}

            {features.length > 0 ? (
              <ul className="border-t border-[#FFF6F1]/10 xl:hidden">
                {features.map((label, index) => (
                  <FeatureItem
                    key={label}
                    label={label}
                    compact
                    className={index >= 3 ? "hidden lg:flex" : undefined}
                  />
                ))}
              </ul>
            ) : null}

            {hasPrimaryCta || hasSecondaryCta ? (
              <div className="flex flex-col items-stretch gap-4 lg:mt-1.5 lg:flex-row lg:items-center lg:gap-6">
                {hasPrimaryCta ? (
                  <Button size="lg" className="w-full lg:w-auto" asChild>
                    <Link href={data.cta_link as string}>
                      {data.cta_text}
                      <ArrowRight aria-hidden="true" />
                    </Link>
                  </Button>
                ) : null}
                {hasSecondaryCta ? (
                  <Link
                    href={data.secondary_cta_link as string}
                    className="hidden border-b-2 border-[#FA7D54] pb-[3px] font-heading text-[15px] font-semibold text-[#FFF6F1] transition-colors hover:text-[#FA7D54] lg:inline"
                  >
                    {data.secondary_cta_text}
                  </Link>
                ) : null}
              </div>
            ) : null}
          </div>

          {features.length > 0 ? (
            <aside className="hidden flex-col gap-[22px] rounded-[2px] border border-[#FFF6F1]/8 bg-[#241E1B] p-9 xl:flex">
              <h2 className="font-heading text-[13px] font-semibold tracking-[0.14em] text-[#B8ADA6] uppercase">
                Features
              </h2>
              <ul>
                {features.map((label) => (
                  <FeatureItem key={label} label={label} />
                ))}
              </ul>
            </aside>
          ) : null}
        </div>
      </section>
      {data.trust_bar_below ? <TrustBar testimonial={testimonial} /> : null}
    </>
  );
}
