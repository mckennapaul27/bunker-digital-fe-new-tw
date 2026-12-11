import type { CaseStudyHeading } from "@/lib/case-study-document";
import { InsightRail } from "./rail-shared";

export default function InsightRailStatic({
  headings,
  shareUrl,
  shareTitle,
}: {
  headings: CaseStudyHeading[];
  shareUrl: string;
  shareTitle: string;
}) {
  return (
    <InsightRail
      headings={headings}
      activeId={headings[0]?.id}
      mobileOpen
      shareUrl={shareUrl}
      shareTitle={shareTitle}
    />
  );
}
