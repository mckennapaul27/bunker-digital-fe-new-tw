import TestimonialsWrapper from "./wrapper";
import { getTestimonials } from "@/lib/storyblok";
import type {
  TestimonialComponent,
  StoryblokComponent,
} from "@/lib/storyblok-types";

interface TestimonialsProps {
  heading?: string;
  subheading?: string;
}

export default async function Testimonials(props: TestimonialsProps = {}) {
  const { heading, subheading } = props;
  const testimonialsData = await getTestimonials();

  const testimonials =
    testimonialsData?.content?.blocks
      ?.filter(
        (item: StoryblokComponent): item is TestimonialComponent =>
          item.component === "testimonial",
      )
      .slice(0, 5) || [];

  return (
    <TestimonialsWrapper
      testimonials={testimonials}
      overline={heading || "Client Testimonials"}
      heading={
        subheading ||
        "We have a 5 star reputation on Bark and Google with over 30+ verified hires on Bark"
      }
    />
  );
}
