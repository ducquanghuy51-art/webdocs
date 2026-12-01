import { Fragment, type ReactNode } from "react";

import type { BlockNode, InlineNode, LessonDocument } from "../core/document.ts";
import { BlockView } from "./block-view.tsx";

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

export function LessonView({ lesson }: { lesson: LessonDocument }) {
  return (
    <article data-part="lesson">
      <h1>{lesson.title}</h1>
      {renderBlocks(lesson.blocks, lesson.id)}
    </article>
  );
}
