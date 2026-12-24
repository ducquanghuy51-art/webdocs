import type { CSSProperties } from "react";

export interface BookConnectorAnnotationProps {
  from: { x: number; y: number };
  to: { x: number; y: number };
  label: string;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
}

export function BookConnectorAnnotation({
  from,
  to,
  label,
  width = 420,
  height = 200,
  className,
  style,
}: BookConnectorAnnotationProps) {
  const midX = (from.x + to.x) / 2;
  return (
    <svg
      className={className}
      data-block="book-connector-annotation"
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      role="img"
      aria-label={label}
      style={{ display: "block", maxWidth: "100%", height: "auto", ...style }}
    >
      <path
        d={`M ${from.x} ${from.y} L ${midX} ${to.y} L ${to.x} ${to.y}`}
        fill="none"
        stroke="var(--book-accent, #1d4ed8)"
        strokeWidth={1.75}
      />
      <circle cx={from.x} cy={from.y} r={4} fill="var(--book-accent, #1d4ed8)" />
      <text x={to.x + 8} y={to.y + 5} fill="var(--book-text, #1c1917)" fontSize={14} fontWeight={700}>
        {label.normalize("NFC")}
      </text>
    </svg>
  );
}
