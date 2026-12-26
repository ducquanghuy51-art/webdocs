// Phần dùng chung của các template lý thuyết: khối phát biểu được nhấn, nhãn phần và danh sách mục có số.
// Không đóng hộp trong hộp: mỗi mục có nhiều nhất một nền nhấn, các phần còn lại tách bằng khoảng trắng và đường kẻ.
import type { ContentEntry, ReasoningEntry } from "@webdocs/domain-visuals/contracts";
import type { ReactNode } from "react";

import { BookRichMathText } from "../../../primitives/typography/index.ts";
import { BookText } from "../shared/book-template-text.tsx";

const ROOT = '[data-block="book-section"]';

// Chrome không giữ được tiêu đề đi cùng nội dung trong khung flex khi in, nên bản in của nhóm này xếp khối thường.
const PRINTED = ["intuition-analogy", "key-takeaway-quote", "theorem-proof", "theorem-corollary-edge", "property-axioms"]
  .map((purpose) => `[data-book-section-purpose="${purpose}"]`)
  .join(", ");

const CSS = `
/* Công thức trong dòng xuống dòng nguyên khối; chỉ ngắt bên trong khi dài hơn cả cột. */
${ROOT} [data-part="section-inner"] .katex:not(.katex-display > .katex) { display: inline-block; max-width: 100%; }
${ROOT} [data-part="theory-band"] {
  padding: var(--theme-space-16);
  background: var(--theme-accent-soft);
  border-radius: var(--theme-radius-md);
  break-inside: avoid;
}
${ROOT} [data-part="theory-aside"] {
  border-left: 3px var(--theme-border-style) var(--theme-border-strong);
  padding-left: var(--theme-space-16);
  break-inside: avoid;
}
${ROOT} [data-part="theory-label"] {
  color: var(--theme-text-secondary);
  font-size: max(0.74em, 12px);
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.5;
  text-transform: uppercase;
  margin-bottom: var(--theme-space-4);
  break-after: avoid;
}
${ROOT} [data-part="theory-heading"] { font-weight: 700; overflow-wrap: break-word; }
${ROOT} [data-part="theory-items"] { margin: 0; padding: 0; list-style: none; }
${ROOT} [data-part="theory-items"] > li {
  display: grid;
  grid-template-columns: 2em minmax(0, 1fr);
  margin: 0;
  padding-block: var(--theme-space-8);
  break-inside: avoid;
}
${ROOT} [data-part="theory-items"] > li + li { border-top: 1px var(--theme-border-style) var(--theme-border); }
${ROOT} [data-part="theory-index"] { color: var(--theme-accent); font-weight: 700; font-variant-numeric: tabular-nums; }
${ROOT} [data-part="theory-items"] > li[data-emphasis] [data-part="theory-item"] {
  border-left: 3px solid var(--theme-accent);
  padding-left: var(--theme-space-12);
}
${ROOT} [data-part="theory-item"] { display: flex; flex-direction: column; gap: var(--theme-space-4); min-width: 0; }
${ROOT} [data-part="theory-conditions"] { margin: 0; padding-left: 1.2em; }
${ROOT} [data-part="theory-conditions"] > li { margin: 0 0 var(--theme-space-4); }
${ROOT} [data-part="section-content"] .katex-display { margin: var(--theme-space-4) 0; }
@media print {
  ${ROOT}:is(${PRINTED}) :is([data-layout="shell"], [data-part="section-header"], [data-part="section-content"], [data-part="section-footer"]) { display: block !important; }
  ${ROOT}:is(${PRINTED}) :is([data-part="section-header"], [data-part="section-content"]) > * { margin-bottom: var(--theme-space-12) !important; }
  ${ROOT}:is(${PRINTED}) [data-part="section-header"] { break-inside: avoid; break-after: avoid; }
}
`;

export const BookTheoryStyles = () => (
  <style href="mdx-books-template-theory" precedence="mdx-books">
    {CSS}
  </style>
);

/** Đoạn chữ có thể chứa công thức đứng riêng `$$…$$`; công thức rộng tự thu cỡ theo cột. */
export function TheoryText({ text }: { text: string }) {
  return <BookRichMathText content={text} style={{ lineHeight: "inherit" }} />;
}

export function TheoryLabel({ children }: { children: ReactNode }) {
  return <div data-part="theory-label">{children}</div>;
}

/** Một mục viết gọn bằng chuỗi hoặc đủ tiêu đề, công thức, lời giải thích. */
export function TheoryEntry({ entry }: { entry: ContentEntry | ReasoningEntry }) {
  const item: { title?: string; latex?: string; detail?: string } = typeof entry === "string" ? { detail: entry } : entry;
  return (
    <div data-part="theory-item">
      {item.title ? (
        <div data-part="theory-heading">
          <BookText text={item.title} />
        </div>
      ) : null}
      {item.latex ? <TheoryText text={`$$${item.latex}$$`} /> : null}
      {item.detail ? <TheoryText text={item.detail} /> : null}
    </div>
  );
}

/** Danh sách đánh số; chỉ một mục thì bỏ số. */
export function TheoryItems({ items }: { items: ReadonlyArray<ContentEntry | ReasoningEntry> }) {
  if (items.length === 1) return <TheoryEntry entry={items[0]!} />;
  return (
    <ol data-part="theory-items">
      {items.map((entry, index) => (
        <li key={index} data-emphasis={typeof entry !== "string" && entry.emphasis ? "" : undefined}>
          <span data-part="theory-index" data-text-role="label">
            {index + 1}.
          </span>
          <TheoryEntry entry={entry} />
        </li>
      ))}
    </ol>
  );
}
