// "use client";
import { getProjectsPage } from "@/lib/storyblok";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import type { ProjectCardComponent, CaseStudy } from "@/lib/storyblok-types";
import NavbarDesktop from "@/components/layout/navbar-desktop";
import NavbarTouchWrapper from "@/components/layout/navbar-touch/wrapper";
import TrustBar from "@/components/sections/trust-bar";
import type { Metadata } from "next";

// SEO
export const metadata: Metadata = {
  title: "Recent Work | Websites, Google Ads and SEO Projects",
  description:
    "Explore our portfolio of websites, ads and local SEO projects, and the results we have delivered for small business clients.",
  openGraph: {
    title: "Recent Work | Websites, Google Ads and SEO Projects",
    description:
      "Explore our portfolio of websites, ads and local SEO projects, and the results we have delivered for small business clients.",
    images: [
      {
        url: "https://a.storyblok.com/f/288302830974942/1200x630/f1eb2b2497/bunker-digital-office_og.png",
        width: 1200,
        height: 630,
        alt: "Bunker Digital",
      },
    ],
  },
};

// Helper function to extract project cards from projects page
function getProjectCards(body: any[]): ProjectCardComponent[] {
  return (
    body?.filter(
      (item): item is ProjectCardComponent => item.component === "project_card",
    ) || []
  );
}

export default async function WorkPage() {
  const projectsPage = await getProjectsPage();
  const projectCards = projectsPage
    ? getProjectCards(projectsPage.content?.body || [])
    : [];

  return (
    <>
      <div className="hidden xl:block">
        <NavbarDesktop />
      </div>
      <div className="xl:hidden">
        <NavbarTouchWrapper />
      </div>
      <section className="relative overflow-hidden bg-[#1A1614] pb-[100px] text-[#FFF6F1] lg:pb-[162px]">
        <Image
          src="/pricing/bunker-mark.svg"
          alt=""
          width={460}
          height={434}
          aria-hidden="true"
          className="pointer-events-none absolute top-10 -right-[100px] hidden w-[460px] opacity-[0.04] lg:block"
        />
        <div className="relative container mx-auto flex flex-col gap-4 px-6 pt-8 lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end lg:gap-24 lg:pt-[72px] xl:px-12">
          <div className="flex flex-col gap-4 lg:gap-[26px]">
            <nav aria-label="Breadcrumb">
              <ol className="flex items-center gap-2.5 font-heading text-[13px] font-medium text-[#B8ADA6] lg:text-sm">
                <li>
                  <Link href="/" className="hover:text-[#FFF6F1]">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true" className="text-[#5E544E]">
                  /
                </li>
                <li>
                  <span aria-current="page" className="font-semibold text-[#FA7D54]">
                    Our Work
                  </span>
                </li>
              </ol>
            </nav>
            <h1 className="font-heading text-[2rem] leading-[1.12] font-bold tracking-[-0.025em] text-balance lg:text-[3.75rem] lg:leading-[1.08] lg:tracking-[-0.03em]">
              Our Work
            </h1>
          </div>
          <p className="font-body text-base leading-[1.6] text-[#D9CFC9] lg:text-[19px]">
            Explore our portfolio of successful projects and see the results
            we&apos;ve delivered for our clients.
          </p>
        </div>
      </section>
      <TrustBar />
      <section className="relative z-0 min-h-screen bg-beige pt-28 pb-16 lg:pt-[160px] lg:pb-28">
        <div
          className="absolute inset-0 z-0 opacity-100"
          style={{
            backgroundImage: "url('/logo-svg-pattern.svg')",
            backgroundRepeat: "no-repeat",
            backgroundSize: "cover",
          }}
        />
        <div className="relative container mx-auto px-6 xl:px-12">
          {/* Project Cards Grid */}
          {projectCards.length === 0 ? (
            <p className="text-gray-600">No projects found.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8 ">
              {projectCards.map((card: ProjectCardComponent) => {
                const mockupImage = card.mockup?.filename;
                const projectName = card.name;
                const projectUrl = card.url;
                const caseStudyRefs = card.case_study || [];
                const skills = card.skills || [];
                const types = card.type || [];
                const primaryColor = card.primary_color;
                const secondaryColor = card.secondary_color;
                const accentColor = card.accent_color;
                const location = card.location?.trim();

                // Get the first case study slug if available
                // With resolve_relations, the case study should be resolved as an object
                const firstCaseStudySlug =
                  caseStudyRefs.length > 0 &&
                  typeof caseStudyRefs[0] === "object" &&
                  "slug" in caseStudyRefs[0]
                    ? (caseStudyRefs[0] as CaseStudy).slug
                    : null;

                // Determine wrapper based on available links
                const cardContent = (
                  <>
                    {/* Card Container */}
                    <div className="relative rounded-lg h-full overflow-hidden bg-[#2a2a2a] flex flex-col shadow-lg">
                      {/* Mockup Image */}
                      {mockupImage && (
                        <div className="relative w-full aspect-[5/3] bg-gray-800 flex-shrink-0">
                          <Image
                            src={mockupImage}
                            alt={projectName}
                            fill
                            className="object-cover aspect-[16/9]"
                            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                          />
                        </div>
                      )}

                      {/* Content */}
                      <div className="p-6  flex flex-col flex-grow">
                        {/* Title */}
                        <div className="text-xl lg:text-2xl font-bold text-white leading-tight font-heading">
                          {projectName}
                        </div>

                        {/* Type/Category */}
                        {types.length > 0 && (
                          <div className="text-white/80 text-sm tracking-widest mb-6 mt-2 font-heading uppercase tracking-wider">
                            {types.join(", ")}
                          </div>
                        )}

                        {/* Color Palette */}
                        {(primaryColor || secondaryColor || accentColor) && (
                          <div className="mb-4 flex gap-2 flex-wrap">
                            {primaryColor && (
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-6 h-6 rounded border border-white/20"
                                  style={{ backgroundColor: primaryColor }}
                                />
                                <span className="text-sm text-white/70">
                                  {primaryColor}
                                </span>
                              </div>
                            )}
                            {secondaryColor && (
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-6 h-6 rounded border border-white/20"
                                  style={{ backgroundColor: secondaryColor }}
                                />
                                <span className="text-sm text-white/70">
                                  {secondaryColor}
                                </span>
                              </div>
                            )}
                            {accentColor && (
                              <div className="flex items-center gap-2">
                                <div
                                  className="w-6 h-6 rounded border border-white/20"
                                  style={{ backgroundColor: accentColor }}
                                />
                                <span className="text-sm text-white/70">
                                  {accentColor}
                                </span>
                              </div>
                            )}
                          </div>
                        )}

                        {/* Typography */}
                        {(card.primary_font || card.secondary_font) && (
                          <div className="mb-4 text-sm text-white/70">
                            {card.primary_font && (
                              <p className="mb-1">
                                <span className="font-semibold text-white/90">
                                  Primary:
                                </span>{" "}
                                {card.primary_font}
                              </p>
                            )}
                            {card.secondary_font && (
                              <p>
                                <span className="font-semibold text-white/90">
                                  Secondary:
                                </span>{" "}
                                {card.secondary_font}
                              </p>
                            )}
                          </div>
                        )}

                        {/* Skills/Tags */}
                        {skills.length > 0 && (
                          <div className="text-white/90 text-sm font-body">
                            {skills.join(", ")}
                          </div>
                        )}

                        {/* Spacer to push button to bottom */}
                        <div className="flex-grow" />

                        {/* CTA Button */}
                        {firstCaseStudySlug && (
                          <div className="mt-4">
                            <Button size="sm" className="" asChild>
                              <Link
                                href={`/case-studies/${firstCaseStudySlug}`}
                              >
                                READ CASE STUDY
                                <ArrowRight className="" />
                              </Link>
                            </Button>
                          </div>
                        )}
                      </div>

                      {location && (
                        <div className="mt-auto flex items-center gap-2.5 border-t border-white/15 px-6 py-4 lg:px-8 lg:py-5">
                          <MapPin className="size-5 shrink-0 text-[#fa7d54]" />
                          <span className="font-heading text-sm font-medium leading-none text-white">
                            {location}
                          </span>
                        </div>
                      )}
                    </div>
                  </>
                );

                return (
                  <div key={card._uid} className="group relative block  h-full">
                    {cardContent}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
