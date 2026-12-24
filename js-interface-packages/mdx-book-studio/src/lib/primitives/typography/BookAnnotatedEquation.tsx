import React, { type CSSProperties } from "react";
import katex from "katex";
import type { EquationSymbolAnnotation } from "@webdocs/domain-visuals/typography";

export type BookEquationAnnotation = EquationSymbolAnnotation;

export type BookAnnotatedEquationProps = {
  latex: string;
  annotations: readonly BookEquationAnnotation[];
  title?: string;
  className?: string;
  style?: CSSProperties;
};

export const BookAnnotatedEquation: React.FC<BookAnnotatedEquationProps> = ({
  latex,
  annotations,
  title,
  className,
  style,
}) => {
  const html = katex.renderToString(latex, {
    displayMode: true,
    throwOnError: false,
    strict: false,
    trust: false,
  });

  return (
    <figure
      className={className}
      data-block="book-annotated-equation"
      style={{
        margin: 0,
        padding: "var(--book-space-4, 16px) var(--book-space-5, 24px)",
        background: "var(--book-surface, #ffffff)",
        border: "1px solid var(--book-border, rgba(28, 25, 23, 0.18))",
        borderRadius: "0.5rem",
        ...style,
      }}
    >
      {title ? (
        <figcaption
          data-part="title"
          style={{
            fontWeight: 700,
            color: "var(--book-text, inherit)",
            marginBottom: "var(--book-space-2, 8px)",
          }}
        >
          {title.normalize("NFC")}
        </figcaption>
      ) : null}
      <div
        data-part="equation"
        style={{ textAlign: "center", margin: "var(--book-space-2, 8px) 0" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <ul
        data-part="annotations"
        style={{
          listStyle: "none",
          margin: "var(--book-space-3, 12px) 0 0",
          padding: 0,
          display: "grid",
          gap: "0.45rem",
          borderTop: "1px solid var(--book-border, rgba(28, 25, 23, 0.12))",
          paddingTop: "var(--book-space-2, 8px)",
        }}
      >
        {annotations.map((item, idx) => (
          <li
            key={`${item.symbol}-${idx}`}
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "0.55rem",
              fontSize: "0.94em",
            }}
          >
            <code
              style={{
                fontWeight: 700,
                color: "var(--book-accent, #047857)",
                minWidth: "3.2rem",
              }}
            >
              {item.symbol}
            </code>
            <span style={{ color: "var(--book-text, inherit)" }}>
              {item.meaning.normalize("NFC")}
              {item.unit ? ` (${item.unit})` : ""}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
};
