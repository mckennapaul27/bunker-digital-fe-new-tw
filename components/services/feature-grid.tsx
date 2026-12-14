import type { FeatureGridComponent } from "@/lib/storyblok-types";
import { getIcon } from "@/lib/icon-mapping";

interface FeatureGridProps {
  data: FeatureGridComponent;
}

export default function FeatureGrid({ data }: FeatureGridProps) {
  const items = data.columns?.filter((item) => item.title || item.description) || [];

  if (!data.overline && !data.heading && !data.subheading && items.length === 0) {
    return null;
  }

  return (
    <section
      className={`${data.bg_color || "bg-beige"} relative z-50 py-16 lg:py-20 xl:py-28`}
    >
      <div className="container mx-auto flex flex-col gap-9 px-6 lg:gap-[72px] xl:px-12">
        <div className="flex max-w-[900px] flex-col gap-3.5 lg:mx-auto lg:items-center lg:gap-5 lg:text-center">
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
              {data.heading}
            </h2>
          ) : null}
          {data.subheading ? (
            <p className="max-w-[720px] font-body text-base leading-[1.6] text-[#4A4440] lg:text-lg">
              {data.subheading}
            </p>
          ) : null}
        </div>

        {items.length > 0 ? (
          <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3 lg:gap-x-12 lg:gap-y-14">
            {items.map((item, index) => {
              const Icon = item.icon_code ? getIcon(item.icon_code) : null;
              const number = String(index + 1).padStart(2, "0");

              return (
                <li key={item._uid} className="group flex flex-col gap-3 lg:gap-5">
                  <div className="h-0.5 bg-[#EADBD1]">
                    <div className="h-full w-12 bg-[#FA7D54] motion-safe:transition-[width] motion-safe:duration-500 motion-safe:ease-[cubic-bezier(0.2,0.7,0.2,1)] lg:group-hover:w-full" />
                  </div>

                  <div className="flex items-center gap-4 lg:hidden">
                    <span className="font-heading text-[3rem] leading-[0.9] font-bold tracking-[-0.03em] text-transparent [-webkit-text-stroke:1.5px_#FA7D54]">
                      {number}
                    </span>
                    {item.title ? (
                      <h3 className="font-heading text-[1.1875rem] leading-[1.25] font-bold text-[#1A1614]">
                        {item.title}
                      </h3>
                    ) : null}
                  </div>

                  <div className="hidden items-start justify-between lg:flex">
                    <span className="font-heading text-[5.5rem] leading-[0.85] font-bold tracking-[-0.04em] text-transparent [-webkit-text-stroke:2px_#FA7D54] motion-safe:transition-colors motion-safe:duration-[400ms] lg:group-hover:text-[#FA7D54]">
                      {number}
                    </span>
                    {Icon ? (
                      <span className="grid size-12 shrink-0 place-items-center rounded-[2px] bg-[#FFE7DD] text-[#D2552B] motion-safe:transition-colors motion-safe:duration-[400ms] group-hover:bg-[#1F1A17] group-hover:text-[#FA7D54]">
                        <Icon className="size-6" aria-hidden="true" />
                      </span>
                    ) : null}
                  </div>

                  {item.title ? (
                    <h3 className="hidden font-heading text-2xl font-bold tracking-[-0.01em] text-[#1A1614] lg:block">
                      {item.title}
                    </h3>
                  ) : null}
                  {item.description ? (
                    <p className="font-body text-[15px] leading-[1.6] text-[#4A4440] lg:text-base">
                      {item.description}
                    </p>
                  ) : null}
                </li>
              );
            })}
          </ul>
        ) : null}
      </div>
    </section>
  );
}
