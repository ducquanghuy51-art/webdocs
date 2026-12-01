import { Fragment, type ReactNode } from "react";

import type { BlockNode, InlineNode, LessonDocument } from "../core/document.ts";
import { BlockView } from "./block-view.tsx";
import { LessonHeader, type HeaderStyle } from "./lesson-header.tsx";

// dangerouslySetInnerHTML chỉ dùng cho HTML công thức do compiler tạo bằng KaTeX.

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
      case "block":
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

export function LessonView({
  lesson,
  headerStyle = "A",
}: {
  lesson: LessonDocument;
  headerStyle?: HeaderStyle;
}) {
  return (
    <div data-part="shell">
      <article data-part="lesson">
        <LessonHeader lesson={lesson} style={headerStyle} />
        {renderBlocks(lesson.blocks, lesson.id)}
      </article>
    </div>
  );
}
