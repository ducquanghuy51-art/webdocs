import type { CSSProperties, ReactNode } from "react";

export type FocusBlockMode = "marginalia" | "inset";
export type FocusBlockSide = "left" | "right";

export interface FocusBlockLayoutProps {
  primary: ReactNode;
  secondary?: ReactNode;
  mode?: FocusBlockMode;
  side?: FocusBlockSide;
  ratio?: "70-30" | "75-25" | "65-35";
  gap?: number | string;
  className?: string;
  style?: CSSProperties;
}

const FOCUS_RATIO_TEMPLATE: Record<NonNullable<FocusBlockLayoutProps["ratio"]>, [string, string]> = {
  "70-30": ["2.33fr", "1fr"],
  "75-25": ["3fr", "1fr"],
  "65-35": ["1.85fr", "1fr"],
};

/**
 * Pure focal container pairing a dominant reading block or figure with a marginalia or inset note.
 */
export function FocusBlockLayout({
  primary,
  secondary,
  mode = "marginalia",
  side = "right",
  ratio = "70-30",
  gap = "1.25rem",
  className,
  style,
}: FocusBlockLayoutProps) {
  if (!secondary) {
    return (
      <div className={className} style={{ width: "100%", minWidth: 0, ...style }}>
        {primary}
      </div>
    );
  }

  if (mode === "inset") {
    return (
      <div
        className={className}
        style={{
          position: "relative",
          width: "100%",
          minWidth: 0,
          ...style,
        }}
      >
        <div style={{ width: "100%" }}>{primary}</div>
        <div
          style={{
            position: "absolute",
            bottom: "1rem",
            ...(side === "left" ? { left: "1rem" } : { right: "1rem" }),
            maxWidth: "32%",
          }}
        >
          {secondary}
        </div>
      </div>
    );
  }

  const [mainTrack, sideTrack] = FOCUS_RATIO_TEMPLATE[ratio];
  const gridTemplateColumns = side === "left" ? `${sideTrack} ${mainTrack}` : `${mainTrack} ${sideTrack}`;

  return (
    <div
      className={className}
      style={{
        display: "grid",
        gridTemplateColumns,
        gap,
        alignItems: "start",
        width: "100%",
        ...style,
      }}
    >
      {side === "left" ? (
        <>
          <div style={{ minWidth: 0 }}>{secondary}</div>
          <div style={{ minWidth: 0 }}>{primary}</div>
        </>
      ) : (
        <>
          <div style={{ minWidth: 0 }}>{primary}</div>
          <div style={{ minWidth: 0 }}>{secondary}</div>
        </>
      )}
    </div>
  );
}
