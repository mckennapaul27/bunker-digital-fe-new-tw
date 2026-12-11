"use client";

import { useEffect, useState } from "react";
import type { CaseStudyHeading } from "@/lib/case-study-document";
import { ContentsNav } from "./contents-shared";

export default function ContentsDynamic({
  headings,
}: {
  headings: CaseStudyHeading[];
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState(headings[0]?.id);

  useEffect(() => {
    const elements = headings
      .map((heading) => document.getElementById(heading.id))
      .filter((element): element is HTMLElement => element !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const next = visible[0]?.target.id;
        if (next) setActiveId(next);
      },
      { rootMargin: "-96px 0px -55% 0px", threshold: 0 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <ContentsNav
      headings={headings}
      activeId={activeId}
      mobileOpen={mobileOpen}
      onToggleMobile={() => setMobileOpen((open) => !open)}
      onSelect={(id) => {
        setActiveId(id);
        setMobileOpen(false);
        const element = document.getElementById(id);
        if (!element) return;
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        element.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
        window.history.replaceState(null, "", `#${id}`);
      }}
    />
  );
}
