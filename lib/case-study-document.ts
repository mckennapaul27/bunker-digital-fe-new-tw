export type CaseStudyHeading = {
  id: string;
  label: string;
};

function plainText(node: unknown): string {
  if (!node || typeof node !== "object") return "";
  const record = node as { type?: string; text?: string; content?: unknown[] };
  if (record.type === "text") return record.text || "";
  if (!Array.isArray(record.content)) return "";
  return record.content.map((child) => plainText(child)).join("");
}

function slugifyHeading(text: string) {
  const base = text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "section";
}

export function caseStudyHeadings(doc: unknown): CaseStudyHeading[] {
  const headings: CaseStudyHeading[] = [];
  const seen = new Map<string, number>();

  const walk = (node: unknown) => {
    if (!node || typeof node !== "object") return;
    const record = node as {
      type?: string;
      attrs?: { level?: number };
      content?: unknown[];
    };
    if (record.type === "heading" && (record.attrs?.level || 2) === 2) {
      const label = plainText(record).replace(/\s+/g, " ").trim();
      if (label) {
        const base = slugifyHeading(label);
        const count = seen.get(base) || 0;
        seen.set(base, count + 1);
        headings.push({
          id: count === 0 ? base : `${base}-${count + 1}`,
          label,
        });
      }
    }
    record.content?.forEach(walk);
  };

  walk(doc);
  return headings;
}

export function stripWrappingQuotes(value: string) {
  const trimmed = value.trim();
  const pairs = [
    ['"', '"'],
    ["“", "”"],
    ["“", "“"],
    ["'", "'"],
  ];

  for (const [open, close] of pairs) {
    if (
      trimmed.startsWith(open) &&
      trimmed.endsWith(close) &&
      trimmed.length > open.length + close.length
    ) {
      return trimmed.slice(open.length, -close.length).trim();
    }
  }

  return trimmed;
}
