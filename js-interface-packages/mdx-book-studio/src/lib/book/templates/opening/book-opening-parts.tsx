// Phần chung của bốn template mở đầu: kiểu riêng của nhóm và cách vẽ một mục nội dung.
// Mỗi template chỉ có một mảng nền nhấn (data-part="opening-focus"), đặt đúng vào điểm nhấn của hồ sơ.
import type { ContentEntry } from "@webdocs/domain-visuals/contracts";

import { BookText } from "../shared/book-template-text.tsx";

const ROOT = '[data-block="book-section"]';

const CSS = `
${ROOT} [data-part="opening-focus"] {
  padding: var(--theme-space-16);
  background: var(--theme-accent-soft);
  border-radius: var(--theme-radius-md);
  break-inside: avoid;
}
${ROOT} [data-part="opening-kicker"] { margin-bottom: var(--theme-space-8); font-size: max(0.8em, 12px); font-weight: 700; }
${ROOT} [data-part="opening-meta"] {
  display: flex;
  flex-wrap: wrap;
  gap: var(--theme-space-4) var(--theme-space-24);
  color: var(--theme-text-secondary);
  font-size: max(0.84em, 13px);
  line-height: 1.5;
}
${ROOT} [data-part="opening-meta"] > :first-child { color: var(--theme-text-primary); font-weight: 700; }
${ROOT} [data-part="opening-list"] { display: flex; flex-direction: column; margin: 0; padding: 0; list-style: none; }
${ROOT} [data-part="opening-list"] > li {
  display: grid;
  grid-template-columns: minmax(2em, auto) minmax(0, 1fr) auto;
  column-gap: var(--theme-space-12);
  align-items: baseline;
  margin: 0;
  padding: var(--theme-space-8) 0;
  break-inside: avoid;
}
${ROOT} [data-part="opening-mark"] {
  font-family: var(--theme-font-display);
  font-weight: var(--theme-font-display-weight);
  font-variant-numeric: tabular-nums;
}
${ROOT} [data-part="opening-entry"] { min-width: 0; overflow-wrap: break-word; }
${ROOT} [data-part="opening-entry"] > strong { display: block; }
${ROOT} [data-part="opening-detail"] { display: block; color: var(--theme-text-secondary); font-size: max(0.88em, 12px); }
${ROOT} [data-part="opening-time"] { font-size: max(0.84em, 12px); font-variant-numeric: tabular-nums; white-space: nowrap; }

/* Lộ trình: đường kẻ ngăn các chặng; chặng được nhấn mang mảng nền duy nhất. */
${ROOT} [data-part="opening-list"][data-ruled] > li { padding-inline: var(--theme-space-12); }
${ROOT} [data-part="opening-list"][data-ruled] > li + li { border-top: 1px var(--theme-border-style) var(--theme-border); }
${ROOT} [data-part="opening-list"] > li[data-emphasis] { background: var(--theme-accent-soft); border-radius: var(--theme-radius-md); }
${ROOT} [data-part="opening-list"] > li[data-emphasis],
${ROOT} [data-part="opening-list"] > li[data-emphasis] + li { border-top-color: transparent; }

${ROOT} [data-part="divider-row"] { display: flex; flex-wrap: wrap; align-items: center; gap: var(--theme-space-16) var(--theme-space-24); }
${ROOT} [data-part="divider-number"] {
  min-width: 2.4em;
  text-align: center;
  font-family: var(--theme-font-display);
  font-size: 2.8em;
  font-weight: var(--theme-font-display-weight);
  font-variant-numeric: tabular-nums;
  line-height: 1.15;
}
${ROOT} [data-part="divider-lead"] { flex: 1 1 14em; min-width: 0; }

${ROOT} [data-part="hook-question"] {
  font-family: var(--theme-font-display);
  font-size: 1.22em;
  font-weight: var(--theme-font-display-weight);
  line-height: 1.45;
}
${ROOT} [data-part="hook-statistic"] { display: flex; flex-wrap: wrap; align-items: center; gap: var(--theme-space-8) var(--theme-space-24); break-inside: avoid; }
${ROOT} [data-part="hook-value"] {
  font-family: var(--theme-font-display);
  font-size: 2.1em;
  font-weight: var(--theme-font-display-weight);
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
}
${ROOT} [data-part="hook-unit"] { font-size: 0.5em; }
${ROOT} [data-part="hook-note"] { flex: 1 1 12em; min-width: 0; }
`;

/** React gộp các thẻ cùng `href` thành một, nên nhiều mục trên một trang vẫn chỉ có một bản kiểu. */
export const BookOpeningStyles = () => (
  <style href="mdx-books-template-opening" precedence="mdx-books">
    {CSS}
  </style>
);

/** Mục viết bằng một chuỗi, hoặc có tên và lời diễn giải. */
export function BookEntry({ entry }: { entry: ContentEntry }) {
  if (typeof entry === "string") return <BookText text={entry} />;
  const { title, detail } = entry;
  return (
    <>
      {title ? detail ? <strong><BookText text={title} /></strong> : <BookText text={title} /> : null}
      {detail ? (
        <span data-part={title ? "opening-detail" : undefined}>
          <BookText text={detail} />
        </span>
      ) : null}
    </>
  );
}
