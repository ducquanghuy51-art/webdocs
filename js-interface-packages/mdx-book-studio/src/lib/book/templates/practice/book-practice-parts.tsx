// Phần chung của nhóm Luyện tập: kiểu của danh sách và chuỗi bước. Phần khung lấy ở `../shared`.
import type { ReasoningEntry } from "@webdocs/domain-visuals/contracts";

import { BookDisplayFormula, BookText } from "../shared/book-template-text.tsx";

const ROOT = '[data-block="book-section"] [data-part="section-content"]';
const SECTION = (id: string) => `:root section[data-block="book-section"][data-book-section-purpose="${id}"]`;

const CSS = `
/* Danh sách dài được ngắt trang giữa hai mục; khung chung mặc định giữ nguyên cả mục. */
${["step-derivation", "code-walkthrough", "worked-example", "summary-checklist", "closing-qa", "system-architecture"].map(SECTION).join(",\n")} { break-inside: auto !important; }

${ROOT} [data-part="practice-list"] { margin: 0; padding: 0; list-style: none; }
${ROOT} [data-part="practice-item"] { display: grid; grid-template-columns: 2.2em minmax(0, 1fr); column-gap: var(--theme-space-8); margin: 0; padding: var(--theme-space-12) 0; overflow-wrap: anywhere; break-inside: avoid; }
${ROOT} [data-part="practice-item"] + [data-part="practice-item"] { border-top: 1px var(--theme-border-style) var(--theme-border); }
${ROOT} [data-part="practice-marker"] { color: var(--theme-text-secondary); font-weight: 700; font-size: max(0.86em, 12px); font-variant-numeric: tabular-nums; line-height: 1.9; }
${ROOT} [data-part="practice-body"] { display: flex; flex-direction: column; gap: var(--theme-space-4); min-width: 0; }
${ROOT} [data-part="item-head"] { font-weight: 700; }
${ROOT} [data-part="item-note"] { color: var(--theme-text-secondary); font-size: max(0.86em, 12px); line-height: 1.55; }
${ROOT} [data-part="practice-item"][data-emphasis] { background: var(--theme-accent-soft); padding-inline: var(--theme-space-8); border-radius: var(--theme-radius-md); }
/* Công thức trong một bước không có mảng nền riêng: điểm nhấn của mục chỉ có một. */
${ROOT} [data-part="practice-list"] [data-part="formula-band"] { padding: 0; background: none; }
${ROOT} [data-part="practice-list"] [data-part="formula-fit"] .katex-display > .katex { font-size: 1.1em; }
${ROOT} [data-part="practice-list"] [data-part="formula-fit"][style*="--formula-em"] .katex-display > .katex { font-size: max(0.75em, min(1.1em, calc(100cqw / var(--formula-em)))); }

/* Cột đọc hẹp: cột số thu lại để công thức và chữ có thêm chỗ. */
@container bk-section (max-width: 26em) {
  ${ROOT} [data-part="practice-item"] { grid-template-columns: 1.4em minmax(0, 1fr); column-gap: var(--theme-space-4); }
  ${ROOT} [data-part="practice-item"][data-emphasis] { padding-inline: var(--theme-space-4); }
}
`;

export const BookPracticeStyles = () => (
  <style href="mdx-books-practice" precedence="mdx-books">
    {CSS}
  </style>
);

/** Các bước lập luận, đánh số theo thứ tự. Bước viết bằng chuỗi là một câu giải thích. */
export function BookReasoningList({ steps }: { steps: readonly ReasoningEntry[] }) {
  return (
    <ol data-part="practice-list">
      {steps.map((entry, index) => {
        const step = typeof entry === "string" ? { detail: entry, title: undefined, latex: undefined, emphasis: false } : entry;
        return (
          <li key={index} data-part="practice-item" data-emphasis={step.emphasis || undefined}>
            <span data-part="practice-marker">{index + 1}.</span>
            <div data-part="practice-body">
              {step.title ? (
                <div data-part="item-head">
                  <BookText text={step.title} />
                </div>
              ) : null}
              {step.detail ? (
                <div>
                  <BookText text={step.detail} />
                </div>
              ) : null}
              {step.latex ? <BookDisplayFormula latex={step.latex} /> : null}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
