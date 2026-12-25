import React, { type CSSProperties } from "react";
import { formatScientificNumber } from "@webdocs/domain-visuals/typography";

export type BookScientificNumberProps = {
  value: number | string;
  exponent?: number;
  uncertainty?: number | string;
  unit?: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
};

export const BookScientificNumber: React.FC<BookScientificNumberProps> = ({
  value,
  exponent,
  uncertainty,
  unit,
  label,
  className,
  style,
}) => {
  const formatted = formatScientificNumber({
    value,
    mode: exponent !== undefined ? "scientific" : "standard",
    exponent,
    uncertainty,
    unit,
  });

  return (
    <span
      className={className}
      data-block="book-scientific-number"
      style={{
        display: "inline-flex",
        alignItems: "baseline",
        gap: "0.35em",
        fontVariantNumeric: "tabular-nums",
        color: "var(--theme-text-primary)",
        ...style,
      }}
    >
      {label ? (
        <span data-part="label" style={{ color: "var(--theme-text-secondary)" }}>
          {label.normalize("NFC")}:
        </span>
      ) : null}
      <span data-part="value" style={{ fontWeight: 600 }}>
        {typeof value === "string" ? value.normalize("NFC") : formatted.mantissaText}
        {formatted.uncertaintyText !== null ? ` ± ${formatted.uncertaintyText}` : ""}
        {formatted.exponent !== null ? (
          <>
            {" × 10"}
            <sup>{formatted.exponent}</sup>
          </>
        ) : null}
      </span>
      {formatted.unitText ? (
        <span data-part="unit" style={{ color: "var(--theme-text-secondary)" }}>
          {formatted.unitText}
        </span>
      ) : null}
    </span>
  );
};
