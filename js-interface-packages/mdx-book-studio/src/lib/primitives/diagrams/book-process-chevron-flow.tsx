import type { CorePrimitiveProps } from "@webdocs/domain-visuals/contracts";

import { BookPrimitiveFrame } from "../surfaces/book-primitive-frame.tsx";
import { ItemText, PLAIN_LIST, itemBox } from "./book-diagram-item.tsx";

export type BookProcessChevronFlowProps = CorePrimitiveProps<"book", "ProcessChevronFlow">;

/** Vùng đọc hẹp thì dãy ngang thành dãy dọc, mũi tên quay xuống theo. */
const NARROW_CSS = `
[data-block="book-process-chevron-flow"] { container-type: inline-size; }
@container (max-width: 400px) {
  ol[data-orientation="horizontal"] > [data-part="step"] { flex: 1 1 100% !important; flex-direction: column !important; align-items: stretch !important; }
  ol[data-orientation="horizontal"] [data-part="arrow"] { rotate: 90deg; }
}
`;

/** Các bước nối tiếp. Bước không ghi `badge` được đánh số theo thứ tự. */
export function BookProcessChevronFlow({ steps, orientation = "horizontal", title, caption, className, style }: BookProcessChevronFlowProps) {
  const vertical = orientation === "vertical";
  return (
    <BookPrimitiveFrame block="book-process-chevron-flow" title={title} caption={caption} className={className} style={style}>
      <style>{NARROW_CSS}</style>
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
              <span data-part="arrow" aria-hidden="true" style={{ alignSelf: "center", color: "var(--theme-accent)", fontWeight: 700 }}>
                {vertical ? "↓" : "→"}
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    </BookPrimitiveFrame>
  );
}
