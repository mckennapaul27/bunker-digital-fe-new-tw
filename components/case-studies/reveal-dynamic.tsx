"use client";

import { useEffect, useRef, useState } from "react";
import type { CaseStudy } from "@/lib/storyblok-types";
import {
  cardsFromStudies,
  CaseStudyShowcase,
  INITIAL_VISIBLE,
  loadMoreButtonClass,
  LoadMoreLabel,
  nextVisibleCount,
} from "./shared";

export default function CaseStudyRevealDynamic({
  idPrefix,
  studies,
  overline,
  heading,
  subheading,
  showViewAll = true,
  sectionClassName,
}: {
  idPrefix: string;
  studies: CaseStudy[];
  overline?: string;
  heading?: string;
  subheading?: string;
  showViewAll?: boolean;
  sectionClassName?: string;
}) {
  const cards = cardsFromStudies(studies);
  const [shown, setShown] = useState(() =>
    Math.min(INITIAL_VISIBLE, cards.length),
  );
  const pendingFocus = useRef<number | null>(null);

  useEffect(() => {
    const index = pendingFocus.current;
    if (index == null) return;
    pendingFocus.current = null;
    document.getElementById(`${idPrefix}-${index}`)?.focus();
  }, [shown, idPrefix]);

  const remaining = cards.length - shown;

  return (
    <CaseStudyShowcase
      idPrefix={idPrefix}
      overline={overline}
      heading={heading}
      subheading={subheading}
      cards={cards}
      shown={shown}
      reveal
      showViewAll={showViewAll}
      sectionClassName={sectionClassName}
      loadMoreAction={
        remaining > 0 ? (
          <button
            type="button"
            className={loadMoreButtonClass}
            onClick={() => {
              pendingFocus.current = shown;
              setShown((current) => nextVisibleCount(current, cards.length));
            }}
          >
            <LoadMoreLabel remaining={remaining} />
          </button>
        ) : null
      }
    />
  );
}
