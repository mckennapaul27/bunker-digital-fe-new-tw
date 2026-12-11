import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AUTHOR } from "./author-box";
import { InsightCover } from "./cover";

export type InsightCardModel = {
  slug: string;
  title: string;
  excerpt: string;
  category?: string;
  date: string;
  readTime: string;
  image?: string;
};

export function InsightFeatured({ card }: { card: InsightCardModel }) {
  return (
    <Link
      href={`/insights/${card.slug}`}
      className="group relative z-10 grid overflow-hidden rounded-[2px] bg-[#1F1A17] text-[#FFF6F1] shadow-[0_40px_80px_-48px_rgba(31,26,23,0.5)] motion-safe:transition-transform motion-safe:duration-300 hover:-translate-y-1 lg:min-h-[420px] lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
    >
      <div className="relative h-[190px] lg:h-auto lg:min-h-[420px]">
        <InsightCover
          image={card.image}
          alt={card.title}
          priority
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
      </div>
      <div className="flex flex-col gap-3 p-[22px] lg:gap-[18px] lg:p-12">
        <div className="flex items-center gap-2 lg:gap-2.5">
          <span className="rounded-[2px] bg-[#FA7D54] px-2 py-0.5 font-heading text-[11px] font-semibold text-[#1F1A17] lg:px-2.5 lg:py-1 lg:text-xs">
            Latest
          </span>
          {card.category ? (
            <span className="rounded-[2px] bg-[#FFF6F1]/10 px-2 py-0.5 text-[11px] font-semibold lg:px-2.5 lg:py-1 lg:text-xs">
              {card.category}
            </span>
          ) : null}
        </div>
        <h2 className="font-heading text-[1.3125rem] leading-[1.25] font-bold tracking-[-0.02em] text-balance lg:text-[2.125rem] lg:leading-[1.15]">
          {card.title}
        </h2>
        {card.excerpt ? (
          <p className="hidden font-body text-[17px] leading-[1.65] text-[#C9BEB7] lg:block">
            {card.excerpt}
          </p>
        ) : null}
        <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#FFF6F1]/12 pt-4 lg:pt-5">
          <span className="font-body text-[13px] text-[#E6DCD6] lg:text-sm">
            {AUTHOR.name}
            {card.date ? ` · ${card.date}` : ""}
          </span>
          <span className="hidden items-center gap-2 font-heading text-[15px] font-semibold text-[#FA7D54] lg:inline-flex">
            Read article
            <ArrowRight className="size-[18px]" aria-hidden="true" />
          </span>
        </div>
      </div>
    </Link>
  );
}

export function InsightArticleCard({ card }: { card: InsightCardModel }) {
  return (
    <Link
      href={`/insights/${card.slug}`}
      className="group grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3.5 rounded-[2px] border border-[#F0E2D9] bg-white p-3 motion-safe:transition-[transform,box-shadow,border-color] motion-safe:duration-300 hover:-translate-y-1 hover:border-[#FA7D54] hover:shadow-[0_24px_40px_-24px_rgba(31,26,23,0.3)] lg:flex lg:h-full lg:flex-col lg:items-stretch lg:gap-0 lg:p-0 lg:hover:-translate-y-1.5"
    >
      <div className="relative size-24 overflow-hidden rounded-[2px] lg:aspect-video lg:h-auto lg:w-full lg:rounded-none">
        <InsightCover
          image={card.image}
          alt=""
          sizes="(min-width: 1280px) 30vw, (min-width: 1024px) 45vw, 96px"
        />
        {card.category ? (
          <span className="absolute top-3.5 left-3.5 hidden rounded-[2px] bg-[#1F1A17] px-2.5 py-[5px] text-xs font-semibold text-[#FFF6F1] lg:inline">
            {card.category}
          </span>
        ) : null}
      </div>
      <div className="flex min-w-0 flex-col gap-1.5 lg:flex-1 lg:gap-3 lg:p-6">
        <p className="font-body text-xs text-[#6B615B] lg:hidden">
          {card.category ? (
            <span className="font-bold text-[#D2552B]">{card.category}</span>
          ) : null}
          {card.category && card.date ? " · " : null}
          {card.date}
        </p>
        <p className="hidden font-body text-[13px] text-[#6B615B] lg:block">
          {[card.date, card.readTime].filter(Boolean).join(" · ")}
        </p>
        <h3 className="font-heading text-[15px] leading-[1.3] font-bold text-pretty text-[#1A1614] lg:text-xl">
          {card.title}
        </h3>
        {card.excerpt ? (
          <p className="hidden font-body text-[15px] leading-[1.6] text-[#4A4440] lg:line-clamp-3 lg:block">
            {card.excerpt}
          </p>
        ) : null}
        <span className="mt-auto hidden items-center gap-2 pt-3.5 font-heading text-sm font-semibold text-[#1A1614] lg:inline-flex">
          Read article
          <ArrowRight className="size-4 text-[#D2552B]" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
