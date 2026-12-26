// Phần riêng của nhóm Phân tích: CSS và đổi mục nội dung sang mục của sơ đồ. Khung chung ở `../shared`.
import type { ContentEntry, PrimitiveItem } from "@webdocs/domain-visuals/contracts";
import type { ReactNode } from "react";

/** Mục nội dung viết gọn là một chuỗi; chỉ có `detail` thì `detail` làm tên. */
export function toPrimitiveItem(entry: ContentEntry): PrimitiveItem {
  if (typeof entry === "string") return { title: entry };
  const { title, detail, badge, emphasis } = entry;
  return { title: title ?? detail ?? "", detail: title ? detail : undefined, badge, emphasis };
}

const ROOT = '[data-block="book-section"]';
const purpose = (id: string) => `${ROOT}[data-book-section-purpose="${id}"]`;

const ANALYSIS = `${ROOT}:is([data-book-section-purpose="split-comparison"], [data-book-section-purpose="pillar-grid"], [data-book-section-purpose="visual-spotlight"], [data-book-section-purpose="timeline-evolution"], [data-book-section-purpose="data-story-chart"], [data-book-section-purpose="process-framework"])`;

const CSS = `
/* Chữ nhỏ trong cột rộng dễ thành dòng quá 75 ký tự. */
${ANALYSIS} :is([data-part="section-subtitle"], [data-part="section-footer"] > div, [data-part="item-detail"]) { max-width: 29em; }
/* Bảng và lưới cần rộng hơn một cột chữ; chữ trong mỗi ô vẫn ngắn. */
${purpose("split-comparison")}:not([data-has-aside]),
${purpose("pillar-grid")}:not([data-has-aside]) { --bk-measure: 42em; }

${ROOT} [data-part="compare-table"] { width: 100%; margin: 0; table-layout: fixed; border-collapse: collapse; font-size: 0.92em; line-height: 1.5; overflow-wrap: break-word; }
${ROOT} [data-part="compare-table"] :is(th, td) { padding: var(--theme-space-8) var(--theme-space-12); text-align: left; vertical-align: top; }
${ROOT} [data-part="compare-table"] :is(th, td):first-child { padding-left: 0; }
${ROOT} [data-part="compare-table"] :is(th, td):last-child { padding-right: 0; }
${ROOT} [data-part="compare-table"] thead th { border-bottom: var(--theme-stroke-emphasis) solid var(--theme-accent); font-style: normal; vertical-align: bottom; }
${ROOT} [data-part="compare-table"] tbody tr { border-bottom: 1px var(--theme-border-style) var(--theme-border); break-inside: avoid; }
${ROOT} [data-part="compare-table"] tbody th { font-weight: 700; color: var(--theme-text-secondary); }
${ROOT} [data-part="compare-col-term"] { width: 26%; }
${ROOT} [data-part="compare-name"] { display: block; font-weight: 700; color: var(--theme-text-primary); }
${ROOT} [data-part="compare-note"] { display: block; margin-top: var(--theme-space-4); font-weight: 400; font-size: max(0.92em, 12px); color: var(--theme-text-secondary); }
${ROOT} [data-part="compare-side"] { display: none; font-size: max(0.88em, 12px); font-weight: 700; color: var(--theme-text-secondary); }

${ROOT} [data-part="pillar"] { display: flex; flex-direction: column; gap: var(--theme-space-8); height: 100%; border-top: var(--theme-stroke-emphasis) solid var(--theme-accent); padding-top: var(--theme-space-8); break-inside: avoid; }
${ROOT} [data-part="pillar-number"] { font-size: max(0.8em, 12px); font-weight: 700; font-variant-numeric: tabular-nums; color: var(--theme-text-secondary); }
${ROOT} [data-part="pillar-name"] { font-weight: 700; line-height: 1.4; }
${ROOT} [data-part="pillar-text"] { font-size: max(0.92em, 13px); line-height: 1.55; color: var(--theme-text-secondary); }
${ROOT} [data-part="pillar-metric"] { margin-top: auto; font-weight: 700; font-variant-numeric: tabular-nums; }

${ROOT} [data-part="analysis-figure"] { margin: 0; display: flex; flex-direction: column; align-items: center; gap: var(--theme-space-8); break-inside: avoid; }
${ROOT} [data-part="analysis-figure"] > [data-part="figure-art"] { display: flex; flex-direction: column; align-items: center; gap: var(--theme-space-12); width: 100%; min-width: 0; }
/* Hình vẽ ở cỡ tác giả chọn, được phóng tới 26em cho dễ đọc và thu lại khi cột hẹp. */
${ROOT} [data-part="analysis-figure"] svg:not(.katex svg) { width: 100%; max-width: 26em; height: auto; }
${ROOT} [data-part="figure-note"] { max-width: 29em; color: var(--theme-text-secondary); font-size: max(0.92em, 13px); line-height: 1.55; text-align: center; text-wrap: balance; }
${ROOT} [data-part="insight-band"] { padding: var(--theme-space-16); border-radius: var(--theme-radius-md); background: var(--theme-accent-soft); line-height: 1.7; break-inside: avoid; text-wrap: pretty; }
/* Công thức ngắn đi trọn một khối; chỉ ngắt bên trong khi dài hơn cả dòng. */
${ROOT} [data-part="insight-band"] .katex { display: inline-block; max-width: 100%; }

@container bk-section (max-width: 27em) {
  ${ROOT} [data-part="compare-table"], ${ROOT} [data-part="compare-table"] :is(tbody, thead, tr, th, td) { display: block; width: auto; }
  ${ROOT} [data-part="compare-table"] { border-bottom: 0; }
  ${ROOT} [data-part="compare-table"] colgroup { display: none; }
  ${ROOT} [data-part="compare-table"] :is(th, td) { padding: var(--theme-space-4) 0; }
  ${ROOT} [data-part="compare-table"] thead th { border-bottom: 0; }
  ${ROOT} [data-part="compare-table"] thead td { display: none; }
  ${ROOT} [data-part="compare-table"] thead tr { border-bottom: var(--theme-stroke-emphasis) solid var(--theme-accent); padding-bottom: var(--theme-space-8); }
  ${ROOT} [data-part="compare-table"] tbody tr { padding-block: var(--theme-space-8); }
  ${ROOT} [data-part="compare-table"] tbody th { color: var(--theme-text-primary); }
  ${ROOT} [data-part="compare-side"] { display: block; }
}
`;

export const BookAnalysisStyles = () => (
  <style href="mdx-books-template-analysis" precedence="mdx-books">
    {CSS}
  </style>
);

/** Hình do người viết đặt làm nội dung của mục; không có hình thì chỉ còn chú thích. */
export function BookAnalysisFigure({ children, note }: { children: ReactNode; note?: ReactNode }) {
  return (
    <figure data-part="analysis-figure">
      {children ? <div data-part="figure-art">{children}</div> : null}
      {note ? <figcaption data-part="figure-note">{note}</figcaption> : null}
    </figure>
  );
}
