// Vẽ các khối của một bài. Dùng cho trang bài và cho ô xem nhanh.
import type { ReactNode } from "react";

import type { BlockNode, InlineNode } from "../../../../schema/document.ts";
import { BookBlockView } from "./book-block-view.tsx";
import { CodeView } from "../../../primitives/code/code-view.tsx";
import { BookExerciseView } from "../../templates/shared/book-exercise-view.tsx";
import type { AssetUrl, MediaUrl, SimulationUrl } from "../../../core/links/links.ts";
import { renderInline, type InlineContext } from "../../../primitives/typography/render-inline.tsx";
import { BookSolutionsTabs } from "../../templates/shared/book-solutions-tabs.tsx";
import { BookStatementList } from "./book-statement-list.tsx";


// dangerouslySetInnerHTML ở đây chỉ dùng cho HTML công thức do compiler tạo bằng KaTeX.

export interface BlockContext extends InlineContext {
  /** Mã neo của từng tiêu đề, để mục lục dẫn tới. */
  anchors: ReadonlyMap<BlockNode, string>;
  assetUrl?: AssetUrl;
  simulationUrl?: SimulationUrl;
  mediaUrl?: MediaUrl;
}
export function renderBookBlocks(nodes: BlockNode[], context: BlockContext): ReactNode {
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
      case "paragraph":
        return <p key={index}>{renderInline(node.children, context)}</p>;
      case "list": {
        const items = node.items.map((item, i) => <li key={i}>{renderBookBlocks(item, context)}</li>);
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
      case "statements":
        return <BookStatementList key={index} chapters={node.chapters} context={context} />;
      case "block":
        if (node.tag === "Exercise") {
          return (
            <BookExerciseView
              key={index}
              block={node}
              renderTitle={(title) => renderInline(title, context)}
              renderContent={(blocks) => renderBookBlocks(blocks, context)}
            />
          );
        }
        // Mỗi Way là một tab, nên Solutions tự dàn các con của nó.
        if (node.tag === "Solutions") {
          return (
            <BookSolutionsTabs
              key={index}
              label={node.label}
              tabs={node.children.flatMap((way) =>
                way.type === "block"
                  ? [
                      {
                        title: renderInline(way.title ?? [], context),
                        content: renderBookBlocks(way.children, context),
                      },
                    ]
                  : [],
              )}
            />
          );
        }
        return (
          <BookBlockView
            key={index}
            block={node}
            assetUrl={context.assetUrl}
            simulationUrl={context.simulationUrl}
            mediaUrl={context.mediaUrl}
            title={node.title ? renderInline(node.title, context) : null}
          >
            {renderBookBlocks(node.children, context)}
          </BookBlockView>
        );
    }
  });
}
