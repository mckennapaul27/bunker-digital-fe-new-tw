import type { CaseStudyHeading } from "@/lib/case-study-document";
import { ContentsNav } from "./contents-shared";

export default function ContentsStatic({
  headings,
}: {
  headings: CaseStudyHeading[];
}) {
  if (headings.length === 0) return null;

  return (
    <ContentsNav
      headings={headings}
      activeId={headings[0]?.id}
      mobileOpen
    />
  );
}
