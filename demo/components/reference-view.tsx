// Trang đối chiếu: hiện cùng nội dung bài bằng tên lớp của bản mẫu cũ, để CSS mẫu gốc
// (app/reference/original-co-dien.css) định kiểu. Đây là bản dựng lại, không phải trang cũ.
import { Fragment, type ReactNode } from "react";

import type { BlockNode, InlineNode, LessonDocument } from "../../src/core/document";

function inline(nodes: InlineNode[]): ReactNode {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "text":
        return <Fragment key={index}>{node.value}</Fragment>;
      case "emphasis":
        return <em key={index}>{inline(node.children)}</em>;
      case "strong":
        return <strong key={index}>{inline(node.children)}</strong>;
      case "inlineCode":
        return <code key={index}>{node.value}</code>;
      case "inlineMath":
        return <span key={index} dangerouslySetInnerHTML={{ __html: node.html }} />;
      case "link":
        return (
          <a key={index} href={node.url}>
            {inline(node.children)}
          </a>
        );
      case "break":
        return <br key={index} />;
      case "ref":
        return (
          <span key={index} style={{ color: "var(--accent)" }}>
            {node.text}
          </span>
        );
    }
  });
}

function blocks(nodes: BlockNode[]): ReactNode {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "heading": {
        const Heading = node.depth === 2 ? "h2" : "h3";
        return <Heading key={index}>{inline(node.children)}</Heading>;
      }
      case "paragraph":
        return <p key={index}>{inline(node.children)}</p>;
      case "list": {
        const items = node.items.map((item, i) => <li key={i}>{blocks(item)}</li>);
        return node.ordered ? <ol key={index}>{items}</ol> : <ul key={index}>{items}</ul>;
      }
      case "math":
        return (
          <div key={index} className="equation" dangerouslySetInnerHTML={{ __html: node.html }} />
        );
      case "block": {
        const kind = node.tag === "Exercise" ? "bai-tap" : `block block-${node.tag.toLowerCase()}`;
        return (
          <div key={index} className={kind}>
            <div>
              <span className="block-label">
                {node.number ? `${node.label} ${node.number}` : node.label}
              </span>
              {node.title ? <span className="block-title"> {inline(node.title)}</span> : null}
              {node.levelLabel ? <span> · {node.levelLabel}</span> : null}
            </div>
            <div className="block-body">{blocks(node.children)}</div>
          </div>
        );
      }
    }
  });
}

export function ReferenceView({ lesson }: { lesson: LessonDocument }) {
  return (
    <div className="shell">
      <article>
        <h1>{lesson.title}</h1>
        {blocks(lesson.blocks)}
      </article>
    </div>
  );
}
