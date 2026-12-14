import Image from "next/image";
import type { ReactNode } from "react";
import type {
  ServiceListItemComponent,
  ServicesListComponent,
} from "@/lib/storyblok-types";
import { cn } from "@/lib/utils";

interface ServicesListProps {
  data: ServicesListComponent;
}

function headingWithHighlight(heading: string, highlight?: string): ReactNode {
  const phrase = highlight?.trim();
  if (!phrase) return heading;

  const index = heading.indexOf(phrase);
  if (index === -1) return heading;

  return (
    <>
      {heading.slice(0, index)}
      <span className="text-[#E2643A]">{phrase}</span>
      {heading.slice(index + phrase.length)}
    </>
  );
}

function numberFor(index: number) {
  return String(index + 1).padStart(2, "0");
}

function LeadCard({
  item,
  index,
  count,
}: {
  item: ServiceListItemComponent;
  index: number;
  count: number;
}) {
  return (
    <article
      className={cn(
        "relative flex flex-col gap-3 overflow-hidden rounded-[2px] bg-[#1F1A17] px-6 py-7 text-[#FFF6F1] md:col-span-2 lg:col-span-1 lg:min-h-[420px] lg:justify-between lg:gap-8 lg:p-10",
        (count === 4 || count === 5) && "lg:row-span-2",
      )}
    >
      <Image
        src="/pricing/bunker-mark.svg"
        alt=""
        width={320}
        height={302}
        aria-hidden
        className="pointer-events-none absolute -top-[30px] -right-[50px] h-auto w-[180px] opacity-10 lg:top-auto lg:-right-[60px] lg:-bottom-[60px] lg:w-[320px]"
      />
      <div className="relative flex items-center gap-2.5 lg:gap-3">
        <span aria-hidden="true" className="h-[3px] w-6 bg-[#FA7D54] lg:w-8" />
        <span className="font-heading text-[13px] font-semibold tracking-[0.08em] text-[#FA7D54] lg:text-sm">
          {numberFor(index)}
        </span>
      </div>
      <div className="relative flex max-w-[360px] flex-col gap-3 lg:gap-3.5">
        {item.title ? (
          <h3 className="mt-2 font-heading text-2xl leading-[1.2] font-bold text-balance lg:mt-0 lg:text-4xl lg:leading-[1.15] lg:tracking-[-0.01em]">
            {item.title}
          </h3>
        ) : null}
        {item.description ? (
          <p className="font-body text-[15px] leading-[1.6] text-[#D9CFC9] lg:text-lg">
            {item.description}
          </p>
        ) : null}
      </div>
    </article>
  );
}

function StandardCard({
  item,
  index,
  wide,
}: {
  item: ServiceListItemComponent;
  index: number;
  wide: boolean;
}) {
  const number = (
    <span className="font-heading text-[13px] font-semibold tracking-[0.08em] text-[#E2643A] lg:text-sm">
      {numberFor(index)}
    </span>
  );
  const title = item.title ? (
    <h3
      className={cn(
        "font-heading text-[19px] leading-[1.25] font-bold tracking-[-0.01em] text-[#1A1614] lg:text-2xl lg:leading-[1.2]",
        wide ? "lg:mt-0" : "lg:mt-auto lg:pt-6",
      )}
    >
      {item.title}
    </h3>
  ) : null;
  const description = item.description ? (
    <p className="font-body text-[15px] leading-[1.55] text-[#4A4440] lg:text-base lg:leading-[1.6]">
      {item.description}
    </p>
  ) : null;

  return (
    <article
      className={cn(
        "flex flex-col gap-2 rounded-[2px] border border-[#F0E2D9] bg-white p-6 transition-[border-color] duration-300 hover:border-[#FA7D54] lg:gap-3 lg:p-8",
        wide &&
          "md:col-span-2 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)] lg:items-center lg:gap-12",
      )}
    >
      {wide ? (
        <div className="flex flex-col gap-2 lg:gap-3">
          {number}
          {title}
        </div>
      ) : (
        <>
          {number}
          {title}
        </>
      )}
      {description}
    </article>
  );
}

export default function ServicesList({ data }: ServicesListProps) {
  const items = (data.items || []).filter((item) => item.title || item.description);

  if (!data.overline && !data.heading && !data.subheading && items.length === 0) {
    return null;
  }

  return (
    <section className="relative z-50 bg-[#FFF6F1] py-16 lg:py-20 xl:py-[7.5rem]">
      <div className="container mx-auto flex flex-col gap-8 px-6 lg:gap-14 xl:px-12">
        <div className="flex max-w-[920px] flex-col gap-3.5 lg:gap-5">
          {/* {data.overline ? (
            <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
              <span
                aria-hidden="true"
                className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2"
              />
              {data.overline}
            </p>
          ) : null} */}
          {data.heading ? (
            <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[3.25rem] lg:leading-[1.12]">
              {headingWithHighlight(data.heading, data.highlight)}
            </h2>
          ) : null}
          {data.subheading ? (
            <p className="font-body text-base leading-[1.6] text-[#4A4440] lg:text-lg">
              {data.subheading}
            </p>
          ) : null}
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {items.map((item, index) =>
              index === 0 ? (
                <LeadCard
                  key={item._uid}
                  item={item}
                  index={index}
                  count={items.length}
                />
              ) : (
                <StandardCard
                  key={item._uid}
                  item={item}
                  index={index}
                  wide={items.length === 4 && index === items.length - 1}
                />
              ),
            )}
          </div>
        ) : null}
      </div>
    </section>
  );
}
