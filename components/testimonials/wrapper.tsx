"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { TestimonialComponent } from "@/lib/storyblok-types";
import TestimonialsStatic from "./static";

export default function TestimonialsWrapper({
  testimonials,
  overline,
  heading,
}: {
  testimonials: TestimonialComponent[];
  overline: string;
  heading: string;
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const TestimonialsDynamic = dynamic(() => import("./dynamic"), {
    loading: () => (
      <TestimonialsStatic
        testimonials={testimonials}
        overline={overline}
        heading={heading}
      />
    ),
    ssr: false,
  });

  if (!isMounted) {
    return (
      <TestimonialsStatic
        testimonials={testimonials}
        overline={overline}
        heading={heading}
      />
    );
  }

  return (
    <TestimonialsDynamic
      testimonials={testimonials}
      overline={overline}
      heading={heading}
    />
  );
}
