import { getCaseStudyBySlug, getCaseStudies } from "@/lib/storyblok";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { renderStoryblokRichText } from "@/lib/storyblok-richtext";
import { caseStudyHeadings } from "@/lib/case-study-document";
import type {
  CaseStudy,
  CompanyDetailsComponent,
  ProjectDetailsComponent,
  ProjectBrandingComponent,
  MetaDataComponent,
  CTAComponent,
} from "@/lib/storyblok-types";
import CTA from "@/components/sections/cta";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import StudyHero from "@/components/case-studies/study-hero";
import StudyTestimonial from "@/components/case-studies/study-testimonial";
import Contents from "@/components/case-studies/contents";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

// Helper function to extract company details from case study
function getCompanyDetails(study: CaseStudy): CompanyDetailsComponent | null {
  const companyDetails = study.content?.body?.find(
    (item): item is CompanyDetailsComponent =>
      item.component === "company_details"
  );
  return companyDetails || null;
}

// Helper function to extract project details from case study
function getProjectDetails(study: CaseStudy): ProjectDetailsComponent | null {
  const projectDetails = study.content?.body?.find(
    (item): item is ProjectDetailsComponent =>
      item.component === "project_details"
  );
  return projectDetails || null;
}

// Helper function to extract project branding from case study
function getProjectBranding(study: CaseStudy): ProjectBrandingComponent | null {
  const projectBranding = study.content?.body?.find(
    (item): item is ProjectBrandingComponent =>
      item.component === "project_branding"
  );
  return projectBranding || null;
}

// Helper function to extract meta data from case study
function getMetaData(study: CaseStudy): MetaDataComponent | null {
  const metaData = study.content?.body?.find(
    (item): item is MetaDataComponent => item.component === "meta_data"
  );
  return metaData || null;
}

// Helper function to extract CTA from case study
function getCTA(study: CaseStudy): CTAComponent | null {
  const cta = study.content?.body?.find(
    (item): item is CTAComponent => item.component === "cta"
  );
  return cta || null;
}

// Generate static params for all case studies at build time
export async function generateStaticParams() {
  // Skip static generation in development
  if (process.env.NODE_ENV === "development") {
    return [];
  }
  const caseStudies = await getCaseStudies();
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] generateStaticParams case-studies", {
      count: caseStudies.length,
      sample: caseStudies.slice(0, 10).map((s) => s.slug),
    });
  }
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

// Generate metadata for the page
export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    return {
      title: "Case Study Not Found",
    };
  }

  const metaData = getMetaData(caseStudy);
  const title = metaData?.title || caseStudy.content?.title || caseStudy.name;
  const description = metaData?.description || "";
  const ogImage = metaData?.og_image?.filename;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: ogImage
        ? [
            {
              url: ogImage,
              width: 1200,
              height: 630,
              alt: title,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  if (process.env.NODE_ENV !== "production") {
    console.log("[link-debug] CaseStudyPage fetch", { slug });
  }
  const caseStudy = await getCaseStudyBySlug(slug);

  if (!caseStudy) {
    notFound();
  }

  const companyDetails = getCompanyDetails(caseStudy);
  const projectDetails = getProjectDetails(caseStudy);
  const projectBranding = getProjectBranding(caseStudy);
  const cta = getCTA(caseStudy);
  const title = caseStudy.content?.title || caseStudy.name;
  const headings = caseStudyHeadings(caseStudy.content?.content);
  const skills = (projectDetails?.skills || []).filter(
    (skill): skill is string => typeof skill === "string" && skill.length > 0,
  );
  const body = caseStudy.content?.content;
  const takeaways = caseStudy.content?.takeaways;

  return (
    <div>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>

      <StudyHero
        title={title}
        clientName={companyDetails?.name || title}
        logo={companyDetails?.logo}
        skills={skills}
        branding={projectBranding}
        coverSm={caseStudy.content?.cover_image_sm}
        coverLg={caseStudy.content?.cover_image_lg}
      />

      {projectDetails?.testimonial ? (
        <StudyTestimonial
          quote={projectDetails.testimonial}
          author={projectDetails.testimonial_name}
        />
      ) : null}

      {takeaways ? (
        <section className="bg-[#FFF6F1] py-12 lg:py-20 xl:py-28">
          <div className="container mx-auto grid gap-6 px-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)] lg:items-start lg:gap-20 xl:px-12">
            <div className="flex flex-col gap-3.5 lg:gap-4">
              {/* <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
                <span aria-hidden="true" className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2" />
                Key takeaways
              </p> */}
              <h2 className="font-heading text-[1.625rem] leading-[1.12] font-bold tracking-[-0.02em] text-[#1A1614] lg:text-[2.75rem]">
                The results at a glance
              </h2>
            </div>
            {renderStoryblokRichText({
              content: takeaways,
              variant: "takeaways",
            })}
          </div>
        </section>
      ) : null}

      {body ? (
        <section className="bg-white py-11 lg:py-20 xl:py-28">
          <div
            className={`container mx-auto grid gap-8 px-6 xl:px-12 ${
              headings.length > 0
                ? "lg:grid-cols-[260px_minmax(0,1fr)] lg:items-start lg:gap-24"
                : ""
            }`}
          >
            {headings.length > 0 ? <Contents headings={headings} /> : null}
            <div className="min-w-0">
              {renderStoryblokRichText({
                content: body,
                variant: "case-study",
              })}
            </div>
          </div>
        </section>
      ) : null}

      <CTA
        title={cta?.title || "Let's discuss your project"}
        description={
          cta?.description ||
          "We'd love to hear about your project and see how we can help you."
        }
        primaryLinkText={cta?.link_text || "Discuss your project"}
        primaryHref={cta?.href || "/discuss-project"}
        secondaryLinkText={cta?.secondary_link_text}
        secondaryHref={cta?.secondary_href}
        variant="orange-split"
        highlight={cta?.highlight}
      />
    </div>
  );
}
