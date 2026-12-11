import { ArrowLeft, ArrowRight } from "lucide-react";
import type { TestimonialComponent } from "@/lib/storyblok-types";
import TestimonialsView, {
  quoteIsLong,
  readMoreClassName,
} from "./shared";

const arrowClass =
  "grid size-[52px] cursor-pointer place-items-center rounded-[2px] disabled:cursor-default disabled:opacity-40";

export default function TestimonialsStatic({
  testimonials,
  overline,
  heading,
}: {
  testimonials: TestimonialComponent[];
  overline: string;
  heading: string;
}) {
  const canAdvance = testimonials.length > 3;

  return (
    <TestimonialsView
      overline={overline}
      heading={heading}
      testimonials={testimonials}
      expandedIds={{}}
      previous={
        <button
          type="button"
          aria-label="Previous reviews"
          disabled
          className={`${arrowClass} border border-[#E3D3C9] text-[#1A1614]`}
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
        </button>
      }
      next={
        <button
          type="button"
          aria-label="Next reviews"
          disabled={!canAdvance}
          className={`${arrowClass} bg-[#1F1A17] text-[#FFF6F1] hover:bg-[#E2643A] disabled:hover:bg-[#1F1A17]`}
        >
          <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      }
      readMoreFor={(testimonial) =>
        quoteIsLong(testimonial.testimonial || "") ? (
          <button type="button" className={readMoreClassName()} aria-expanded={false}>
            Read more
          </button>
        ) : null
      }
    />
  );
}
