"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { TestimonialComponent } from "@/lib/storyblok-types";
import TestimonialsGridStatic from "./grid-static";

export default function TestimonialsGridWrapper({
  testimonials,
}: {
  testimonials: TestimonialComponent[];
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const TestimonialsGridDynamic = dynamic(() => import("./grid-dynamic"), {
    loading: () => <TestimonialsGridStatic testimonials={testimonials} />,
    ssr: false,
  });

  if (!isMounted) {
    return <TestimonialsGridStatic testimonials={testimonials} />;
  }

  return <TestimonialsGridDynamic testimonials={testimonials} />;
}
