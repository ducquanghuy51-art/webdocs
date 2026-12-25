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
        gap: "var(--theme-space-8)",
        padding: "var(--theme-space-16)",
        background: "var(--theme-surface)",
        border: "1px solid var(--theme-border)",
        borderRadius: "0.5rem",
        ...style,
      }}
    >
      {title ? (
        <div
          data-part="title"
          style={{
            fontWeight: 700,
            color: "var(--theme-text-primary)",
            marginBottom: "var(--theme-space-4)",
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
              gap: "var(--theme-space-12)",
              padding: "0.45rem 0.65rem",
              borderRadius: "0.35rem",
              background: step.highlight
                ? "var(--theme-accent-soft)"
                : "transparent",
              borderLeft: step.highlight
                ? "3px solid var(--theme-accent)"
                : "3px solid transparent",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}>
              <span
                style={{
                  fontWeight: 700,
                  fontSize: "0.82em",
                  color: "var(--theme-text-secondary)",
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
                  color: "var(--theme-text-secondary)",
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
