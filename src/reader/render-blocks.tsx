// Vẽ các khối của một bài. Dùng cho trang bài và cho ô xem nhanh.
import type { ReactNode } from "react";

import type { BlockNode, InlineNode } from "../core/document.ts";
import { BlockView } from "./block-view.tsx";
import { CodeView } from "./code-view.tsx";
import { ExerciseView } from "./exercise-view.tsx";
import { PreviewParagraph } from "./preview-paragraph.tsx";
import { renderInline, type InlineContext } from "./render-inline.tsx";
import { SolutionsTabs } from "./solutions-tabs.tsx";

const hasReference = (nodes: InlineNode[]): boolean =>
  nodes.some((node) => node.type === "ref" || ("children" in node && hasReference(node.children)));
// dangerouslySetInnerHTML ở đây chỉ dùng cho HTML công thức do compiler tạo bằng KaTeX.

export interface BlockContext extends InlineContext {
  /** Mã neo của từng tiêu đề, để mục lục dẫn tới. */
  anchors: ReadonlyMap<BlockNode, string>;
}
export function renderBlocks(nodes: BlockNode[], context: BlockContext): ReactNode {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "heading": {
        const Heading = node.depth === 2 ? "h2" : "h3";
        return (
          <Heading key={index} id={context.anchors.get(node)}>
            {renderInline(node.children, context)}
          </Heading>
        );
      }
      case "paragraph": {
        const content = renderInline(node.children, context);
        // Đoạn có dẫn chiếu có thể được ô xem nhanh chèn vào ngay bên dưới.
        return !context.textOnly && !context.preview && hasReference(node.children) ? (
          <PreviewParagraph key={index}>{content}</PreviewParagraph>
        ) : (
          <p key={index}>{content}</p>
        );
      }
      case "list": {
        const items = node.items.map((item, i) => <li key={i}>{renderBlocks(item, context)}</li>);
        return node.ordered ? (
          <ol key={index} start={node.start}>
            {items}
          </ol>
        ) : (
          <ul key={index}>{items}</ul>
        );
      }
      case "math":
        return <div key={index} data-part="math" dangerouslySetInnerHTML={{ __html: node.html }} />;
      case "table": {
        const cells = (row: InlineNode[][], Cell: "th" | "td") =>
          row.map((cell, column) => (
            <Cell
              key={column}
              scope={Cell === "th" ? "col" : undefined}
              style={node.align[column] ? { textAlign: node.align[column] } : undefined}
            >
              {renderInline(cell, context)}
            </Cell>
          ));
        return (
          // Bảng rộng cuộn trong khung riêng, cuộn được bằng bàn phím.
          <div key={index} data-part="table-scroll" role="region" aria-label="Bảng" tabIndex={0}>
            <table>
              <thead>
                <tr>{cells(node.header, "th")}</tr>
              </thead>
              <tbody>
                {node.rows.map((row, i) => (
                  <tr key={i}>{cells(row, "td")}</tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      }
      case "code":
        return <CodeView key={index} node={node} />;
      case "block":
        if (node.tag === "Exercise") {
          return (
            <ExerciseView
              key={index}
              block={node}
              renderTitle={(title) => renderInline(title, context)}
              renderContent={(blocks) => renderBlocks(blocks, context)}
            />
          );
        }
        // Mỗi Way là một tab, nên Solutions tự dàn các con của nó.
        if (node.tag === "Solutions") {
          return (
            <SolutionsTabs
              key={index}
              label={node.label}
              tabs={node.children.flatMap((way) =>
                way.type === "block"
                  ? [
                      {
                        title: renderInline(way.title ?? [], context),
                        content: renderBlocks(way.children, context),
                      },
                    ]
                  : [],
              )}
            />
          );
        }
        return (
          <BlockView
            key={index}
            block={node}
            title={node.title ? renderInline(node.title, context) : null}
          >
            {renderBlocks(node.children, context)}
          </BlockView>
        );
    }
  });
}
