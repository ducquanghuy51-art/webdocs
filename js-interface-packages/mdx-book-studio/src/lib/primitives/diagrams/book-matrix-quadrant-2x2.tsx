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
      style={{ display: "flex", flexDirection: "column", gap: "var(--book-space-2, 8px)", ...style }}
    >
      {yAxisLabel ? (
        <div style={{ fontSize: "0.88em", fontWeight: 700, color: "var(--book-muted, inherit)" }}>
          ↑ {yAxisLabel.normalize("NFC")}
        </div>
      ) : null}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
          gap: "var(--book-space-3, 12px)",
        }}
      >
        {quadrants.map((cell, idx) => (
          <div
            key={idx}
            data-part="cell"
            style={{
              padding: "var(--book-space-4, 16px)",
              borderRadius: "0.5rem",
              background: cell.highlighted
                ? "var(--book-surface-elevated, #f3efe6)"
                : "var(--book-surface, #ffffff)",
              border: `1px solid ${cell.highlighted ? "var(--book-accent, #1d4ed8)" : "var(--book-border, rgba(28, 25, 23, 0.18))"}`,
            }}
          >
            <div style={{ fontWeight: 700 }}>{cell.title.normalize("NFC")}</div>
            {cell.detail ? (
              <div style={{ color: "var(--book-muted, inherit)", fontSize: "0.92em", marginTop: 4, textWrap: "pretty" }}>
                {cell.detail.normalize("NFC")}
              </div>
            ) : null}
          </div>
        ))}
      </div>
      {xAxisLabel ? (
        <div style={{ textAlign: "right", fontSize: "0.88em", fontWeight: 700, color: "var(--book-muted, inherit)" }}>
          {xAxisLabel.normalize("NFC")} →
        </div>
      ) : null}
    </div>
  );
}
