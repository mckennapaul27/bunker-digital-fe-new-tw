"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { CaseStudyHeading } from "@/lib/case-study-document";
import ReadingProgressStatic from "./progress-static";

export default function ReadingProgress({
  headings,
}: {
  headings: CaseStudyHeading[];
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const ProgressDynamic = dynamic(() => import("./progress-dynamic"), {
    loading: () => <ReadingProgressStatic headings={headings} />,
    ssr: false,
  });

  if (!isMounted) {
    return <ReadingProgressStatic headings={headings} />;
  }

  return <ProgressDynamic headings={headings} />;
}
