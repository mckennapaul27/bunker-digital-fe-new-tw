"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { TestimonialComponent } from "@/lib/storyblok-types";
import TestimonialsView, {
  quoteIsLong,
  readMoreClassName,
} from "./shared";

const arrowClass =
  "grid size-[52px] cursor-pointer place-items-center rounded-[2px] motion-safe:transition-colors motion-safe:duration-200 disabled:cursor-default disabled:opacity-40";

export default function TestimonialsDynamic({
  testimonials,
  overline,
  heading,
}: {
  testimonials: TestimonialComponent[];
  overline: string;
  heading: string;
}) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(testimonials.length <= 3);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;

    const update = () => {
      setAtStart(scroller.scrollLeft <= 2);
      setAtEnd(
        scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth - 2,
      );
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      scroller.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [testimonials.length]);

  function scrollByCard(direction: 1 | -1) {
    const scroller = scrollerRef.current;
    const card = scroller?.querySelector<HTMLElement>("[data-testimonial-card]");
    if (!scroller || !card) return;
    const gap = Number.parseFloat(getComputedStyle(scroller).columnGap) || 0;
    scroller.scrollBy({
      left: direction * (card.offsetWidth + gap),
      behavior: "smooth",
    });
  }

  return (
    <TestimonialsView
      overline={overline}
      heading={heading}
      testimonials={testimonials}
      expandedIds={expandedIds}
      scrollerRef={scrollerRef}
      previous={
        <button
          type="button"
          aria-label="Previous reviews"
          disabled={atStart}
          onClick={() => scrollByCard(-1)}
          className={`${arrowClass} border border-[#E3D3C9] text-[#1A1614] hover:border-[#FA7D54] hover:bg-[#FFF6F1] disabled:hover:border-[#E3D3C9] disabled:hover:bg-transparent`}
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
      }
      next={
        <button
          type="button"
          aria-label="Next reviews"
          disabled={atEnd}
          onClick={() => scrollByCard(1)}
          className={`${arrowClass} bg-[#1F1A17] text-[#FFF6F1] hover:bg-[#E2643A] disabled:hover:bg-[#1F1A17]`}
        >
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      }
      readMoreFor={(testimonial) => {
        const quote = testimonial.testimonial || "";
        if (!quoteIsLong(quote)) return null;
        const open = !!expandedIds[testimonial._uid];
        return (
          <button
            type="button"
            className={readMoreClassName()}
            aria-expanded={open}
            onClick={() =>
              setExpandedIds((current) => ({
                ...current,
                [testimonial._uid]: !current[testimonial._uid],
              }))
            }
          >
            {open ? "Show less" : "Read more"}
          </button>
        );
      }}
    />
  );
}
