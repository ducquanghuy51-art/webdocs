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
        padding: "var(--theme-space-16) var(--theme-space-24)",
        background: "var(--theme-surface)",
        border: "1px solid var(--theme-border)",
        borderRadius: "0.5rem",
        ...style,
      }}
    >
      {title ? (
        <figcaption
          data-part="title"
          style={{
            fontWeight: 700,
            color: "var(--theme-text-primary)",
            marginBottom: "var(--theme-space-8)",
          }}
        >
          {title.normalize("NFC")}
        </figcaption>
      ) : null}
      <div
        data-part="equation"
        style={{ textAlign: "center", margin: "var(--theme-space-8) 0" }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      <ul
        data-part="annotations"
        style={{
          listStyle: "none",
          margin: "var(--theme-space-12) 0 0",
          padding: 0,
          display: "grid",
          gap: "0.45rem",
          borderTop: "1px solid var(--theme-border)",
          paddingTop: "var(--theme-space-8)",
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
                color: "var(--theme-accent)",
                minWidth: "3.2rem",
              }}
            >
              {item.symbol}
            </code>
            <span style={{ color: "var(--theme-text-primary)" }}>
              {item.meaning.normalize("NFC")}
              {item.unit ? ` (${item.unit})` : ""}
            </span>
          </li>
        ))}
      </ul>
    </figure>
  );
};
