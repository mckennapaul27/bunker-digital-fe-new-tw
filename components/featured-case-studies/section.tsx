import { INITIAL_VISIBLE } from "@/components/case-studies/shared";
import { getFeaturedCaseStudies } from "@/lib/storyblok";
import CaseStudiesStatic from "./static";
import CaseStudiesWrapper from "./wrapper";

export default async function FeaturedCaseStudiesSection() {
  const caseStudies = await getFeaturedCaseStudies();

  if (caseStudies.length === 0) return null;

  if (caseStudies.length <= INITIAL_VISIBLE) {
    return <CaseStudiesStatic caseStudies={caseStudies} />;
  }

  return <CaseStudiesWrapper caseStudies={caseStudies} />;
}
