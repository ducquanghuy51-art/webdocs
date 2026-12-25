import React, { type CSSProperties } from "react";
import katex from "katex";
import type { DerivationStepSpec } from "@webdocs/domain-visuals/typography";

export type BookDerivationStep = DerivationStepSpec;

export type BookEquationDerivationProps = {
  steps: readonly BookDerivationStep[];
  title?: string;
  className?: string;
  style?: CSSProperties;
};

export const BookEquationDerivation: React.FC<BookEquationDerivationProps> = ({
  steps,
  title,
  className,
  style,
}) => {
  return (
    <div
      className={className}
      data-block="book-equation-derivation"
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--book-space-2, 8px)",
        padding: "var(--book-space-4, 16px)",
        background: "var(--book-surface, #ffffff)",
        border: "1px solid var(--book-border, rgba(28, 25, 23, 0.18))",
        borderRadius: "0.5rem",
        ...style,
      }}
    >
      {title ? (
        <div
          data-part="title"
          style={{
            fontWeight: 700,
            color: "var(--book-text, inherit)",
            marginBottom: "var(--book-space-1, 4px)",
          }}
        >
          {title.normalize("NFC")}
        </div>
      ) : null}
      {steps.map((step, index) => {
        const html = katex.renderToString(step.latex, {
          displayMode: false,
          throwOnError: false,
          strict: false,
          trust: false,
        });
        return (
          <div
            key={index}
            data-part="step"
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "var(--book-space-3, 12px)",
              padding: "0.45rem 0.65rem",
              borderRadius: "0.35rem",
              background: step.highlight
                ? "var(--book-accent-soft, rgba(16, 185, 129, 0.1))"
                : "transparent",
              borderLeft: step.highlight
                ? "3px solid var(--book-accent, #047857)"
                : "3px solid transparent",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: "0.82em",
                  color: "var(--book-muted, inherit)",
                  minWidth: "1.5rem",
                }}
              >
                ({index + 1})
              </span>
              <span dangerouslySetInnerHTML={{ __html: html }} />
            </div>
            {step.reason ? (
              <span
                style={{
                  fontSize: "0.88em",
                  color: "var(--book-muted, inherit)",
                }}
              >
                {step.reason.normalize("NFC")}
              </span>
            ) : null}
          </div>
        );
      })}
    </div>
  );
};
