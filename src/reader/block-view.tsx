import type { ReactNode } from "react";

import type { ContentBlock } from "../core/document.ts";

interface BlockViewProps {
  block: ContentBlock;
  title: ReactNode;
  children: ReactNode;
}

/** Khung chung của một khối. Kiểu dáng do theme quyết, bám vào data-block và data-part. */
export function BlockView({ block, title, children }: BlockViewProps) {
  return (
    <section id={block.id} data-block={block.tag.toLowerCase()}>
      <div data-part="header">
        <strong data-part="label">
          {block.number ? `${block.label} ${block.number}` : block.label}
        </strong>
        {block.title ? <span data-part="title"> ({title})</span> : null}
        {block.levelLabel ? <span data-part="level"> · {block.levelLabel}</span> : null}
      </div>
      <div data-part="body">{children}</div>
    </section>
  );
}
