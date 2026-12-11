"use client";

import { useEffect, useState } from "react";
import type { LegalSection } from "@/lib/legal-document";
import { LegalContents } from "./contents-shared";

export default function LegalContentsDynamic({
  sections,
  email,
}: {
  sections: LegalSection[];
  email: { value: string; href: string };
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState(sections[0]?.id);

  useEffect(() => {
    const update = () => {
      let current = sections[0]?.id;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (!element) continue;
        if (element.getBoundingClientRect().top <= 128) current = section.id;
      }
      setActiveId(current);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [sections]);

  return (
    <LegalContents
      sections={sections}
      activeId={activeId}
      mobileOpen={mobileOpen}
      email={email}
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
