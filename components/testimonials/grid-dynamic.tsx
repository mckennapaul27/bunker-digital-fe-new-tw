"use client";

import { useState } from "react";
import type { TestimonialComponent } from "@/lib/storyblok-types";
import {
  quoteIsLong,
  readMoreClassName,
  TestimonialGrid,
} from "./shared";

export default function TestimonialsGridDynamic({
  testimonials,
}: {
  testimonials: TestimonialComponent[];
}) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  return (
    <TestimonialGrid
      testimonials={testimonials}
      expandedIds={expandedIds}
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
