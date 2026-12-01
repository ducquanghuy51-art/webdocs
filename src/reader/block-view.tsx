import type { ReactNode } from "react";

import type { ContentBlock } from "../core/document.ts";

interface BlockViewProps {
  block: ContentBlock;
  title: ReactNode;
  children: ReactNode;
  /** Phần đứng sau thân khối, ví dụ gợi ý và lời giải của bài tập. */
  after?: ReactNode;
}

const heading = (block: ContentBlock) =>
  block.number ? `${block.label} ${block.number}` : block.label;

/** Nhãn, tên và mức độ. Ngoặc quanh tên do theme thêm. */
function headParts(block: ContentBlock, title: ReactNode) {
  return (
    <>
      <span data-part="label">{heading(block)}</span>
      {/* Dấu cách nằm ngoài phần tên, để ngoặc do theme thêm ôm sát tên. */}
      {block.title ? (
        <>
          {" "}
          <span data-part="title">{title}</span>
        </>
      ) : null}
      {block.levelLabel ? <span data-part="level"> · {block.levelLabel}</span> : null}
    </>
  );
}

/** Khung của một khối. Kiểu dáng do theme quyết, bám vào data-block và data-part. */
export function BlockView({ block, title, children, after }: BlockViewProps) {
  const kind = block.tag.toLowerCase();

  // Chứng minh thu gọn được, mở sẵn; trình duyệt lo bàn phím và trạng thái đóng mở.
  if (block.tag === "Proof") {
    return (
      <details id={block.id} data-block={kind} open>
        <summary data-part="summary">{headParts(block, title)}</summary>
        <div data-part="body">{children}</div>
      </details>
    );
  }
  if (block.tag === "Equation") {
    return (
      <div id={block.id} data-block={kind}>
        <div data-part="body">{children}</div>
        <span data-part="number">({block.number})</span>
      </div>
    );
  }
  // Thuật toán từng bước là danh sách có thứ tự; số bước do trình duyệt đánh.
  if (block.tag === "Steps") {
    return (
      <div data-block={kind}>
        {block.title ? (
          <div data-part="head">
            <span data-part="title">{title}</span>
          </div>
        ) : null}
        <ol data-part="body">{children}</ol>
      </div>
    );
  }
  if (block.tag === "Step") {
    return (
      <li data-block={kind}>
        <div data-part="body">{children}</div>
      </li>
    );
  }
  if (block.tag === "Table") {
    return (
      <figure id={block.id} data-block={kind}>
        <figcaption data-part="head">{headParts(block, title)}</figcaption>
        <div data-part="body">{children}</div>
      </figure>
    );
  }
  return (
    <section id={block.id} data-block={kind}>
      <div data-part="head">{headParts(block, title)}</div>
      <div data-part="body">{children}</div>
      {after}
    </section>
  );
}
