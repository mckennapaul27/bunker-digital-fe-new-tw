"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { HomeServicesGridComponent } from "@/lib/storyblok-types";
import ServicesGridStatic from "./services-grid-static";

interface ServicesGridProps {
  data: HomeServicesGridComponent;
}

export default function ServicesGrid({ data }: ServicesGridProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const ServicesGridDynamic = dynamic(() => import("./services-grid-dynamic"), {
    loading: () => <ServicesGridStatic data={data} />,
    ssr: false,
  });

  if (!isMounted) {
    return <ServicesGridStatic data={data} />;
  }

  return <ServicesGridDynamic data={data} />;
}
