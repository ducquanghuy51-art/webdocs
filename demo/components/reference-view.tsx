// Trang đối chiếu: hiện cùng nội dung bài bằng tên lớp của bản mẫu cũ, để CSS mẫu gốc
// (app/reference/original-co-dien.css) định kiểu. Đây là bản dựng lại, không phải trang cũ.
import { Fragment, type ReactNode } from "react";

import type { BlockNode, InlineNode, LessonDocument } from "../../src/core/document";
import { romanNumeral } from "../../src/reader/lesson-header";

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
      case "note":
        return (
          <span key={index} className="note" style={{ display: "block" }}>
            {node.number}.{" "}
            {node.paragraphs.map((paragraph, i) => (
              <span key={i}>{inline(paragraph)} </span>
            ))}
          </span>
        );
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
        {/* Đầu chương theo cách ghép thẻ của bản mẫu cũ (bản cũ mỗi chương một trang). */}
        <header className="chapter">
          <p className="chapter-kicker">
            <span>Chương</span>
            <span className="chapter-roman">{romanNumeral(lesson.chapterNumber)}</span>
          </p>
          <h1>{lesson.chapterTitle}</h1>
          <svg className="ornament" viewBox="0 0 240 24" aria-hidden="true">
            <path pathLength={1} d="M20 10h82M138 10h82M44 15h58M138 15h58" />
            <path className="dac" d="M120 4l8 8-8 8-8-8z" />
            <circle cx="106" cy="12.5" r="1.6" />
            <circle cx="134" cy="12.5" r="1.6" />
          </svg>
        </header>
        {blocks(lesson.blocks)}
      </article>
    </div>
  );
}
