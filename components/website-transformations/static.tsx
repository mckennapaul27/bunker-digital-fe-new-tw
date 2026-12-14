import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { BeforeAfterPairComponent } from "@/lib/storyblok-types";
import { cn } from "@/lib/utils";
import {
  pageCount,
  projectsFrom,
  toggleButtonClass,
  toggleTrackClass,
  TransformationCard,
} from "./shared";

export default function TransformationsStatic({
  pairs,
}: {
  pairs: BeforeAfterPairComponent[];
}) {
  const projects = projectsFrom(pairs);
  const pages = pageCount(projects.length);
  const pageProjects = projects.slice(0, 2);

  if (projects.length === 0) return null;

  return (
    <Section
      pageLabel={`1 / ${pages}`}
      showPaging={pages > 1}
      desktop={pageProjects.map((project) => (
        <TransformationCard
          key={project.id}
          project={project}
          showAfter={false}
          variant="desktop"
          toggle={<Toggle showAfter={false} variant="overlay" />}
        />
      ))}
      mobile={projects.map((project) => (
        <TransformationCard
          key={project.id}
          project={project}
          showAfter={false}
          variant="mobile"
          toggle={<Toggle showAfter={false} variant="bar" />}
        />
      ))}
      dots={projects.map((project, index) => (
        <span
          key={project.id}
          className={cn(
            "h-1.5 rounded-full bg-[#1F1A17]",
            index === 0 ? "w-6" : "w-1.5 opacity-25"
          )}
        />
      ))}
    />
  );
}

function Section({
  pageLabel,
  showPaging,
  desktop,
  mobile,
  dots,
}: {
  pageLabel: string;
  showPaging: boolean;
  desktop: ReactNode;
  mobile: ReactNode;
  dots: ReactNode;
}) {
  return (
    <section className="relative z-50 bg-white py-16 lg:py-20 xl:py-28">
      <div className="container mx-auto flex flex-col gap-7 px-6 lg:gap-14 xl:px-12">
        <Header pageLabel={pageLabel} showPaging={showPaging} />
        <div className="hidden items-stretch gap-8 lg:grid lg:grid-cols-2">{desktop}</div>
        <div className="lg:hidden">
          <div className="-mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {mobile}
          </div>
          <div className="mt-7 flex items-center justify-center gap-1.5">{dots}</div>
        </div>
      </div>
    </section>
  );
}

function Header({
  pageLabel,
  showPaging,
}: {
  pageLabel: string;
  showPaging: boolean;
}) {
  return (
    <div className="flex items-end justify-between gap-12">
      <div className="flex max-w-[900px] flex-col gap-3.5 lg:gap-5">
        {/* <p className="flex items-center gap-2 font-heading text-xs font-semibold tracking-[0.14em] text-[#1A1614] uppercase lg:gap-2.5 lg:text-sm">
          <span aria-hidden="true" className="size-[7px] rounded-full bg-[#FA7D54] lg:size-2" />
          Website transformations
        </p> */}
        <h2 className="font-heading text-[1.75rem] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-[#1A1614] lg:text-[3.25rem] lg:leading-[1.12]">
          See the dramatic improvements we&apos;ve made to our clients&apos; websites
        </h2>
      </div>
      {showPaging ? (
        <div className="hidden shrink-0 items-center gap-4 lg:flex">
          <span className="font-heading text-[15px] font-semibold text-[#6B615B]">
            {pageLabel}
          </span>
          <CycleButton label="Previous projects">
            <ArrowLeft className="size-5" aria-hidden="true" />
          </CycleButton>
          <CycleButton label="Next projects" filled>
            <ArrowRight className="size-5" aria-hidden="true" />
          </CycleButton>
        </div>
      ) : null}
    </div>
  );
}

function CycleButton({
  label,
  filled = false,
  children,
}: {
  label: string;
  filled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn(
        "grid size-[52px] place-items-center rounded-full transition-colors",
        filled
          ? "bg-[#1F1A17] text-[#FFF6F1]"
          : "border border-[#E3D3C9] text-[#1F1A17]"
      )}
    >
      {children}
    </button>
  );
}

function Toggle({
  showAfter,
  variant,
}: {
  showAfter: boolean;
  variant: "overlay" | "bar";
}) {
  return (
    <div className={toggleTrackClass(variant)}>
      <button
        type="button"
        aria-pressed={!showAfter}
        className={toggleButtonClass(!showAfter, "before", variant)}
      >
        Before
      </button>
      <button
        type="button"
        aria-pressed={showAfter}
        className={toggleButtonClass(showAfter, "after", variant)}
      >
        After
      </button>
    </div>
  );
}
