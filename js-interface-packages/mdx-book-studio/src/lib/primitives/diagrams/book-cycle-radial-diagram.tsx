import type { CSSProperties } from "react";

export interface BookCycleRadialNode {
  id?: string;
  label: string;
}

export interface BookCycleRadialDiagramProps {
  nodes: readonly BookCycleRadialNode[];
  centerLabel?: string;
  size?: number;
  className?: string;
  style?: CSSProperties;
}

export function BookCycleRadialDiagram({
  nodes,
  centerLabel,
  size = 420,
  className,
  style,
}: BookCycleRadialDiagramProps) {
  const cx = 210;
  const cy = 210;
  const r = 135;
  const safeNodes = nodes.length > 0 ? nodes : [{ label: "Bước 1" }, { label: "Bước 2" }];

  return (
    <svg
      className={className}
      data-block="book-cycle-radial-diagram"
      viewBox="0 0 420 420"
      width={size}
      height={size}
      role="img"
      aria-label={centerLabel ?? "Cycle diagram"}
      style={{ display: "block", maxWidth: "100%", height: "auto", margin: "0 auto", ...style }}
    >
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="none"
        stroke="var(--book-accent, #1d4ed8)"
        strokeWidth={2}
        strokeDasharray="5 5"
      />
      {centerLabel ? (
        <text x={cx} y={cy + 5} textAnchor="middle" fill="var(--book-text, #1c1917)" fontSize={16} fontWeight={700}>
          {centerLabel.normalize("NFC")}
        </text>
      ) : null}
      {safeNodes.map((node, idx) => {
        const angle = (idx / safeNodes.length) * Math.PI * 2 - Math.PI / 2;
        const x = cx + Math.cos(angle) * r;
        const y = cy + Math.sin(angle) * r;
        return (
          <g key={node.id ?? idx}>
            <rect
              x={x - 58}
              y={y - 20}
              width={116}
              height={40}
              rx={8}
              fill="var(--book-surface-elevated, #f3efe6)"
              stroke="var(--book-accent, #1d4ed8)"
              strokeWidth={1.5}
            />
            <text x={x} y={y + 5} textAnchor="middle" fill="var(--book-text, #1c1917)" fontSize={14} fontWeight={600}>
              {node.label.normalize("NFC")}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
