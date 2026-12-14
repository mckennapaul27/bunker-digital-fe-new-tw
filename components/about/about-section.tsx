import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { renderStoryblokRichText } from "@/lib/storyblok-richtext";
import type {
  AboutSectionComponent,
  AboutStatComponent,
} from "@/lib/storyblok-types";

function headingWithHighlights(heading: string, highlight?: string) {
  const words = (highlight || "")
    .split(",")
    .map((word) => word.trim())
    .filter(Boolean);
  if (words.length === 0) return heading;

  const pattern = new RegExp(
    `(${words.map((word) => word.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
    "gi",
  );
  return heading.split(pattern).map((part, index) =>
    words.some((word) => word.toLowerCase() === part.toLowerCase()) ? (
      <span key={index} className="text-[#D2552B]">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

function Stats({
  stats,
  compact,
}: {
  stats: AboutStatComponent[];
  compact?: boolean;
}) {
  if (stats.length === 0) return null;

  return (
    <div
      className={
        compact
          ? "grid grid-cols-2 gap-px overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-[#F0E2D9]"
          : "grid grid-cols-2 gap-px bg-[#F0E2D9]"
      }
    >
      {stats.map((stat) => (
        <div
          key={stat._uid}
          className={
            compact
              ? "flex flex-col gap-0.5 bg-white p-3.5"
              : "flex flex-col gap-1 bg-white px-6 py-[22px]"
          }
        >
          <span
            className={
              compact
                ? "font-heading text-[1.75rem] leading-none font-bold tracking-[-0.03em] text-[#D2552B]"
                : "font-heading text-[2.5rem] leading-none font-bold tracking-[-0.03em] text-[#D2552B]"
            }
          >
            {stat.value}
          </span>
          {stat.label ? (
            <span
              className={
                compact
                  ? "font-body text-xs leading-[1.4] text-[#4A4440]"
                  : "font-body text-[13px] leading-[1.4] text-[#4A4440]"
              }
            >
              {stat.label}
            </span>
          ) : null}
        </div>
      ))}
    </div>
  );
}

function Photo({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  return (
    <span
      className={`relative block shrink-0 overflow-hidden rounded-full ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        sizes="84px"
        className="object-cover"
        unoptimized={src.includes("a.storyblok.com")}
      />
    </span>
  );
}

export default function AboutSection({
  data,
}: {
  data: AboutSectionComponent;
}) {
  const stats = data.stats || [];
  const stack = (data.stack || []).filter((item) => item.label);
  const photo = data.photo?.filename;
  const photoAlt = data.photo?.alt || data.name || "";

  return (
    <section className="bg-white pt-28 pb-16 lg:py-[7.5rem]">
      <div className="container mx-auto px-6 xl:px-12">
        <div className="grid items-start gap-[18px] lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-24">
          <div className="order-1 lg:sticky lg:top-24 lg:order-2">
            <div className="flex items-center gap-3.5 rounded-[2px] border border-[#F0E2D9] bg-[#FFF6F1] p-3.5 lg:hidden">
              {photo ? (
                <Photo src={photo} alt={photoAlt} className="size-14" />
              ) : null}
              <div className="flex min-w-0 flex-col">
                {data.name ? (
                  <span className="font-heading text-base font-bold text-[#1A1614]">
                    {data.name}
                  </span>
                ) : null}
                {data.role ? (
                  <span className="font-body text-[13px] text-[#6B615B]">
                    {data.role}
                  </span>
                ) : null}
              </div>
            </div>

            <aside className="hidden overflow-hidden rounded-[2px] border border-[#F0E2D9] bg-[#FFF6F1] lg:block">
              <div className="relative flex items-center gap-[18px] overflow-hidden border-b border-[#F0E2D9] p-7">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/pricing/bunker-mark.svg"
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-[30px] -right-[30px] w-[140px] opacity-10"
                />
                {photo ? (
                  <Photo
                    src={photo}
                    alt={photoAlt}
                    className="relative size-[84px]"
                  />
                ) : null}
                <div className="relative flex flex-col gap-0.5">
                  {data.name ? (
                    <span className="font-heading text-xl font-bold text-[#1A1614]">
                      {data.name}
                    </span>
                  ) : null}
                  {data.role ? (
                    <span className="font-body text-sm text-[#6B615B]">
                      {data.role}
                    </span>
                  ) : null}
                  {data.location ? (
                    <span className="mt-1 flex items-center gap-1.5 font-body text-[13px] text-[#4A4440]">
                      <MapPin
                        className="size-3.5 text-[#D2552B]"
                        aria-hidden="true"
                      />
                      {data.location}
                    </span>
                  ) : null}
                </div>
              </div>
              <Stats stats={stats} />
              {stack.length > 0 ? (
                <div className="flex flex-col gap-3 border-t border-[#F0E2D9] px-7 py-6">
                  <span className="font-heading text-[13px] font-semibold tracking-[0.12em] text-[#8A7F78] uppercase">
                    Works with
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {stack.map((item) => (
                      <span
                        key={item._uid}
                        className="rounded-[2px] border border-[#F0E2D9] bg-white px-2.5 py-[5px] text-[13px] font-semibold text-[#3A332F]"
                      >
                        {item.label}
                      </span>
                    ))}
                  </div>
                </div>
              ) : null}
              {data.cta_label && data.cta_href ? (
                <Link
                  href={data.cta_href}
                  className="flex items-center justify-between bg-[#1F1A17] px-7 py-5 font-heading text-[15px] font-semibold text-[#FFF6F1] transition-colors duration-200 hover:bg-[#E2643A]"
                >
                  {data.cta_label}
                  <ArrowRight className="size-[18px]" aria-hidden="true" />
                </Link>
              ) : null}
            </aside>
          </div>

          <div className="order-2 flex flex-col gap-[18px] lg:order-1 lg:gap-7">
            {/* {data.overline ? (
              <p className="hidden items-center gap-2.5 font-heading text-sm font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:flex">
                <span aria-hidden="true" className="size-2 rounded-full bg-[#FA7D54]" />
                {data.overline}
              </p>
            ) : null} */}
            {data.heading ? (
              <h2 className="mt-2 font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:mt-0 lg:text-[3.25rem] lg:leading-[1.12]">
                {headingWithHighlights(data.heading, data.highlight)}
              </h2>
            ) : null}
            <div className="lg:hidden">
              <Stats stats={stats} compact />
            </div>
            {renderStoryblokRichText({
              content: data.body,
              variant: "about",
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
