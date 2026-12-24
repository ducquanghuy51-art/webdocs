import type { CSSProperties, ReactNode } from "react";

export type SplitBlockRatio = "50-50" | "60-40" | "40-60" | "65-35";

const RATIO_TO_TEMPLATE: Record<SplitBlockRatio, string> = {
  "50-50": "1fr 1fr",
  "60-40": "1.5fr 1fr",
  "40-60": "1fr 1.5fr",
  "65-35": "1.85fr 1fr",
};

export interface SplitBlockLayoutProps {
  left: ReactNode;
  right: ReactNode;
  ratio?: SplitBlockRatio;
  gap?: number | string;
  align?: CSSProperties["alignItems"];
  className?: string;
  style?: CSSProperties;
}

/**
 * Pure two-column proportional block layout for pairing book prose with figures.
 */
export function SplitBlockLayout({
  left,
  right,
  ratio = "50-50",
  gap = "1.5rem",
  align = "start",
  className,
  style,
}: SplitBlockLayoutProps) {
  return (
    <div
      className={className}
      style={{
        display: "grid",
        gridTemplateColumns: RATIO_TO_TEMPLATE[ratio],
        gap,
        alignItems: align,
        width: "100%",
        ...style,
      }}
    >
      <div style={{ minWidth: 0 }}>{left}</div>
      <div style={{ minWidth: 0 }}>{right}</div>
    </div>
  );
}
