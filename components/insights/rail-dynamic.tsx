"use client";

import { useEffect, useState } from "react";
import type { CaseStudyHeading } from "@/lib/case-study-document";
import CopyLink from "./copy-link";
import { shareItemClass } from "./share-links";
import { InsightRail } from "./rail-shared";

export default function InsightRailDynamic({
  headings,
  shareUrl,
  shareTitle,
}: {
  headings: CaseStudyHeading[];
  shareUrl: string;
  shareTitle: string;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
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

  return (
    <InsightRail
      headings={headings}
      activeId={activeId}
      mobileOpen={mobileOpen}
      shareUrl={shareUrl}
      shareTitle={shareTitle}
      copy={<CopyLink url={shareUrl} className={shareItemClass("row")} />}
      onToggleMobile={() => setMobileOpen((open) => !open)}
      onSelect={(id) => {
        setActiveId(id);
        setMobileOpen(false);
        const element = document.getElementById(id);
        if (!element) return;
        const reduce = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        element.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "start",
        });
        window.history.replaceState(null, "", `#${id}`);
      }}
    />
  );
}
