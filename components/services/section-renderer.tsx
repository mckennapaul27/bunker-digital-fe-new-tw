import type { StoryblokComponent } from "@/lib/storyblok-types";
import type {
  HeroServiceComponent,
  FeatureGridComponent,
  ProcessGridComponent,
  CaseStudyContainerComponent,
  ServiceCTAComponent,
  FAQContainerComponent,
  OverviewIntroComponent,
  UseCaseGridComponent,
  ServicesListComponent,
  TextImageSectionComponent,
  TestimonialContainerComponent,
  ProseSectionComponent,
  AboutSectionComponent,
} from "@/lib/storyblok-types";
import HeroService from "./hero-service";
import FeatureGrid from "./feature-grid";
import ProcessGrid from "./process-grid";
import CaseStudyContainer from "./case-study-container";
import ServiceCTA from "./service-cta";
import FAQContainer from "./faq-container";
import OverviewIntro from "./overview-intro";
import UseCaseGrid from "./use-case-grid";
import ServicesList from "./services-list";
import TextImageSection from "./text-image-section";
import WebsiteTransformations from "../website-transformations/website-transformations";
import TestimonialContainer from "./testimonial-container";
import TextImageSectionAlt from "./text-image-section-alt";
import ProseSection from "./prose-section";
import AboutSection from "../about/about-section";

import type { ServiceHeroBreadcrumb } from "./hero-service";

interface SectionRendererProps {
  sections: StoryblokComponent[];
  pagePath?: string;
  breadcrumb?: ServiceHeroBreadcrumb;
}

export default function SectionRenderer({
  sections,
  pagePath,
  breadcrumb,
}: SectionRendererProps) {
  return (
    <>
      {sections.map((section) => {
        switch (section.component) {
          case "hero_service":
            return (
              <HeroService
                key={section._uid}
                data={section as HeroServiceComponent}
                pagePath={pagePath}
                breadcrumb={breadcrumb}
              />
            );
          case "feature_grid":
            return (
              <FeatureGrid
                key={section._uid}
                data={section as FeatureGridComponent}
              />
            );
          case "process_grid":
            return (
              <ProcessGrid
                key={section._uid}
                data={section as ProcessGridComponent}
              />
            );
          case "case_study_container":
            return (
              <CaseStudyContainer
                key={section._uid}
                data={section as CaseStudyContainerComponent}
              />
            );
          case "cta":
            return (
              <ServiceCTA
                key={section._uid}
                data={section as ServiceCTAComponent}
              />
            );
          case "faq_container":
            return (
              <FAQContainer
                key={section._uid}
                data={section as FAQContainerComponent}
              />
            );
          case "overview_intro":
            return (
              <OverviewIntro
                key={section._uid}
                data={section as OverviewIntroComponent}
              />
            );
          case "use_case_grid":
            return (
              <UseCaseGrid
                key={section._uid}
                data={section as UseCaseGridComponent}
              />
            );
          case "services_list":
            return (
              <ServicesList
                key={section._uid}
                data={section as ServicesListComponent}
              />
            );
          case "text_image_section":
            return (
              <TextImageSection
                key={section._uid}
                data={section as TextImageSectionComponent}
              />
            );
          case "text_image_section_alt":
            return (
              <TextImageSectionAlt
                key={section._uid}
                data={section as TextImageSectionComponent}
              />
            );
          case "about_section":
            return (
              <AboutSection
                key={section._uid}
                data={section as AboutSectionComponent}
              />
            );
          case "before_after_container":
            return <WebsiteTransformations key={section._uid} />;
          case "testimonial_container":
            return (
              <TestimonialContainer
                key={section._uid}
                data={section as TestimonialContainerComponent}
              />
            );
          case "prose_section":
            return (
              <ProseSection
                key={section._uid}
                data={section as ProseSectionComponent}
              />
            );
          default:
            console.warn(`Unknown section component: ${section.component}`);
            return null;
        }
      })}
    </>
  );
}
