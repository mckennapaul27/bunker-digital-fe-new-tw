import { Quote } from "lucide-react";
import { stripWrappingQuotes } from "@/lib/case-study-document";

export default function StudyTestimonial({
  quote,
  author,
}: {
  quote: string;
  author?: string;
}) {
  const text = stripWrappingQuotes(quote);
  if (!text) return null;

  return (
    <section className="relative overflow-hidden bg-[#FA7D54] text-[#1F1A17]">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/pricing/bunker-mark.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -left-10 w-[220px] opacity-[0.18] brightness-0 lg:-bottom-[120px] lg:-left-20 lg:w-[400px]"
      />
      <div className="container relative mx-auto flex flex-col gap-3.5 px-6 py-10 lg:max-w-[1000px] lg:items-center lg:gap-6 lg:py-20 lg:text-center xl:px-12">
        <Quote className="size-8 lg:size-12" aria-hidden="true" />
        <p className="font-heading text-lg leading-[1.5] font-semibold lg:text-[1.625rem] lg:text-balance">
          {text}
        </p>
        {author ? (
          <p className="font-heading text-sm font-semibold lg:text-base">{author}</p>
        ) : null}
      </div>
    </section>
  );
}
