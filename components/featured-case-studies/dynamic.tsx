"use client";

import CaseStudyRevealDynamic from "@/components/case-studies/reveal-dynamic";
import type { CaseStudy } from "@/lib/storyblok-types";
import { featuredCaseStudyCopy, featuredCaseStudySectionClass } from "./static";

export default function CaseStudiesDynamic({
  caseStudies,
}: {
  caseStudies: CaseStudy[];
}) {
  if (caseStudies.length === 0) return null;

  return (
    <CaseStudyRevealDynamic
      idPrefix="featured-case-studies"
      studies={caseStudies}
      overline={featuredCaseStudyCopy.overline}
      heading={featuredCaseStudyCopy.heading}
      sectionClassName={featuredCaseStudySectionClass}
    />
  );
}
