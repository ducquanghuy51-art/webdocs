import type { AnnotatedEquationProps } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame, FORMULA_SURFACE } from "../surfaces/book-primitive-frame.tsx";
import { BookFitWidth } from "./book-fit-width.tsx";
import { katexHtml } from "./katex-html.ts";

export type BookAnnotatedEquationProps = AnnotatedEquationProps;

const SERIES = ["var(--theme-series-1)", "var(--theme-series-2)", "var(--theme-series-3)", "var(--theme-series-4)", "var(--theme-series-5)", "var(--theme-series-6)"];

export function BookAnnotatedEquation({ latex, annotations, title, caption, className, style }: BookAnnotatedEquationProps) {
  return (
    <BookPrimitiveFrame
      block="book-annotated-equation"
      title={title}
      caption={caption}
      className={className}
      style={{ ...FORMULA_SURFACE, ...style }}
    >
      <BookFitWidth contentKey={latex}>
        <div data-part="equation" style={{ textAlign: "center" }} dangerouslySetInnerHTML={{ __html: katexHtml(latex, true) }} />
      </BookFitWidth>
      <dl
        data-part="annotations"
        style={{
          display: "grid",
          gridTemplateColumns: "fit-content(45%) minmax(0, 1fr)",
          gap: "var(--theme-space-8) var(--theme-space-12)",
          alignItems: "baseline",
          margin: 0,
          paddingTop: "var(--theme-space-8)",
          borderTop: "1px var(--theme-border-style) var(--theme-border)",
          color: "var(--theme-text-primary)",
        }}
      >
        {annotations.map((item, index) => (
          <div key={index} style={{ display: "contents" }}>
            <dt
              style={{
                margin: 0,
                overflowX: "auto",
                overflowY: "hidden",
                color: item.seriesIndex ? SERIES[item.seriesIndex - 1] : "var(--theme-accent)",
              }}
              dangerouslySetInnerHTML={{ __html: katexHtml(item.symbolLatex) }}
            />
            <dd style={{ margin: 0, minWidth: 0, overflowWrap: "break-word" }}>
              {item.meaning.normalize("NFC")}
              {item.unit ? ` (${item.unit})` : ""}
            </dd>
          </div>
        ))}
      </dl>
    </BookPrimitiveFrame>
  );
}
