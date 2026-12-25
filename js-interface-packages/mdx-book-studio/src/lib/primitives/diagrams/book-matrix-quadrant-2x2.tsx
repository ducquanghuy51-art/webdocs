import type { CSSProperties } from "react";

export interface BookMatrixQuadrantCell {
  title: string;
  detail?: string;
  highlighted?: boolean;
}

export interface BookMatrixQuadrant2x2Props {
  quadrants: readonly [
    BookMatrixQuadrantCell,
    BookMatrixQuadrantCell,
    BookMatrixQuadrantCell,
    BookMatrixQuadrantCell,
  ];
  xAxisLabel?: string;
  yAxisLabel?: string;
  className?: string;
  style?: CSSProperties;
}

export function BookMatrixQuadrant2x2({
  quadrants,
  xAxisLabel,
  yAxisLabel,
  className,
  style,
}: BookMatrixQuadrant2x2Props) {
  return (
    <div
      className={className}
      data-block="book-matrix-quadrant-2x2"
      style={{ display: "flex", flexDirection: "column", gap: "var(--theme-space-8)", ...style }}
    >
      {yAxisLabel ? (
        <div style={{ fontSize: "0.88em", fontWeight: 700, color: "var(--theme-text-secondary)" }}>
          ↑ {yAxisLabel.normalize("NFC")}
        </div>
      ) : null}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "var(--theme-space-12)",
        }}
      >
        {quadrants.map((cell, idx) => (
          <div
            key={idx}
            data-part="cell"
            style={{
              padding: "var(--theme-space-16)",
              borderRadius: "0.5rem",
              background: cell.highlighted
                ? "var(--theme-surface-elevated)"
                : "var(--theme-surface)",
              border: `1px solid ${cell.highlighted ? "var(--theme-accent)" : "var(--theme-border)"}`,
            }}
          >
            <div style={{ fontWeight: 700 }}>{cell.title.normalize("NFC")}</div>
            {cell.detail ? (
              <div style={{ color: "var(--theme-text-secondary)", fontSize: "0.92em", marginTop: 4, textWrap: "pretty" }}>
                {cell.detail.normalize("NFC")}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      {xAxisLabel ? (
        <div style={{ textAlign: "right", fontSize: "0.88em", fontWeight: 700, color: "var(--theme-text-secondary)" }}>
          {xAxisLabel.normalize("NFC")} →
        </div>
      ) : null}
    </div>
  );
}
