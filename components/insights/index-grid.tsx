"use client";

import { useState } from "react";
import { InsightArticleCard, type InsightCardModel } from "./index-cards";

const INITIAL_VISIBLE = 9;

export default function InsightGrid({ cards }: { cards: InsightCardModel[] }) {
  const [shown, setShown] = useState(INITIAL_VISIBLE);
  const visible = cards.slice(0, shown);
  const remaining = cards.length - visible.length;

  if (cards.length === 0) {
    return (
      <p className="font-body text-[15px] text-[#6B615B]">
        No other insights in this category.
      </p>
    );
  }

  return (
    <div className="flex flex-col gap-6 lg:gap-10">
      <div className="flex flex-col gap-4 lg:grid lg:grid-cols-2 lg:gap-6 xl:grid-cols-3">
        {visible.map((card) => (
          <InsightArticleCard key={card.slug} card={card} />
        ))}
      </div>
      {remaining > 0 ? (
        <button
          type="button"
          className="inline-flex h-[52px] w-full cursor-pointer items-center justify-center rounded-[2px] bg-[#1F1A17] px-[26px] font-heading text-[15px] font-semibold text-[#FFF6F1] hover:bg-[#E2643A] motion-safe:transition-colors motion-safe:duration-300 lg:w-auto lg:self-center"
          onClick={() => setShown(cards.length)}
        >
          Load {remaining} more
        </button>
      ) : null}
    </div>
  );
}
