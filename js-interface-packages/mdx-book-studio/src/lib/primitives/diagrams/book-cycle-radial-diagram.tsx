import type { CorePrimitiveProps } from "@webdocs/domain-visuals/contracts";
import type { CSSProperties } from "react";

import { BookPrimitiveFrame, SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";
import { ItemText, PLAIN_LIST, itemBox } from "./book-diagram-item.tsx";

export type BookCycleRadialDiagramProps = CorePrimitiveProps<"book", "CycleRadialDiagram">;

/** Vòng tròn chỉ đủ chỗ cho chừng này nút; nhiều hơn thì xếp thành danh sách. */
const MAX_RING_NODES = 6;

/** Bề rộng vùng đọc từ đó trở lên mới đặt các nút lên vòng tròn; hẹp hơn thì là danh sách, chữ không co. */
const RING_CSS = `
[data-block="book-cycle-radial-diagram"] [data-part="stage"] { container-type: inline-size; }
@container (min-width: 400px) {
  [data-part="stage"] > [data-ring="true"] { display: block !important; position: relative; aspect-ratio: 1; }
  [data-ring="true"] [data-part="node"] { position: absolute; left: var(--x); top: var(--y); width: 30%; transform: translate(-50%, -50%); text-align: center; }
  [data-ring="true"] [data-part="circle"] { display: block !important; }
  [data-ring="true"] [data-part="center"] { position: absolute; left: 50%; top: 50%; width: 34%; transform: translate(-50%, -50%); }
}
`;

/** Chu trình khép kín, đọc theo chiều kim đồng hồ từ đỉnh. */
export function BookCycleRadialDiagram({ nodes, centerLabel, size = 480, title, caption, className, style }: BookCycleRadialDiagramProps) {
  const ring = nodes.length <= MAX_RING_NODES;
  return (
    <BookPrimitiveFrame block="book-cycle-radial-diagram" title={title} caption={caption} className={className} style={style}>
      <style>{RING_CSS}</style>
      <div data-part="stage" style={{ width: "100%", maxWidth: size, marginInline: "auto" }}>
        <div data-ring={ring} style={{ display: "flex", flexDirection: "column", gap: "var(--theme-space-8)" }}>
          <svg data-part="circle" aria-hidden="true" viewBox="0 0 100 100" style={{ display: "none", position: "absolute", inset: 0, width: "100%", height: "100%" }}>
            <circle cx={50} cy={50} r={35} fill="none" stroke="var(--theme-accent)" strokeWidth={0.6} strokeDasharray="1.5 1.5" />
          </svg>
          {centerLabel ? (
            <div data-part="center" style={{ textAlign: "center", fontWeight: 700, color: "var(--theme-text-primary)", overflowWrap: "anywhere" }}>
              {centerLabel.normalize("NFC")}
            </div>
          ) : null}
          <ol style={{ ...PLAIN_LIST, display: "contents" }}>
            {nodes.map((node, index) => {
              const angle = (index / nodes.length) * Math.PI * 2 - Math.PI / 2;
              const at = (value: number) => `${(50 + value * 35).toFixed(2)}%`;
              return (
                <li
                  key={node.id ?? index}
                  data-part="node"
                  data-emphasis={node.emphasis || undefined}
                  style={{ ...itemBox(node.emphasis), "--x": at(Math.cos(angle)), "--y": at(Math.sin(angle)) } as CSSProperties}
                >
                  <ItemText item={node} badge={node.badge ?? String(index + 1)} />
                </li>
              );
            })}
          </ol>
        </div>
        <div aria-hidden="true" style={{ fontSize: SMALL_TEXT, textAlign: "center", color: "var(--theme-text-secondary)", marginTop: "var(--theme-space-4)" }}>
          ↻ Lặp lại từ đầu
        </div>
      </div>
    </BookPrimitiveFrame>
  );
}
