"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import type { CaseStudyHeading } from "@/lib/case-study-document";
import InsightRailStatic from "./rail-static";

export default function InsightRail({
  headings,
  shareUrl,
  shareTitle,
}: {
  headings: CaseStudyHeading[];
  shareUrl: string;
  shareTitle: string;
}) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const RailDynamic = dynamic(() => import("./rail-dynamic"), {
    loading: () => (
      <InsightRailStatic
        headings={headings}
        shareUrl={shareUrl}
        shareTitle={shareTitle}
      />
    ),
    ssr: false,
  });

  if (!isMounted) {
    return (
      <InsightRailStatic
        headings={headings}
        shareUrl={shareUrl}
        shareTitle={shareTitle}
      />
    );
  }

  return (
    <RailDynamic
      headings={headings}
      shareUrl={shareUrl}
      shareTitle={shareTitle}
    />
  );
}
