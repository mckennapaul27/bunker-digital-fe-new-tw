"use client";

import { useState } from "react";
import type { HomeServicesGridComponent } from "@/lib/storyblok-types";
import ServicesGridView from "./services-grid-view";

export default function ServicesGridDynamic({
  data,
}: {
  data: HomeServicesGridComponent;
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <ServicesGridView
      data={data}
      activeIndex={activeIndex}
      onSelect={setActiveIndex}
    />
  );
}
