import type { CorePrimitiveProps } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame, SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";
import { PLAIN_LIST } from "./book-diagram-item.tsx";

export type BookVennOverlapDiagramProps = CorePrimitiveProps<"book", "VennOverlapDiagram">;

/** Tâm hình tròn, chỗ đặt tên từng tập và phần giao, theo hệ tọa độ 480 × 280. */
const LAYOUTS = {
  2: { r: 100, circles: [[180, 140], [300, 140]], labels: [[130, 140], [350, 140]], middle: [240, 140] },
  3: { r: 88, circles: [[190, 108], [290, 108], [240, 184]], labels: [[152, 86], [328, 86], [240, 232]], middle: [240, 134] },
} as const;

/** Phần giao hẹp: chữ dài hơn ngưỡng này ghi ở dưới hình. */
const MAX_MIDDLE_CHARS = 8;

const at = ([x, y]: readonly [number, number], width: string) =>
  ({
    position: "absolute",
    left: `${(x / 480) * 100}%`,
    top: `${(y / 280) * 100}%`,
    width,
    transform: "translate(-50%, -50%)",
    textAlign: "center",
    fontSize: SMALL_TEXT,
    fontWeight: 700,
    lineHeight: 1.3,
    color: "var(--theme-text-primary)",
    overflowWrap: "anywhere",
  }) as const;

const SERIES = ["var(--theme-series-1)", "var(--theme-series-2)", "var(--theme-series-3)"] as const;

/** Hai hoặc ba tập giao nhau. Tên là chữ HTML nên không co theo hình; phần tử và diễn giải ghi ở chú giải. */
export function BookVennOverlapDiagram({ sets, intersectionLabel, width = 480, height, title, caption, className, style }: BookVennOverlapDiagramProps) {
  const layout = LAYOUTS[sets.length === 3 ? 3 : 2];
  const middle = intersectionLabel?.normalize("NFC");
  const inside = middle !== undefined && middle.length <= MAX_MIDDLE_CHARS;
  const legend = sets.some((set) => set.badge || set.detail || set.items?.length);
  return (
    <BookPrimitiveFrame block="book-venn-overlap-diagram" title={title} caption={caption} className={className} style={style}>
      <div style={{ position: "relative", width: "100%", maxWidth: width, marginInline: "auto", aspectRatio: `480 / ${height ? (height * 480) / width : 280}` }}>
        <svg aria-hidden="true" viewBox="0 0 480 280" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} preserveAspectRatio="none">
          {sets.map((set, index) => (
            <circle
              key={set.id ?? index}
              data-emphasis={set.emphasis || undefined}
              cx={layout.circles[index]![0]}
              cy={layout.circles[index]![1]}
              r={layout.r}
              fill={SERIES[index]}
              fillOpacity={set.emphasis ? 0.24 : 0.1}
              stroke={SERIES[index]}
              strokeWidth={set.emphasis ? 4 : 2}
            />
          ))}
        </svg>
        {sets.map((set, index) => (
          <div key={set.id ?? index} data-part="set-title" style={at(layout.labels[index]!, "22%")}>
            {set.title.normalize("NFC")}
          </div>
        ))}
        {inside ? <div data-part="intersection" style={at(layout.middle, "15%")}>{middle}</div> : null}
      </div>
      {legend ? (
        <ul data-part="legend" style={{ ...PLAIN_LIST, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(150px, 100%), 1fr))", gap: "var(--theme-space-12)" }}>
          {sets.map((set, index) => (
            <li key={set.id ?? index} style={{ minWidth: 0, fontSize: SMALL_TEXT, lineHeight: 1.45, overflowWrap: "anywhere", borderTop: `var(--theme-stroke-emphasis) solid ${SERIES[index]}`, paddingTop: "var(--theme-space-4)" }}>
              <div style={{ fontWeight: 700 }}>
                {set.badge ? `${set.badge.normalize("NFC")} · ` : null}
                {set.title.normalize("NFC")}
              </div>
              {set.detail ? <div style={{ color: "var(--theme-text-secondary)" }}>{set.detail.normalize("NFC")}</div> : null}
              {set.items?.length ? <div>{set.items.map((item) => item.normalize("NFC")).join(", ")}</div> : null}
            </li>
          ))}
        </ul>
      ) : null}
      {middle !== undefined && !inside ? (
        <div data-part="intersection" style={{ textAlign: "center", fontSize: SMALL_TEXT, fontWeight: 700 }}>
          Phần giao: {middle}
        </div>
      ) : null}
    </BookPrimitiveFrame>
  );
}
