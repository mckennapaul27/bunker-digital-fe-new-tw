import type { TestimonialComponent } from "@/lib/storyblok-types";
import {
  quoteIsLong,
  readMoreClassName,
  TestimonialGrid,
} from "./shared";

export default function TestimonialsGridStatic({
  testimonials,
}: {
  testimonials: TestimonialComponent[];
}) {
  return (
    <TestimonialGrid
      testimonials={testimonials}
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
