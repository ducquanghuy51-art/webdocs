import type { CorePrimitiveProps } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame, SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";
import { ItemText, PLAIN_LIST, itemBox } from "./book-diagram-item.tsx";

export type BookTimelineRailProps = CorePrimitiveProps<"book", "TimelineRail">;

/** Các mốc theo thời gian: ngang thì tự xuống hàng khi hẹp, dọc thì bám một đường ray. */
export function BookTimelineRail({ items, orientation = "horizontal", title, caption, className, style }: BookTimelineRailProps) {
  const vertical = orientation === "vertical";
  return (
    <BookPrimitiveFrame block="book-timeline-rail" title={title} caption={caption} className={className} style={style}>
      <ol
        data-orientation={orientation}
        style={{
          ...PLAIN_LIST,
          display: "grid",
          gridTemplateColumns: vertical ? "minmax(0, 1fr)" : "repeat(auto-fit, minmax(min(170px, 100%), 1fr))",
          gap: vertical ? "var(--theme-space-8)" : "var(--theme-space-12)",
        }}
      >
        {items.map((item, index) => (
          <li
            key={item.id ?? index}
            data-part="node"
            data-emphasis={item.emphasis || undefined}
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--theme-space-4)",
              minWidth: 0,
              // Năm và thẻ của một mốc không bị ngắt đôi giữa hai trang giấy.
              breakInside: "avoid",
              ...(vertical
                ? { borderLeft: "var(--theme-stroke-emphasis) solid var(--theme-accent)", paddingLeft: "var(--theme-space-12)" }
                : { borderTop: "var(--theme-stroke-emphasis) solid var(--theme-accent)", paddingTop: "var(--theme-space-8)" }),
            }}
          >
            <div data-part="time" style={{ fontSize: SMALL_TEXT, fontWeight: 700, fontVariantNumeric: "tabular-nums", color: "var(--theme-text-primary)" }}>
              {item.time.normalize("NFC")}
            </div>
            <div style={{ ...itemBox(item.emphasis), flex: 1 }}>
              <ItemText item={item} />
            </div>
          </li>
        ))}
      </ol>
    </BookPrimitiveFrame>
  );
}
