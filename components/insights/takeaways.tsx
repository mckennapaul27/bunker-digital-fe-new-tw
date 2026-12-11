import { ListChecks } from "lucide-react";
import { renderStoryblokRichText } from "@/lib/storyblok-richtext";

export default function InsightTakeaways({
  content,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  content: any;
}) {
  const list = renderStoryblokRichText({
    content,
    variant: "insight-takeaways",
  });
  if (!list) return null;

  return (
    <section className="relative overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-[#FFF6F1] px-5 py-5 lg:px-9 lg:py-9">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pricing/bunker-mark.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-[30px] -right-[30px] hidden w-40 opacity-[0.08] lg:block"
      />
      <div className="relative mb-3 flex items-center gap-2.5 lg:mb-[18px]">
        <span className="hidden size-9 place-items-center rounded-[2px] bg-[#FA7D54] text-[#1F1A17] lg:grid">
          <ListChecks className="size-[18px]" aria-hidden="true" />
        </span>
        <h2 className="font-heading text-lg font-bold text-[#1A1614] lg:text-[1.375rem]">
          Key takeaways
        </h2>
      </div>
      <div className="relative">{list}</div>
    </section>
  );
}
