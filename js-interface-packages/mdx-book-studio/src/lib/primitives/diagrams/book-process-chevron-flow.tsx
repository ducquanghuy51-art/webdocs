import type { CorePrimitiveProps } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame } from "../surfaces/book-primitive-frame.tsx";
import { ItemText, PLAIN_LIST, itemBox } from "./book-diagram-item.tsx";

export type BookProcessChevronFlowProps = CorePrimitiveProps<"book", "ProcessChevronFlow">;

/** Các bước nối tiếp. Bước không ghi `badge` được đánh số theo thứ tự. */
export function BookProcessChevronFlow({ steps, orientation = "horizontal", title, caption, className, style }: BookProcessChevronFlowProps) {
  const vertical = orientation === "vertical";
  return (
    <BookPrimitiveFrame block="book-process-chevron-flow" title={title} caption={caption} className={className} style={style}>
      <ol
        data-orientation={orientation}
        style={{ ...PLAIN_LIST, display: "flex", flexDirection: vertical ? "column" : "row", flexWrap: vertical ? "nowrap" : "wrap", gap: "var(--theme-space-8)" }}
      >
        {steps.map((step, index) => (
          <li
            key={step.id ?? index}
            data-part="step"
            data-emphasis={step.emphasis || undefined}
            style={{ display: "flex", flexDirection: vertical ? "column" : "row", alignItems: vertical ? "stretch" : "center", gap: "var(--theme-space-8)", flex: vertical ? "none" : "1 1 170px", minWidth: 0 }}
          >
            <div style={{ ...itemBox(step.emphasis), flex: 1, alignSelf: "stretch" }}>
              <ItemText item={step} badge={step.badge ?? String(index + 1).padStart(2, "0")} />
            </div>
            {index < steps.length - 1 ? (
              <span aria-hidden="true" style={{ alignSelf: "center", color: "var(--theme-accent)", fontWeight: 700 }}>
                {vertical ? "↓" : "→"}
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </BookPrimitiveFrame>
  );
}
