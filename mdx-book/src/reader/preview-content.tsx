"use client";

// Phần nội dung trong ô xem nhanh.
import type { BlockNode, ContentBlock } from "../core/document.ts";
import type { PreviewContent } from "../core/preview.ts";
import { romanNumeral } from "./lesson-header.tsx";
import type { AssetUrl } from "./links.ts";
import { renderBlocks, type BlockContext } from "./render-blocks.tsx";

/**
 * Bản chép của đích không mang `id`, để trang không có hai phần tử trùng `id` và dẫn chiếu
 * vẫn tới bản gốc. Mã bên trong hình cũng được đổi tên.
 */
export function withoutIds(node: BlockNode): BlockNode {
  if (node.type === "list") {
    return { ...node, items: node.items.map((item) => item.map(withoutIds)) };
  }
  if (node.type !== "block") return node;
  const { id: _id, figure, children, ...rest } = node;
  return {
    ...rest,
    ...(figure
      ? { figure: { ...figure, svg: figure.svg.replaceAll("mdxfig-", "mdxfig-preview-") } }
      : {}),
    children: children.map(withoutIds),
  } as ContentBlock;
}

export function PreviewBody({ content, assetUrl }: { content: PreviewContent; assetUrl?: AssetUrl }) {
  const context: BlockContext = {
    lessonId: "",
    Link: "a",
    anchors: new Map(),
    preview: true,
    assetUrl,
  };
  if (content.kind === "hidden") {
    return <p data-part="notice">Nội dung này nằm trong gợi ý hoặc lời giải nên không xem nhanh.</p>;
  }
  if (content.kind === "lesson") {
    return (
      <>
        {/* Trang phụ không thuộc chương nào. */}
        {content.chapterNumber > 0 ? (
          <p data-part="chapter-line">
            Chương {romanNumeral(content.chapterNumber)} · {content.chapterTitle}
          </p>
        ) : null}
        <p data-part="lesson-name">{content.title}</p>
        {content.objectives ? renderBlocks([withoutIds(content.objectives)], context) : null}
      </>
    );
  }
  return <>{renderBlocks([withoutIds(content.block)], context)}</>;
}
