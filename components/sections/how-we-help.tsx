import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type {
  HowWeHelpComponent,
  HowWeHelpItemComponent,
} from "@/lib/storyblok-types";
import { cn, isValidHref, warnInvalidHref } from "@/lib/utils";

interface HowWeHelpProps {
  data: HowWeHelpComponent;
}

function serviceClassName(index: number) {
  return cn(
    "group grid grid-cols-[minmax(0,1fr)_20px] items-center gap-3 border-t border-[#F0E2D9] py-4 last:pb-0",
    "md:flex md:flex-col md:items-stretch md:gap-2.5 md:px-7 md:pt-8 md:pb-1",
    index % 2 === 0 ? "md:border-l-0" : "md:border-l",
    index >= 2 ? "md:border-t" : "md:border-t-0",
    index % 4 === 0 ? "lg:border-l-0" : "lg:border-l",
    "lg:border-t-0",
  );
}

function ServiceBody({ service }: { service: HowWeHelpItemComponent }) {
  return (
    <>
      <span className="flex min-w-0 flex-col gap-[3px] md:contents">
        <span
          aria-hidden="true"
          className="hidden h-[3px] w-8 bg-[#FA7D54] md:block"
        />
        {service.title ? (
          <h3 className="font-heading text-[17px] leading-tight font-bold text-[#1A1614] md:mt-2.5 md:text-[21px] md:leading-[1.2]">
            {service.title}
          </h3>
        ) : null}
        {service.description ? (
          <p className="font-body text-[15px] leading-[1.6] text-[#4A4440] lg:text-base">
            {service.description}
          </p>
        ) : null}
        <span className="mt-2 hidden items-center gap-2 font-heading text-sm font-semibold text-[#E2643A] md:inline-flex">
          Learn more
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </span>
      </span>
      <ArrowRight
        className="size-[18px] text-[#E2643A] transition-transform duration-200 group-hover:translate-x-1 md:hidden"
        aria-hidden="true"
      />
    </>
  );
}

export default function HowWeHelp({ data }: HowWeHelpProps) {
  const items =
    data.items?.filter((item) => item.title || item.description) || [];

  if (!data.eyebrow && !data.heading && !data.intro && items.length === 0)
    return null;

  return (
    <section className="relative z-10 flex flex-col bg-beige">
      <div className="container mx-auto -mt-[120px] -mb-[96px] px-6 lg:-mt-[240px] lg:-mb-[160px] xl:px-12">
        <div className="relative flex flex-col gap-[18px] overflow-hidden rounded-[2px] bg-white px-[22px] py-7 shadow-md lg:gap-12 lg:px-14 lg:py-14 lg:shadow-md">
          <Image
            src="/pricing/bunker-mark.svg"
            alt=""
            width={260}
            height={245}
            aria-hidden="true"
            className="pointer-events-none absolute -top-[60px] -right-[60px] hidden w-[260px] opacity-[0.06] lg:block"
          />

          <div className="relative flex flex-col gap-[18px] lg:grid lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-end lg:gap-20">
            <div className="flex flex-col gap-[18px]">
              {/* {data.eyebrow ? (
                <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
                  <span
                    aria-hidden="true"
                    className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2"
                  />
                  {data.eyebrow}
                </p>
              ) : null} */}
              {data.heading ? (
                <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[3.25rem] lg:leading-[1.12]">
                  {data.heading}
                </h2>
              ) : null}
            </div>
            {data.intro ? (
              <p className="hidden font-body text-[17px] leading-[1.6] text-[#4A4440] lg:block">
                {data.intro}
              </p>
            ) : null}
          </div>

          {items.length > 0 ? (
            <div className="relative md:grid md:grid-cols-2 md:border-t md:border-[#F0E2D9] lg:grid-cols-4">
              {items.map((service, index) => {
                warnInvalidHref({
                  href: service.href,
                  context: "components/sections/how-we-help.tsx service.href",
                  extra: { uid: service._uid, title: service.title },
                });

                if (!isValidHref(service.href)) {
                  return (
                    <div key={service._uid} className={serviceClassName(index)}>
                      <ServiceBody service={service} />
                    </div>
                  );
                }

                return (
                  <Link
                    key={service._uid}
                    href={service.href}
                    className={serviceClassName(index)}
                  >
                    <ServiceBody service={service} />
                  </Link>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
