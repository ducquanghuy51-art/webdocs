import type { EquationDerivationProps } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame, FORMULA_SURFACE, SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";
import { BookFitWidth } from "./book-fit-width.tsx";
import { katexHtml } from "./katex-html.ts";

export type BookEquationDerivationProps = EquationDerivationProps;

// Một lưới chung cho mọi bước để dấu bằng thẳng cột. Lý do đứng bên phải; cột hẹp thì xuống dưới công thức.
const STEPS = '[data-block="book-equation-derivation"] [data-part="steps"]';
const CSS = `
${STEPS} { display: grid; grid-template-columns: auto max-content max-content minmax(10em, 1fr); row-gap: var(--theme-space-4); margin: 0; padding: 0; list-style: none; }
${STEPS} > li { display: grid; grid-template-columns: subgrid; grid-column: 1 / -1; align-items: center; margin: 0; padding: var(--theme-space-8) var(--theme-space-4); border-left: 3px solid transparent; }
${STEPS} > li[data-emphasis="true"] { background: var(--theme-accent-soft); border-left-color: var(--theme-accent); }
${STEPS} [data-part="step-index"] { padding-right: var(--theme-space-8); font-size: ${SMALL_TEXT}; font-weight: 700; color: var(--theme-text-secondary); }
${STEPS} [data-part="step-left"] { grid-column: 2; justify-self: end; }
${STEPS} [data-part="step-right"] { grid-column: 3; }
${STEPS} [data-part="step-whole"] { grid-column: 2 / 4; }
${STEPS} [data-part="step-detail"] { grid-column: 4; contain: inline-size; padding-left: var(--theme-space-16); font-size: ${SMALL_TEXT}; line-height: 1.45; color: var(--theme-text-secondary); }
@container (max-width: 34em) {
  ${STEPS} { grid-template-columns: auto max-content max-content; justify-content: start; }
  ${STEPS} [data-part="step-detail"] { grid-column: 2 / -1; padding-left: 0; }
}
`;

/** Tách tại dấu `&` đầu tiên (`&=`). Công thức có môi trường riêng thì giữ nguyên. */
function sides(latex: string): [string, string] | null {
  const at = latex.search(/(?<!\\)&/);
  return at < 0 || latex.includes("\\begin") ? null : [latex.slice(0, at), `{}${latex.slice(at + 1)}`];
}

const math = (part: string, latex: string) => <span data-part={part} dangerouslySetInnerHTML={{ __html: katexHtml(`\\displaystyle ${latex}`) }} />;

export function BookEquationDerivation({ steps, title, caption, className, style }: BookEquationDerivationProps) {
  return (
    <BookPrimitiveFrame
      block="book-equation-derivation"
      title={title}
      caption={caption}
      className={className}
      style={{ ...FORMULA_SURFACE, paddingInline: "var(--theme-space-8)", color: "var(--theme-text-primary)", ...style }}
    >
      <style href="mdx-books-derivation" precedence="mdx-books">
        {CSS}
      </style>
      <BookFitWidth contentKey={steps.map((step) => step.latex).join()}>
        <ol data-part="steps">
          {steps.map((step, index) => {
            const split = sides(step.latex);
            return (
              <li key={index} data-emphasis={step.emphasis || undefined}>
                <span data-part="step-index" data-text-role="label">({index + 1})</span>
                {split ? (
                  <>
                    {math("step-left", split[0])}
                    {math("step-right", split[1])}
                  </>
                ) : (
                  math("step-whole", step.latex)
                )}
                {step.detail ? <span data-part="step-detail" data-text-role="caption">{step.detail.normalize("NFC")}</span> : null}
              </li>
            );
          })}
        </ol>
      </BookFitWidth>
    </BookPrimitiveFrame>
  );
}
