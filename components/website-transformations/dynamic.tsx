"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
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

export default function TransformationsDynamic({
  pairs,
}: {
  pairs: BeforeAfterPairComponent[];
}) {
  const projects = projectsFrom(pairs);
  const pages = pageCount(projects.length);
  const [page, setPage] = useState(0);
  const [after, setAfter] = useState<Record<string, boolean>>({});
  const [activeDot, setActiveDot] = useState(0);
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;

    const update = () => {
      const cards = [...row.children] as HTMLElement[];
      let closest = 0;
      let distance = Number.POSITIVE_INFINITY;
      cards.forEach((card, index) => {
        const delta = Math.abs(card.offsetLeft - row.scrollLeft);
        if (delta < distance) {
          distance = delta;
          closest = index;
        }
      });
      setActiveDot(closest);
    };

    update();
    row.addEventListener("scroll", update, { passive: true });
    return () => row.removeEventListener("scroll", update);
  }, [projects.length]);

  if (projects.length === 0) return null;

  const pageProjects = projects.slice(page * 2, page * 2 + 2);

  const scrollToCard = (index: number) => {
    const row = rowRef.current;
    const card = row?.children[index] as HTMLElement | undefined;
    if (!row || !card) return;
    row.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  return (
    <section className="relative z-50 bg-white py-16 lg:py-20 xl:py-28">
      <div className="container mx-auto flex flex-col gap-7 px-6 lg:gap-14 xl:px-12">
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
          {pages > 1 ? (
            <div className="hidden shrink-0 items-center gap-4 lg:flex">
              <span className="font-heading text-[15px] font-semibold text-[#6B615B]">
                {page + 1} / {pages}
              </span>
              <CycleButton
                label="Previous projects"
                onClick={() => setPage((current) => (current - 1 + pages) % pages)}
              >
                <ArrowLeft className="size-5" aria-hidden="true" />
              </CycleButton>
              <CycleButton
                label="Next projects"
                filled
                onClick={() => setPage((current) => (current + 1) % pages)}
              >
                <ArrowRight className="size-5" aria-hidden="true" />
              </CycleButton>
            </div>
          ) : null}
        </div>

        <div className="hidden items-stretch gap-8 lg:grid lg:grid-cols-2">
          {pageProjects.map((project) => (
            <TransformationCard
              key={project.id}
              project={project}
              showAfter={Boolean(after[project.id])}
              variant="desktop"
              toggle={
                <Toggle
                  showAfter={Boolean(after[project.id])}
                  variant="overlay"
                  onChange={(value) =>
                    setAfter((current) => ({ ...current, [project.id]: value }))
                  }
                />
              }
            />
          ))}
        </div>

        <div className="lg:hidden">
          <div
            ref={rowRef}
            className="relative -mx-6 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-6 px-6 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {projects.map((project) => (
              <TransformationCard
                key={project.id}
                project={project}
                showAfter={Boolean(after[project.id])}
                variant="mobile"
                toggle={
                  <Toggle
                    showAfter={Boolean(after[project.id])}
                    variant="bar"
                    onChange={(value) =>
                      setAfter((current) => ({ ...current, [project.id]: value }))
                    }
                  />
                }
              />
            ))}
          </div>
          <div className="mt-7 flex items-center justify-center gap-1.5">
            {projects.map((project, index) => (
              <button
                key={project.id}
                type="button"
                aria-label={`Show ${project.title}`}
                onClick={() => scrollToCard(index)}
                className={cn(
                  "h-1.5 rounded-full bg-[#1F1A17] motion-safe:transition-all motion-safe:duration-300",
                  index === activeDot ? "w-6 opacity-100" : "w-1.5 opacity-25"
                )}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CycleButton({
  label,
  filled = false,
  onClick,
  children,
}: {
  label: string;
  filled?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={cn(
        "grid size-[52px] place-items-center rounded-full transition-colors",
        filled
          ? "bg-[#1F1A17] text-[#FFF6F1] hover:bg-[#E2643A]"
          : "border border-[#E3D3C9] text-[#1F1A17] hover:border-[#FA7D54] hover:bg-[#FFF6F1]"
      )}
    >
      {children}
    </button>
  );
}

function Toggle({
  showAfter,
  variant,
  onChange,
}: {
  showAfter: boolean;
  variant: "overlay" | "bar";
  onChange: (showAfter: boolean) => void;
}) {
  return (
    <div className={toggleTrackClass(variant)} role="group" aria-label="Before or after">
      <button
        type="button"
        aria-pressed={!showAfter}
        onClick={() => onChange(false)}
        className={toggleButtonClass(!showAfter, "before", variant)}
      >
        Before
      </button>
      <button
        type="button"
        aria-pressed={showAfter}
        onClick={() => onChange(true)}
        className={toggleButtonClass(showAfter, "after", variant)}
      >
        After
      </button>
    </div>
  );
}
