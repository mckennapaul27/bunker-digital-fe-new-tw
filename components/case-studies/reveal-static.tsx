import type { CaseStudy } from "@/lib/storyblok-types";
import {
  cardsFromStudies,
  CaseStudyShowcase,
  INITIAL_VISIBLE,
  loadMoreButtonClass,
  LoadMoreLabel,
} from "./shared";

export default function CaseStudyRevealStatic({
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
  const shown = Math.min(INITIAL_VISIBLE, cards.length);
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
          <button type="button" className={loadMoreButtonClass}>
            <LoadMoreLabel remaining={remaining} />
          </button>
        ) : null
      }
    />
  );
}
