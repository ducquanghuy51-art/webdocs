// Chữ thuần của một chuỗi nút trong dòng (để làm thuộc tính `title`, `aria-label`).
import type { InlineNode } from "../../../schema/document.ts";

export function plainText(nodes: readonly InlineNode[] | undefined): string {
  if (!nodes) return "";
  let out = "";
  for (const node of nodes) {
    if (node.type === "text" || node.type === "inlineCode") out += node.value;
    else if (node.type === "emphasis" || node.type === "strong" || node.type === "link") out += plainText(node.children);
    else if (node.type === "ref") out += node.text;
    else out += " ";
  }
  return out.replace(/\s+/g, " ").trim();
}