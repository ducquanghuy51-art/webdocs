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
        gap: "var(--book-space-3, 12px)",
        ...style,
      }}
    >
      {items.map((item, idx) => (
        <div
          key={item.id ?? idx}
          data-part="node"
          style={{
            padding: "var(--book-space-3, 12px) var(--book-space-4, 16px)",
            borderRadius: "0.5rem",
            background: item.highlighted
              ? "var(--book-surface-elevated, #f3efe6)"
              : "var(--book-surface, #ffffff)",
            border: `1px solid ${item.highlighted ? "var(--book-accent, #1d4ed8)" : "var(--book-border, rgba(28, 25, 23, 0.18))"}`,
          }}
        >
          <div
            data-part="time"
            style={{
              fontSize: "0.85em",
              fontWeight: 700,
              fontVariantNumeric: "tabular-nums",
              color: item.highlighted ? "var(--book-accent, #1d4ed8)" : "var(--book-muted, inherit)",
            }}
          >
            {item.time.normalize("NFC")}
          </div>
          <div data-part="title" style={{ fontWeight: 700, marginTop: 4 }}>
            {item.title.normalize("NFC")}
          </div>
          {item.detail ? (
            <div data-part="detail" style={{ color: "var(--book-muted, inherit)", fontSize: "0.9em", marginTop: 4, textWrap: "pretty" }}>
              {item.detail.normalize("NFC")}
            </div>
          ) : null}
        </div>
      ))}
    </div>
  );
}
