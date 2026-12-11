"use client";

import CaseStudyRevealDynamic from "@/components/case-studies/reveal-dynamic";
import type {
  CaseStudy,
  CaseStudyContainerComponent,
} from "@/lib/storyblok-types";

export default function CaseStudyContainerDynamic({
  data,
  studies,
}: {
  data: CaseStudyContainerComponent;
  studies: CaseStudy[];
}) {
  return (
    <CaseStudyRevealDynamic
      idPrefix={`case-studies-${data._uid}`}
      studies={studies}
      overline={data.overline}
      heading={data.headline}
      subheading={data.subheadline}
    />
  );
}
