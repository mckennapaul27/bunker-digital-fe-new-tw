import CaseStudyRevealStatic from "@/components/case-studies/reveal-static";
import type { CaseStudy } from "@/lib/storyblok-types";

export const featuredCaseStudyCopy = {
  overline: "Case Studies",
  heading:
    "Real results from real businesses. See how we've helped companies like yours grow.",
};

export const featuredCaseStudySectionClass =
  "z-0 pt-[136px] lg:pt-[220px] xl:pt-[220px]";

export default function CaseStudiesStatic({
  caseStudies,
}: {
  caseStudies: CaseStudy[];
}) {
  if (caseStudies.length === 0) return null;

  return (
    <CaseStudyRevealStatic
      idPrefix="featured-case-studies"
      studies={caseStudies}
      overline={featuredCaseStudyCopy.overline}
      heading={featuredCaseStudyCopy.heading}
      sectionClassName={featuredCaseStudySectionClass}
    />
  );
}
