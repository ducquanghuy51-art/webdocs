// Ô của một mục sơ đồ: nhãn ngắn, tên, diễn giải. Mục được nhấn đổi nền và nét viền dày hơn, nên vẫn phân biệt khi in đen trắng.
import type { PrimitiveItem } from "@webdocs/domain-visuals/contracts";
import type { CSSProperties } from "react";

import { renderRichTokens } from "../typography/book-rich-math-text.tsx";

import { SMALL_TEXT } from "../surfaces/book-primitive-frame.tsx";

export const itemBox = (emphasis?: boolean): CSSProperties => ({
  boxSizing: "border-box",
  minWidth: 0,
  padding: "var(--theme-space-12)",
  borderRadius: "var(--theme-radius-md)",
  background: emphasis ? "var(--theme-surface-elevated)" : "var(--theme-surface)",
  border: emphasis ? "2px solid var(--theme-accent)" : "1px var(--theme-border-style) var(--theme-border)",
  color: "var(--theme-text-primary)",
  overflowWrap: "anywhere",
  lineHeight: 1.45,
  breakInside: "avoid",
});

export function ItemText({ item, badge = item.badge }: { item: PrimitiveItem; badge?: string }) {
  return (
    <>
      {badge ? (
        <div data-part="item-badge" style={{ fontSize: SMALL_TEXT, fontWeight: 700, fontVariantNumeric: "tabular-nums", color: "var(--theme-text-secondary)" }}>
          {renderRichTokens(badge.normalize("NFC"))}
        </div>
      ) : null}
      <div data-part="item-title" style={{ fontWeight: 700 }}>
        {renderRichTokens(item.title.normalize("NFC"))}
      </div>
      {item.detail ? (
        <div data-part="item-detail" style={{ fontSize: SMALL_TEXT, color: "var(--theme-text-secondary)", textWrap: "pretty" }}>
          {renderRichTokens(item.detail.normalize("NFC"))}
        </div>
      ) : null}
    </>
  );
}

/** Danh sách không dấu đầu dòng, không lề mặc định. */
export const PLAIN_LIST: CSSProperties = { listStyle: "none", margin: 0, padding: 0 };
