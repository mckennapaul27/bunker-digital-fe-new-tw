export type LegalRichNode = {
  type?: string;
  text?: string;
  attrs?: { level?: number; textAlign?: string | null };
  content?: LegalRichNode[];
  marks?: { type: string; attrs?: Record<string, unknown> }[];
};

export type LegalBlock =
  | { type: "rich"; node: LegalRichNode }
  | { type: "h3"; text: string; number: string }
  | { type: "contact" };

export type LegalSection = {
  id: string;
  title: string;
  number: string;
  blocks: LegalBlock[];
};

const NUMBERED = /^(\d+(?:\.\d+)*)[.)]?\s+([\s\S]+)$/;

function plain(node: LegalRichNode | undefined): string {
  if (!node) return "";
  if (node.type === "text") return node.text || "";
  if (node.type === "hard_break") return "\n";
  return (node.content || []).map((child) => plain(child)).join("");
}

function normalize(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function slugify(value: string) {
  const base = value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return base || "section";
}

function cleanTitle(value: string) {
  return value.replace(/[:\s]+$/g, "").trim();
}

function isMetaParagraph(value: string) {
  return /company number/i.test(value) && /last updated/i.test(value);
}

function extractUpdated(value: string) {
  const match = value.match(/last updated:?\s*(.+)$/i);
  if (!match) return null;
  return match[1].replace(/(\d+)(?:st|nd|rd|th)\b/i, "$1").trim();
}

function isContactList(node: LegalRichNode) {
  if (node.type !== "bullet_list" && node.type !== "ordered_list") return false;
  const items = (node.content || []).map((item) => plain(item).toLowerCase());
  if (items.length === 0) return false;
  return items.every((item) => /email|telephone|phone|whatsapp/.test(item));
}

function splitHeading(node: LegalRichNode) {
  if (node.type !== "paragraph") return null;
  const content = node.content || [];
  const first = content.find((child) => child.type === "text" && child.text?.trim());
  if (!first?.text || !first.marks?.some((mark) => mark.type === "bold")) return null;
  const match = normalize(first.text).match(NUMBERED);
  if (!match) return null;

  const after = content.slice(content.indexOf(first) + 1);
  let start = 0;
  while (after[start]?.type === "hard_break") start += 1;
  const restContent = after.slice(start);
  const rest = plain({ content: restContent }).trim()
    ? { type: "paragraph", content: restContent }
    : null;

  return {
    depth: match[1].includes(".") ? 3 : 2,
    title: cleanTitle(match[2]),
    rest,
  };
}

function sectionId(title: string, seen: Map<string, number>) {
  const base = slugify(title);
  const count = seen.get(base) || 0;
  seen.set(base, count + 1);
  return count === 0 ? base : `${base}-${count + 1}`;
}

export function formatLegalDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Europe/London",
  }).format(date);
}

export function parseLegalDocument(doc: LegalRichNode | null | undefined): {
  updated: string | null;
  sections: LegalSection[];
} {
  const blocks = doc?.content || [];
  const sections: LegalSection[] = [];
  const seen = new Map<string, number>();
  let updated: string | null = null;
  let current: LegalSection | null = null;

  const start = (title: string) => {
    current = {
      id: sectionId(title, seen),
      title,
      number: "",
      blocks: [],
    };
    sections.push(current);
    return current;
  };

  const ensure = () => current || start("Introduction");

  for (let index = 0; index < blocks.length; index += 1) {
    const node = blocks[index];
    const text = normalize(plain(node));

    if (node.type === "heading" && (node.attrs?.level || 2) <= 2) {
      const next = blocks[index + 1];
      if (
        sections.length === 0 &&
        next &&
        isMetaParagraph(normalize(plain(next)))
      ) {
        updated = extractUpdated(normalize(plain(next)));
        index += 1;
        continue;
      }
      const match = text.match(NUMBERED);
      start(cleanTitle(match ? match[2] : text));
      continue;
    }

    if (node.type === "paragraph" && sections.length === 0 && isMetaParagraph(text)) {
      updated = extractUpdated(text);
      continue;
    }

    const split = splitHeading(node);
    if (split?.depth === 2) {
      const section = start(split.title);
      if (split.rest) section.blocks.push({ type: "rich", node: split.rest });
      continue;
    }

    if (split?.depth === 3) {
      const section = ensure();
      const count =
        section.blocks.filter((block) => block.type === "h3").length + 1;
      section.blocks.push({ type: "h3", text: split.title, number: String(count) });
      if (split.rest) section.blocks.push({ type: "rich", node: split.rest });
      continue;
    }

    if (node.type === "heading" && node.attrs?.level === 3) {
      const section = ensure();
      const match = text.match(NUMBERED);
      const count =
        section.blocks.filter((block) => block.type === "h3").length + 1;
      section.blocks.push({
        type: "h3",
        text: cleanTitle(match ? match[2] : text),
        number: String(count),
      });
      continue;
    }

    if (!text && node.type === "paragraph") continue;

    if (isContactList(node)) {
      ensure().blocks.push({ type: "contact" });
      continue;
    }

    ensure().blocks.push({ type: "rich", node });
  }

  sections.forEach((section, index) => {
    const sectionNumber = index === 0 ? "" : String(index);
    section.number = sectionNumber;
    const subNumber = index === 0 ? "1" : sectionNumber;
    let sub = 0;
    section.blocks.forEach((block) => {
      if (block.type !== "h3") return;
      sub += 1;
      block.number = `${subNumber}.${sub}`;
    });
  });

  return { updated, sections };
}
