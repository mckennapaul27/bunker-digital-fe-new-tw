import type { OverviewIntroComponent } from "@/lib/storyblok-types";
import { renderStoryblokRichText } from "@/lib/storyblok-richtext";
import { getIcon } from "@/lib/icon-mapping";
import { cn } from "@/lib/utils";

interface OverviewIntroProps {
  data: OverviewIntroComponent;
}

export default function OverviewIntro({ data }: OverviewIntroProps) {
  const items = data.icon_grid?.filter((item) => item.text || item.description) || [];

  if (!data.overline && !data.heading && !data.content && items.length === 0) {
    return null;
  }

  return (
    <section
      className={cn(
        "relative z-50 py-16 lg:py-20 xl:py-28",
        data.bg_color || "bg-white"
      )}
    >
      <div className="container mx-auto px-6 xl:px-12">
        <div className="grid items-center gap-5 lg:grid-cols-2 lg:gap-16 xl:gap-24">
          <div className="flex flex-col gap-5 lg:gap-6">
            {data.overline ? (
              <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
                <span aria-hidden="true" className="h-0.5 w-5 bg-[#FA7D54] lg:w-6" />
                {data.overline}
              </p>
            ) : null}
            {data.heading ? (
              <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-5xl lg:leading-[1.14]">
                {data.heading}
              </h2>
            ) : null}
            {data.content
              ? renderStoryblokRichText({
                  content: data.content,
                  className:
                    "mt-2 flex flex-col gap-6 prose-p:my-0 prose-p:font-body prose-p:text-[15px] prose-p:leading-[1.7] prose-p:text-pretty prose-p:text-[#4A4440] lg:prose-p:text-[17px] prose-headings:font-heading prose-headings:text-[#1A1614] prose-strong:text-[#1A1614] prose-li:text-[#4A4440]",
                })
              : null}
          </div>

          {items.length > 0 ? (
            <div className="relative mt-2 overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-[#FFF6F1] px-5 py-2 lg:mt-0 lg:px-10 lg:py-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/pricing/bunker-mark.svg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -top-[60px] -right-[70px] hidden w-[300px] opacity-[0.07] lg:block"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 bottom-10 left-[41px] w-0.5 bg-gradient-to-b from-[#FA7D54] to-[#F0E2D9] lg:top-14 lg:bottom-14 lg:left-[67px]"
              />
              <ul>
                {items.map((item) => {
                  const Icon = item.icon_code ? getIcon(item.icon_code) : null;

                  return (
                    <li
                      key={item._uid}
                      className="relative grid grid-cols-[44px_minmax(0,1fr)] items-start gap-4 border-b border-[#F0E2D9] py-4 last:border-b-0 lg:grid-cols-[56px_minmax(0,1fr)] lg:gap-6 lg:py-6"
                    >
                      <span className="grid size-11 place-items-center rounded-[2px] border border-[#F0E2D9] bg-white text-[#D2552B] transition-colors duration-300 hover:bg-[#FA7D54] hover:text-[#1F1A17] lg:size-14">
                        {Icon ? (
                          <Icon className="size-5 lg:size-6" aria-hidden="true" />
                        ) : null}
                      </span>
                      <div className="flex flex-col gap-1 pt-0.5 lg:gap-1.5 lg:pt-1">
                        {item.text ? (
                          <h3 className="font-heading text-base font-bold text-[#1A1614] lg:text-xl">
                            {item.text}
                          </h3>
                        ) : null}
                        {item.description ? (
                          <p className="font-body text-sm leading-[1.55] text-[#4A4440] lg:text-[15px] lg:leading-[1.6]">
                            {item.description}
                          </p>
                        ) : null}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
