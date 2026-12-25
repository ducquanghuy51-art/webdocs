import type { GridLayoutProps } from "@webdocs/domain-visuals/contracts";
import type { CSSProperties } from "react";

import { LayoutStyles, space } from "../shell/layout-base.tsx";

export interface GridBlockLayoutProps extends GridLayoutProps {
  /** Các ô cao thấp khác nhau. Mặc định mỗi ô cao theo nội dung, không kéo giãn thành khoảng trống. */
  align?: CSSProperties["alignItems"];
}

/** Lưới nhiều ô: tối đa 2 cột khi hẹp dưới 40em, 1 cột khi dưới 30em. */
export function GridBlockLayout({ items, columns = 2, gap = 24, align = "start", className, style }: GridBlockLayoutProps) {
  if (items.length === 0) return null;
  return (
    <div data-layout="grid" className={className} style={style}>
      <LayoutStyles />
      <div data-part="tracks" style={{ "--bk-columns": columns, gap: space(gap), alignItems: align } as CSSProperties}>
        {items.map((item) => (
          <div
            key={item.id}
            data-part="cell"
            style={
              {
                "--bk-col-span": Math.min(item.colSpan ?? 1, columns),
                "--bk-row-span": item.rowSpan ?? 1,
                display: "flex",
                flexDirection: "column",
                gap: space(8),
              } as CSSProperties
            }
          >
            {item.eyebrow ? <div data-part="cell-eyebrow">{item.eyebrow}</div> : null}
            {item.title || item.badge ? (
              <div data-part="cell-heading" style={{ display: "flex", alignItems: "baseline", gap: space(8) }}>
                {item.badge ? <span data-part="cell-badge">{item.badge}</span> : null}
                {item.title ? <span data-part="cell-title">{item.title}</span> : null}
              </div>
            ) : null}
            <div data-part="cell-content">{item.content}</div>
            {item.footer ? <div data-part="cell-footer">{item.footer}</div> : null}
          </div>
        ))}
      </div>
    </div>
  );
}
