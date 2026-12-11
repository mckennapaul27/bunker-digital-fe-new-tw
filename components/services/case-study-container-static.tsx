import CaseStudyRevealStatic from "@/components/case-studies/reveal-static";
import type {
  CaseStudy,
  CaseStudyContainerComponent,
} from "@/lib/storyblok-types";

export default function CaseStudyContainerStatic({
  data,
  studies,
}: {
  data: CaseStudyContainerComponent;
  studies: CaseStudy[];
}) {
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
