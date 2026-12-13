type RichNode = {
  type?: string;
  text?: string;
  content?: RichNode[];
};

function plainText(node?: RichNode): string {
  if (!node) return "";
  if (node.text) return node.text;
  return (node.content ?? []).map((child) => plainText(child)).join("");
}

/** Pull list-item text out of a Storyblok rich-text document. */
export function richTextListItems(content: unknown): string[] {
  const doc = content as { content?: RichNode[] } | null;
  if (!doc || !Array.isArray(doc.content)) return [];

  const items: string[] = [];
  const walk = (node: RichNode) => {
    if (node.type === "list_item" || node.type === "listItem") {
      const text = plainText(node).replace(/\s+/g, " ").trim();
      if (text) items.push(text);
      return;
    }
    node.content?.forEach(walk);
  };

  doc.content.forEach(walk);
  return items;
}
