import CaseStudyRevealStatic from "@/components/case-studies/reveal-static";
import {
  INITIAL_VISIBLE,
  resolvedCaseStudies,
} from "@/components/case-studies/shared";
import type { CaseStudyContainerComponent } from "@/lib/storyblok-types";
import CaseStudyContainerWrapper from "./case-study-container-wrapper";

interface CaseStudyContainerProps {
  data: CaseStudyContainerComponent;
}

export default function CaseStudyContainer({ data }: CaseStudyContainerProps) {
  const studies = resolvedCaseStudies(data.case_studies);

  if (
    studies.length === 0 &&
    !data.overline &&
    !data.headline &&
    !data.subheadline
  ) {
    return null;
  }

  if (studies.length <= INITIAL_VISIBLE) {
    return (
      <CaseStudyRevealStatic
        idPrefix={`case-studies-${data._uid}`}
        studies={studies}
        overline={data.overline}
        heading={data.headline}
        subheading={data.subheadline}
      />
    );
  }

  return <CaseStudyContainerWrapper data={data} studies={studies} />;
}
