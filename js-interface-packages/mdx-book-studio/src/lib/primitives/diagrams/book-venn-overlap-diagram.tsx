import type { CSSProperties } from "react";

export interface BookVennOverlapSet {
  label: string;
}

export interface BookVennOverlapDiagramProps {
  sets: readonly BookVennOverlapSet[];
  intersectionLabel?: string;
  width?: number;
  height?: number;
  className?: string;
  style?: CSSProperties;
}

export function BookVennOverlapDiagram({
  sets,
  intersectionLabel,
  width = 480,
  height = 280,
  className,
  style,
}: BookVennOverlapDiagramProps) {
  const twoOrThree = sets.slice(0, 3);
  const centers =
    twoOrThree.length === 3
      ? [
          { x: 195, y: 115 },
          { x: 285, y: 115 },
          { x: 240, y: 185 },
        ]
      : [
          { x: 190, y: 140 },
          { x: 290, y: 140 },
        ];

  return (
    <svg
      className={className}
      data-block="book-venn-overlap-diagram"
      viewBox="0 0 480 280"
      width={width}
      height={height}
      role="img"
      aria-label="Venn diagram"
      style={{ display: "block", maxWidth: "100%", height: "auto", margin: "0 auto", ...style }}
    >
      {twoOrThree.map((s, idx) => {
        const pt = centers[idx];
        return (
          <g key={idx}>
            <circle
              cx={pt.x}
              cy={pt.y}
              r={82}
              fill="var(--book-accent-soft, rgba(29, 78, 216, 0.12))"
              stroke="var(--book-accent, #1d4ed8)"
              strokeWidth={1.75}
            />
            <text
              x={pt.x + (idx === 0 ? -32 : idx === 1 ? 32 : 0)}
              y={pt.y + (idx === 2 ? 42 : -40)}
              textAnchor="middle"
              fill="var(--book-text, #1c1917)"
              fontSize={15}
              fontWeight={700}
            >
              {s.label.normalize("NFC")}
            </text>
          </g>
        );
      })}
      {intersectionLabel ? (
        <text x={240} y={145} textAnchor="middle" fill="var(--book-text, #1c1917)" fontSize={14} fontWeight={700}>
          {intersectionLabel.normalize("NFC")}
        </text>
      ) : null}
    </svg>
  );
}
