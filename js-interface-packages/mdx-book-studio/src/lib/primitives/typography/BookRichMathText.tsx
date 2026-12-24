import React, { type CSSProperties } from "react";
import katex from "katex";
import { parseRichMathTokens } from "@webdocs/domain-visuals/typography";

export type BookRichMathTextProps = {
  content: string;
  align?: CSSProperties["textAlign"];
  className?: string;
  style?: CSSProperties;
};

function renderLatex(latex: string, displayMode: boolean): string {
  return katex.renderToString(latex, {
    displayMode,
    throwOnError: false,
    strict: false,
    trust: false,
  });
}

export const BookRichMathText: React.FC<BookRichMathTextProps> = ({
  content,
  align = "left",
  className,
  style,
}) => {
  const nodes = parseRichMathTokens(content);

  return (
    <div
      className={className}
      data-block="book-rich-math-text"
      style={{
        textAlign: align,
        lineHeight: 1.75,
        color: "var(--book-text, inherit)",
        ...style,
      }}
    >
      {nodes.map((node, index) => {
        if (node.kind === "text") {
          return <span key={index}>{node.content}</span>;
        }
        if (node.kind === "bold") {
          return <strong key={index}>{node.content}</strong>;
        }
        if (node.kind === "highlight") {
          return (
            <mark
              key={index}
              style={{
                background: "var(--book-accent-soft, rgba(16, 185, 129, 0.14))",
                color: "var(--book-accent, #047857)",
                padding: "0.08em 0.3em",
                borderRadius: "0.25rem",
              }}
            >
              {node.content}
            </mark>
          );
        }
        if (node.kind === "inline-math") {
          return (
            <span
              key={index}
              dangerouslySetInnerHTML={{
                __html: renderLatex(node.content, false),
              }}
            />
          );
        }
        return (
          <div
            key={index}
            style={{ margin: "0.65rem 0", textAlign: "center" }}
            dangerouslySetInnerHTML={{
              __html: renderLatex(node.content, true),
            }}
          />
        );
      })}
    </div>
  );
};
