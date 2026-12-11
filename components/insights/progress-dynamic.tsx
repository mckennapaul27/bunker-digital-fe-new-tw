"use client";

import { useEffect, useState } from "react";
import type { CaseStudyHeading } from "@/lib/case-study-document";
import { readingProgress } from "@/lib/insight-document";

export default function ReadingProgressDynamic({
  headings,
}: {
  headings: CaseStudyHeading[];
}) {
  const [activeId, setActiveId] = useState(headings[0]?.id);

  useEffect(() => {
    const update = () => {
      const marker = 128;
      let current = headings[0]?.id;
      for (const heading of headings) {
        const element = document.getElementById(heading.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= marker) current = heading.id;
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [headings]);

  if (headings.length === 0) return null;
  const progress = readingProgress(headings, activeId);

  return (
    <div className="sticky top-0 z-40 h-[3px] bg-[#F0E2D9] lg:hidden">
      <div
        className="h-full bg-[#FA7D54] transition-[width] duration-300"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}
