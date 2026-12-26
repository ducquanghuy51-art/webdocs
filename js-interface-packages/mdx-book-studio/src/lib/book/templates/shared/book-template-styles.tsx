// Kiểu gốc của mọi Book*Section. Cỡ chữ tính bằng em từ cỡ chữ người đọc chọn (--font-size của theme),
// khoảng cách theo thang của theme, màu theo vai trò nên tự đổi theo kiểu đọc và thành bản giấy khi in.
const ROOT = '[data-block="book-section"]';

const CSS = `
${ROOT} {
  box-sizing: border-box;
  container: bk-section / inline-size;
  width: 100%;
  max-width: calc(var(--bk-measure) + 2 * var(--theme-space-32));
  margin-inline: auto;
  color: var(--theme-text-primary);
  font-family: var(--theme-font-body);
  font-size: var(--font-size, var(--theme-size-body));
  line-height: var(--theme-line-height-body);
  text-align: left;
  /* Đường viền riêng của từng theme nằm ở blocks.css của theme. */
  border: 1px var(--theme-border-style) var(--theme-border);
  border-radius: var(--theme-radius-md);
  --bk-measure: 29em;
}
${ROOT}[data-has-aside] { --bk-measure: 43em; }
/* Canh giữa vùng đọc, thắng lề khối chung của theme. */
:root section${ROOT}[data-book-section-purpose] { margin-inline: auto; }
${ROOT} [data-part="section-inner"] { padding: var(--theme-space-32); }
${ROOT} [data-part="section-inner"] [data-block]:not([data-block="chapter"]) { margin: 0; }
${ROOT} [data-part="section-inner"] p { margin: 0; padding: 0; text-align: left; text-indent: 0; overflow: visible; }

${ROOT} [data-part="section-header"] { display: flex; flex-direction: column; gap: var(--theme-space-4); break-after: avoid; }
${ROOT} [data-part="section-eyebrow"] {
  color: var(--theme-text-secondary);
  font-size: max(0.74em, 12px);
  font-weight: 700;
  letter-spacing: 0.09em;
  line-height: 1.5;
  text-transform: uppercase;
}
${ROOT} [data-part="section-inner"] [data-part="section-title"] {
  margin: 0;
  color: var(--theme-text-primary);
  font-family: var(--theme-font-display);
  font-size: 1.45em;
  font-style: normal;
  font-weight: var(--theme-font-display-weight);
  letter-spacing: var(--theme-letter-spacing-heading);
  line-height: var(--theme-line-height-heading);
  text-align: left;
  text-wrap: balance;
}
${ROOT} [data-part="section-subtitle"] { color: var(--theme-text-secondary); font-style: italic; line-height: 1.45; }
${ROOT} [data-part="section-content"] { display: flex; flex-direction: column; gap: var(--theme-space-16); text-wrap: pretty; }
${ROOT} [data-part="section-note"] {
  border-left: 1px var(--theme-border-style) var(--theme-border-strong);
  padding-left: var(--theme-space-12);
  color: var(--theme-text-secondary);
  font-size: max(0.84em, 13px);
  line-height: 1.55;
  break-inside: avoid;
}
${ROOT} [data-part="section-footer"] {
  display: flex;
  flex-direction: column;
  gap: var(--theme-space-8);
  border-top: 1px var(--theme-border-style) var(--theme-border);
  padding-top: var(--theme-space-12);
  color: var(--theme-text-secondary);
  font-size: max(0.8em, 12px);
  line-height: 1.55;
}
${ROOT} [data-part="section-highlights"] { display: flex; flex-wrap: wrap; gap: var(--theme-space-4) var(--theme-space-24); margin: 0; padding: 0; list-style: none; }
${ROOT} [data-part="section-highlights"] li { display: flex; gap: var(--theme-space-8); margin: 0; }
${ROOT} [data-part="section-highlights"] li::before { content: "▪"; }

/* Công thức là nhân vật chính: nền nhấn nhạt là mảng màu nhấn duy nhất của mục. */
${ROOT} [data-part="formula-band"] {
  padding: var(--theme-space-16);
  background: var(--theme-accent-soft);
  border-radius: var(--theme-radius-md);
  break-inside: avoid;
}
${ROOT} [data-part="formula-fit"] { container-type: inline-size; }
${ROOT} [data-part="formula-scroll"] { overflow-x: auto; overflow-y: hidden; padding-block: var(--theme-space-4); }
${ROOT} [data-part="formula-fit"] .katex-display { margin: 0; }
${ROOT} [data-part="formula-fit"] .katex-display > .katex { font-size: 1.28em; }
/* Đã đo bề rộng (--formula-em): thu cỡ cho vừa cột, không xuống dưới 0,75 cỡ chữ thân. */
${ROOT} [data-part="formula-fit"][style*="--formula-em"] .katex-display > .katex {
  font-size: max(0.75em, min(1.28em, calc(100cqw / var(--formula-em))));
}

/* Chú thích đã xuống dưới: giữ cả mục trong một cột chữ, để dòng không dài quá 75 ký tự. */
@container bk-section (max-width: 43em) {
  ${ROOT}[data-has-aside] [data-part="section-inner"] { max-width: calc(29em + 2 * var(--theme-space-32)); margin-inline: auto; }
}

@container bk-section (max-width: 26em) {
  ${ROOT} [data-part="section-inner"] { padding: var(--theme-space-24) var(--theme-space-16); }
  ${ROOT} [data-part="formula-band"] { padding-inline: var(--theme-space-8); }
}

/* Bản in: nội dung nằm thẳng trên trang như sách, không khung thẻ. Xếp khối thường thay cho flex,
   vì trong khung flex Chrome không giữ được nhan đề đi cùng nội dung. */
@media print {
  :root section${ROOT}[data-book-section-purpose] {
    border: 0 !important;
    border-radius: 0;
    background: none !important;
    break-inside: auto !important;
  }
  ${ROOT} [data-part="section-inner"] { padding: 0; }
  ${ROOT} :is([data-layout="shell"], [data-part="section-header"], [data-part="section-content"], [data-part="section-footer"]) { display: block !important; }
  ${ROOT} :is([data-layout="shell"], [data-part="section-header"], [data-part="section-content"]) > * { margin-bottom: var(--theme-space-12) !important; }
  ${ROOT} [data-part="section-header"] { break-inside: avoid; break-after: avoid; }
}

@media screen {
  [data-style="blueprint"] ${ROOT} {
    background-image:
      linear-gradient(to right, var(--theme-grid) 1px, transparent 1px),
      linear-gradient(to bottom, var(--theme-grid) 1px, transparent 1px);
    background-size: 24px 24px;
  }
  [data-style="chalkboard"] ${ROOT} {
    background-image: radial-gradient(ellipse at 20% 0%, var(--theme-surface-elevated), transparent 60%);
  }
}
`;

export const BookTemplateStyles = () => (
  <style href="mdx-books-template" precedence="mdx-books">
    {CSS}
  </style>
);
