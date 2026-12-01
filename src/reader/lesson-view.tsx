import { Fragment, type ReactNode } from "react";

import type { BlockNode, InlineNode, LessonDocument } from "../core/document.ts";
import { BlockView } from "./block-view.tsx";
import { CodeView } from "./code-view.tsx";
import { ExerciseView } from "./exercise-view.tsx";
import { LessonHeader } from "./lesson-header.tsx";
import { SolutionsTabs } from "./solutions-tabs.tsx";

// dangerouslySetInnerHTML chỉ dùng cho nội dung do compiler tạo: HTML công thức của KaTeX
// (ở đây) và SVG hình đã kiểm (block-view.tsx).

function renderInline(nodes: InlineNode[], lessonId: string): ReactNode {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "text":
        return <Fragment key={index}>{node.value}</Fragment>;
      case "emphasis":
        return <em key={index}>{renderInline(node.children, lessonId)}</em>;
      case "strong":
        return <strong key={index}>{renderInline(node.children, lessonId)}</strong>;
      case "inlineCode":
        return <code key={index}>{node.value}</code>;
      case "inlineMath":
        return <span key={index} dangerouslySetInnerHTML={{ __html: node.html }} />;
      case "link":
        return (
          <a key={index} href={node.url} rel="noreferrer">
            {renderInline(node.children, lessonId)}
          </a>
        );
      case "break":
        return <br key={index} />;
      case "note":
        // Nội dung đứng ngay sau số, để trình đọc màn hình đọc đúng chỗ. CSS đưa ra lề
        // trên màn hình rộng. Chỉ dùng thẻ span vì chú thích nằm trong đoạn văn.
        return (
          <Fragment key={index}>
            <sup data-part="note-ref">{node.number}</sup>
            <span data-part="note" role="note">
              <sup data-part="note-number">{node.number}</sup>{" "}
              {node.paragraphs.map((paragraph, i) => (
                <span key={i} data-part="note-paragraph">
                  {renderInline(paragraph, lessonId)}
                </span>
              ))}
            </span>
          </Fragment>
        );
      case "ref":
        // Chuyển sang bài khác thuộc M2; hiện mới liên kết trong cùng bài.
        return node.targetLesson === lessonId && node.target !== lessonId ? (
          <a key={index} href={`#${node.target}`} data-part="ref">
            {node.text}
          </a>
        ) : (
          <span key={index} data-part="ref">
            {node.text}
          </span>
        );
    }
  });
}

function renderBlocks(nodes: BlockNode[], lessonId: string): ReactNode {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "heading": {
        const Heading = node.depth === 2 ? "h2" : "h3";
        return <Heading key={index}>{renderInline(node.children, lessonId)}</Heading>;
      }
      case "paragraph":
        return <p key={index}>{renderInline(node.children, lessonId)}</p>;
      case "list": {
        const items = node.items.map((item, i) => <li key={i}>{renderBlocks(item, lessonId)}</li>);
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
              {renderInline(cell, lessonId)}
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
              renderTitle={(title) => renderInline(title, lessonId)}
              renderContent={(blocks) => renderBlocks(blocks, lessonId)}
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
                        title: renderInline(way.title ?? [], lessonId),
                        content: renderBlocks(way.children, lessonId),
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
            title={node.title ? renderInline(node.title, lessonId) : null}
          >
            {renderBlocks(node.children, lessonId)}
          </BlockView>
        );
    }
  });
}

export function LessonView({ lesson }: { lesson: LessonDocument }) {
  return (
    <div data-part="shell">
      <article data-part="lesson">
        <LessonHeader lesson={lesson} />
        {renderBlocks(lesson.blocks, lesson.id)}
      </article>
    </div>
  );
}
