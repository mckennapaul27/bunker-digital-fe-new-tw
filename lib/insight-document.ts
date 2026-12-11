import type { CaseStudyHeading } from "@/lib/case-study-document";

export function insightCategory(value: unknown): string | undefined {
  if (Array.isArray(value)) {
    const first = value.find(
      (item) => typeof item === "string" && item.trim().length > 0,
    );
    return typeof first === "string" ? first : undefined;
  }
  if (typeof value === "string" && value.trim()) return value;
  return undefined;
}

function countWords(node: unknown): number {
  if (!node || typeof node !== "object") return 0;
  const record = node as { type?: string; text?: string; content?: unknown[] };
  const own =
    record.type === "text" && record.text
      ? record.text.trim().split(/\s+/).filter(Boolean).length
      : 0;
  if (!Array.isArray(record.content)) return own;
  return own + record.content.reduce<number>((sum, child) => sum + countWords(child), 0);
}

export function insightReadTime(docs: unknown[]) {
  const words = docs.reduce<number>((sum, doc) => sum + countWords(doc), 0);
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min read`;
}

export function readingProgress(
  headings: CaseStudyHeading[],
  activeId?: string,
) {
  if (headings.length === 0) return 0;
  const index = headings.findIndex((heading) => heading.id === activeId);
  const current = index < 0 ? 0 : index;
  return Math.round(((current + 1) / headings.length) * 100);
}

export function headingNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}
