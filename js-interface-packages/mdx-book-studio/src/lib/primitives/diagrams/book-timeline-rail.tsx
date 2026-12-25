import type { CSSProperties } from "react";

export interface BookTimelineRailItem {
  id?: string;
  time: string;
  title: string;
  detail?: string;
  highlighted?: boolean;
}

export interface BookTimelineRailProps {
  items: readonly BookTimelineRailItem[];
  className?: string;
  style?: CSSProperties;
}

export function BookTimelineRail({
  items,
  className,
  style,
}: BookTimelineRailProps) {
  return (
    <div
      className={className}
      data-block="book-timeline-rail"
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
        gap: "var(--theme-space-12)",
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <div
          key={item.id ?? idx}
          data-part="node"
          style={{
            padding: "var(--theme-space-12) var(--theme-space-16)",
            borderRadius: "0.5rem",
            background: item.highlighted
              ? "var(--theme-surface-elevated)"
              : "var(--theme-surface)",
            border: `1px solid ${item.highlighted ? "var(--theme-accent)" : "var(--theme-border)"}`,
          }}
        >
          <div
            data-part="time"
            style={{
              fontSize: "0.85em",
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              color: item.highlighted ? "var(--theme-accent)" : "var(--theme-text-secondary)",
            }}
          >
            {item.time.normalize("NFC")}
          </div>
          <div data-part="title" style={{ fontWeight: 700, marginTop: 4 }}>
            {item.title.normalize("NFC")}
          </div>
          {item.detail ? (
            <div data-part="detail" style={{ color: "var(--theme-text-secondary)", fontSize: "0.9em", marginTop: 4, textWrap: "pretty" }}>
              {item.detail.normalize("NFC")}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
