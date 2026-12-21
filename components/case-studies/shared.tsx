import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import type {
  CaseStudy,
  CompanyDetailsComponent,
  ProjectDetailsComponent,
} from "@/lib/storyblok-types";
import { cn } from "@/lib/utils";

export const INITIAL_VISIBLE = 6;

export const loadMoreButtonClass =
  "inline-flex h-[52px] w-full cursor-pointer items-center justify-center rounded-[2px] bg-[#1F1A17] px-[26px] font-heading text-[15px] font-semibold text-[#FFF6F1] hover:bg-[#E2643A] motion-safe:transition-colors motion-safe:duration-300 lg:w-auto";

export function nextVisibleCount(shown: number, total: number) {
  const remaining = total - shown;
  if (remaining <= 0) return shown;
  if (remaining > 12) return shown + 6;
  return total;
}

export type CaseStudyCardModel = {
  id: string;
  href: string;
  client: string;
  headline: string;
  image?: string;
  imageAlt: string;
  skills: string[];
};

export function resolvedCaseStudies(
  items: (string | CaseStudy)[] | undefined,
): CaseStudy[] {
  return (items || []).filter(
    (item): item is CaseStudy =>
      typeof item === "object" && item !== null && "slug" in item,
  );
}

function companyName(study: CaseStudy) {
  const company = study.content?.body?.find(
    (item): item is CompanyDetailsComponent =>
      item.component === "company_details",
  );
  return company?.name?.trim() || "";
}

function skillLabels(study: CaseStudy) {
  const project = study.content?.body?.find(
    (item): item is ProjectDetailsComponent =>
      item.component === "project_details",
  );
  if (!Array.isArray(project?.skills)) return [];
  return project.skills
    .map((skill) => (typeof skill === "string" ? skill.trim() : ""))
    .filter(Boolean);
}

export function cardsFromStudies(studies: CaseStudy[]): CaseStudyCardModel[] {
  return studies.map((study) => {
    const headline = study.content?.title || study.name;
    const image = study.content?.cover_image_sm;

    return {
      id: study.uuid || study.slug,
      href: `/case-studies/${study.slug}`,
      client: companyName(study),
      headline,
      image: image?.filename || undefined,
      imageAlt: image?.alt || headline,
      skills: skillLabels(study),
    };
  });
}

export function LoadMoreLabel({ remaining }: { remaining: number }) {
  return (
    <>
      <span className="lg:hidden">Load {remaining} more</span>
      <span className="hidden lg:inline">
        Load {remaining} more case studies
      </span>
    </>
  );
}

export function CaseStudyInlineCard({ card }: { card: CaseStudyCardModel }) {
  return (
    <Link
      href={card.href}
      className={cn(
        "group grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3.5 rounded-[2px] border border-[#F0E2D9] bg-white p-2",
        "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FA7D54]",
        "hover:border-[#FA7D54] hover:shadow-[0_24px_40px_-24px_rgba(31,26,23,0.3)]",
        "motion-safe:transition-[border-color,box-shadow] motion-safe:duration-300",
      )}
    >
      <div className="relative size-24 overflow-hidden rounded-[2px]">
        {card.image ? (
          <Image
            src={card.image}
            alt={card.imageAlt}
            fill
            className="object-cover"
            sizes="96px"
          />
        ) : (
          <div className="absolute inset-0 bg-[#F5EDE8]" />
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1 pr-1.5">
        {card.client ? (
          <span className="font-body text-xs font-semibold text-[#6B615B]">
            {card.client}
          </span>
        ) : null}
        <h3 className="font-heading text-[15px] leading-[1.3] font-bold text-pretty text-[#1A1614]">
          {card.headline}
        </h3>
      </div>
    </Link>
  );
}

function CaseStudyCard({
  card,
  domId,
  hidden,
}: {
  card: CaseStudyCardModel;
  domId: string;
  hidden: boolean;
}) {
  return (
    <Link
      id={domId}
      href={card.href}
      className={cn(
        "group rounded-[2px] bg-white p-2",
        "grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3.5",
        "md:flex md:flex-col md:items-stretch md:gap-0 md:p-2.5",
        "md:hover:-translate-y-1.5 md:hover:shadow-[0_24px_40px_-24px_rgba(31,26,23,0.35)]",
        "scroll-mt-28 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FA7D54]",
        "motion-safe:transition-[transform,box-shadow] motion-safe:duration-[350ms] motion-safe:ease-[cubic-bezier(0.2,0.7,0.2,1)]",
      )}
      hidden={hidden}
    >
      <div className="relative size-24 overflow-hidden rounded-[2px] md:aspect-[16/10] md:h-auto md:w-full">
        {card.image ? (
          <Image
            src={card.image}
            alt={card.imageAlt}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 96px, (max-width: 1024px) 50vw, 33vw"
          />
        ) : (
          <div className="absolute inset-0 bg-[#F5EDE8]" />
        )}
      </div>
      <div className="flex min-w-0 flex-col gap-1 pr-1.5 md:flex-1 md:gap-2.5 md:px-3.5 md:pt-5 md:pb-3.5">
        {card.client ? (
          <span className="font-body text-xs font-semibold text-[#6B615B] md:text-[13px]">
            {card.client}
          </span>
        ) : null}
        <h3 className="font-heading text-[15px] leading-[1.3] font-bold text-pretty text-[#1A1614] md:text-xl">
          {card.headline}
        </h3>
        {card.skills.length > 0 ? (
          <div className="mt-auto hidden flex-wrap gap-1.5 pt-3 md:flex">
            {card.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-[2px] bg-[#F5EDE8] px-[9px] py-[5px] font-body text-xs font-semibold text-[#3A332F]"
              >
                {skill}
              </span>
            ))}
          </div>
        ) : null}
      </div>
    </Link>
  );
}

export function CaseStudyShowcase({
  idPrefix,
  overline,
  heading,
  subheading,
  headingLevel = "h2",
  cards,
  shown,
  reveal = false,
  showViewAll = false,
  loadMoreAction,
  emptyLabel,
  sectionClassName,
}: {
  idPrefix: string;
  overline?: string;
  heading?: string;
  subheading?: string;
  headingLevel?: "h1" | "h2";
  cards: CaseStudyCardModel[];
  shown: number;
  reveal?: boolean;
  showViewAll?: boolean;
  loadMoreAction?: ReactNode;
  emptyLabel?: string;
  sectionClassName?: string;
}) {
  if (!overline && !heading && !subheading && !emptyLabel && cards.length === 0) {
    return null;
  }

  const visible = reveal ? Math.min(shown, cards.length) : cards.length;
  const showLoadMore = reveal && cards.length > INITIAL_VISIBLE;
  const HeadingTag = headingLevel;

  return (
    <section
      className={cn(
        "relative z-50 bg-beige py-16 lg:py-20 xl:py-28",
        sectionClassName,
      )}
    >
      <div className="container mx-auto flex flex-col gap-6 px-6 lg:gap-14 xl:px-12">
        {overline || heading || subheading ? (
          <div className="flex max-w-[880px] flex-col gap-3.5 lg:gap-5">
            {/* {overline ? (
              <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
                <span
                  aria-hidden="true"
                  className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2"
                />
                {overline}
              </p>
            ) : null} */}
            {heading ? (
              <HeadingTag className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[3.25rem] lg:leading-[1.12]">
                {heading}
              </HeadingTag>
            ) : null}
            {subheading ? (
              <p className="font-body text-base leading-[1.6] text-[#4A4440] lg:text-lg">
                {subheading}
              </p>
            ) : null}
          </div>
        ) : null}

        {cards.length > 0 ? (
          <div className="flex flex-col gap-2.5 md:grid md:grid-cols-2 md:gap-6 lg:grid-cols-3">
            {cards.map((card, index) => (
              <CaseStudyCard
                key={`${card.id}-${index}`}
                card={card}
                domId={`${idPrefix}-${index}`}
                hidden={index >= visible}
              />
            ))}
          </div>
        ) : emptyLabel ? (
          <p className="font-body text-[#6B615B]">{emptyLabel}</p>
        ) : null}

        {showLoadMore || showViewAll ? (
          <div className="flex flex-col items-center gap-8">
            {showLoadMore ? (
              <div className="flex w-full flex-col items-center gap-3 lg:gap-3.5">
                <div
                  className="hidden h-1 w-60 overflow-hidden rounded-[2px] bg-[#EADBD1] lg:block"
                  aria-hidden="true"
                >
                  <div
                    className="h-full bg-[#FA7D54] motion-safe:transition-[width] motion-safe:duration-[400ms]"
                    style={{
                      width: `${cards.length === 0 ? 0 : (visible / cards.length) * 100}%`,
                    }}
                  />
                </div>
                <p
                  className="font-body text-[13px] text-[#6B615B] lg:text-sm"
                  aria-live="polite"
                >
                  Showing {visible} of {cards.length}
                </p>
                {visible < cards.length ? loadMoreAction : null}
              </div>
            ) : null}
            {showViewAll ? (
              <Button asChild size="default" variant="charcoal-outline">
                <Link href="/case-studies">
                  View All Case Studies
                  <ArrowRight />
                </Link>
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
