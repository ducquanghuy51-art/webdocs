import type { RichMathTextProps } from "@webdocs/domain-visuals/contracts";
import { parseRichMathTokens } from "@webdocs/domain-visuals/typography";
import type { ReactNode } from "react";

import { BookFitWidth } from "./book-fit-width.tsx";
import { katexHtml } from "./katex-html.ts";

export type BookRichMathTextProps = RichMathTextProps;

/** Từ đậm và từ nhấn có thể chứa công thức, nên được tách tiếp. */
export function renderRichTokens(content: string): ReactNode {
  return parseRichMathTokens(content).map((token, index) => {
    switch (token.kind) {
      case "text":
        return <span key={index}>{token.content}</span>;
      case "bold":
        return <strong key={index}>{renderRichTokens(token.content)}</strong>;
      case "highlight":
        return (
          <mark
            key={index}
            style={{
              background: "var(--theme-highlight-soft)",
              color: "var(--theme-text-primary)",
              padding: "0 0.2em",
              borderRadius: "var(--theme-radius-sm)",
            }}
          >
            {renderRichTokens(token.content)}
          </mark>
        );
      case "inline-math":
        return <span key={index} dangerouslySetInnerHTML={{ __html: katexHtml(token.content) }} />;
      case "display-math":
        return (
          <BookFitWidth key={index} contentKey={token.content}>
            <div dangerouslySetInnerHTML={{ __html: katexHtml(token.content, true) }} />
          </BookFitWidth>
        );
    }
  });
}

export function BookRichMathText({ content, align = "left", className, style }: BookRichMathTextProps) {
  return (
    <div
      className={className}
      data-block="book-rich-math-text"
      style={{ textAlign: align, lineHeight: 1.75, color: "var(--theme-text-primary)", overflowWrap: "break-word", ...style }}
    >
      {renderRichTokens(content)}
    </div>
  );
}
