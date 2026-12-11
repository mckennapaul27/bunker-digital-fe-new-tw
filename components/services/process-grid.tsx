"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { ProcessGridComponent } from "@/lib/storyblok-types";
import ProcessGridStatic from "./process-grid-static";

interface ProcessGridProps {
  data: ProcessGridComponent;
}

export default function ProcessGrid({ data }: ProcessGridProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const ProcessGridDynamic = dynamic(() => import("./process-grid-dynamic"), {
    loading: () => <ProcessGridStatic data={data} />,
    ssr: false,
  });

  if (!isMounted) {
    return <ProcessGridStatic data={data} />;
  }

  return <ProcessGridDynamic data={data} />;
}
