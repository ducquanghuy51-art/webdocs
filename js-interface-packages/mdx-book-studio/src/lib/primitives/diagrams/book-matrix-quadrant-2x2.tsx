import type { CorePrimitiveProps } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame, SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";
import { ItemText, PLAIN_LIST, itemBox } from "./book-diagram-item.tsx";

export type BookMatrixQuadrant2x2Props = CorePrimitiveProps<"book", "MatrixQuadrant2x2">;

const AXIS = { fontSize: SMALL_TEXT, fontWeight: 700, color: "var(--theme-text-secondary)" } as const;

/** Bốn ô theo thứ tự: trên trái, trên phải, dưới trái, dưới phải. */
export function BookMatrixQuadrant2x2({ quadrants, xAxisLabel, yAxisLabel, title, caption, className, style }: BookMatrixQuadrant2x2Props) {
  return (
    <BookPrimitiveFrame block="book-matrix-quadrant-2x2" title={title} caption={caption} className={className} style={style}>
      {yAxisLabel ? <div style={AXIS}>↑ {yAxisLabel.normalize("NFC")}</div> : null}
      <ol style={{ ...PLAIN_LIST, display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", gap: "var(--theme-space-8)" }}>
        {quadrants.map((cell, index) => (
          <li key={cell.id ?? index} data-part="cell" data-emphasis={cell.emphasis || undefined} style={itemBox(cell.emphasis)}>
            <ItemText item={cell} />
          </li>
        ))}
      </ol>
      {xAxisLabel ? <div style={{ ...AXIS, textAlign: "right" }}>{xAxisLabel.normalize("NFC")} →</div> : null}
    </BookPrimitiveFrame>
  );
}
