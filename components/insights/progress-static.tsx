import type { CaseStudyHeading } from "@/lib/case-study-document";
import { readingProgress } from "@/lib/insight-document";

export default function ReadingProgressStatic({
  headings,
}: {
  headings: CaseStudyHeading[];
}) {
  if (headings.length === 0) return null;
  const progress = readingProgress(headings, headings[0]?.id);

  return (
    <div className="sticky top-0 z-40 h-[3px] bg-[#F0E2D9] lg:hidden">
      <div className="h-full bg-[#FA7D54]" style={{ width: `${progress}%` }} />
    </div>
  );
}
