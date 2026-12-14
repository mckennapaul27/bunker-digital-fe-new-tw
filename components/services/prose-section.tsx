import type { ProseSectionComponent } from "@/lib/storyblok-types";
import { renderStoryblokRichText } from "@/lib/storyblok-richtext";

interface ProseSectionProps {
  data: ProseSectionComponent;
}

export default function ProseSection({ data }: ProseSectionProps) {
  if (!data.heading && !data.content) {
    return null;
  }

  return (
    <section
      className={`${data.bg_color ? data.bg_color : "bg-white"} relative z-50 overflow-hidden py-16 lg:py-20 xl:py-28`}
    >
      {/* Faint mark in the margin. Small and tucked into the corner until the column has room. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pricing/bunker-mark.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-[30px] -right-[70px] w-[240px] opacity-[0.09] xl:top-1/2 xl:-right-[140px] xl:w-[760px] xl:-translate-y-1/2"
      />
      <div className="container relative mx-auto px-6 xl:px-12">
        <div className="flex max-w-[700px] flex-col gap-5 lg:gap-7">
          <span aria-hidden="true" className="h-1 w-11 bg-[#FA7D54] lg:w-14" />
          {/* {data.overline ? (
            <p className="font-heading text-sm font-semibold tracking-[0.14em] text-[#1A1614] uppercase">
              {data.overline}
            </p>
          ) : null} */}
          {data.heading ? (
            <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-[#1A1614] lg:text-[2.75rem] lg:leading-[1.15] lg:text-balance">
              {data.heading}
            </h2>
          ) : null}
          {data.content
            ? renderStoryblokRichText({
                content: data.content,
                className:
                  "flex flex-col gap-[22px] prose-p:my-0 prose-p:font-body prose-p:text-[15px] prose-p:leading-[1.75] prose-p:text-pretty prose-p:text-[#4A4440] lg:prose-p:text-[17px] prose-headings:font-heading prose-headings:text-[#1A1614] prose-strong:text-[#1A1614] prose-li:text-[#4A4440]",
              })
            : null}
        </div>
      </div>
    </section>
  );
}
