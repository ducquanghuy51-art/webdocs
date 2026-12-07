// Trang đối chiếu: hiện cùng nội dung bài bằng cách ghép thẻ của bản mẫu cũ, để hai file
// CSS mẫu gốc (app/reference/original-*.css) định kiểu. Đây là bản dựng lại, không phải
// trang cũ. Bản mẫu cũ không có đoạn mã tô màu và công thức đánh số theo cách này.
import { Fragment, type ReactNode } from "react";

import type { BlockNode, ContentBlock, InlineNode, LessonDocument } from "../../src/core/document";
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
          <span key={index} data-block="note" style={{ display: "block" }}>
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

const labelOf = (block: ContentBlock) =>
  block.number ? `${block.label} ${block.number}` : block.label;

function table(node: Extract<BlockNode, { type: "table" }>, key: number) {
  return (
    <div key={key} className="bang">
      <table>
        <thead>
          <tr>
            {node.header.map((cell, i) => (
              <th key={i}>{inline(cell)}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {node.rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, i) => (
                <td key={i}>{inline(cell)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function block(node: ContentBlock, key: number): ReactNode {
  if (node.tag === "Proof") {
    return (
      <details key={key} data-block="proof" open>
        <summary data-part="summary">{node.label}</summary>
        <div data-part="body">{blocks(node.children)}</div>
      </details>
    );
  }
  if (node.tag === "Equation") {
    return (
      <div key={key} className="equation" style={{ display: "flex", alignItems: "center" }}>
        <div style={{ flex: 1 }}>{blocks(node.children)}</div>
        <span>({node.number})</span>
      </div>
    );
  }
  return (
    <section key={key} data-block={node.tag.toLowerCase()}>
      <p data-part="head">
        <span data-part="label">{labelOf(node)}</span>
        {node.title ? <span data-part="title">{inline(node.title)}</span> : null}
        {node.levelLabel ? <span>· {node.levelLabel}</span> : null}
      </p>
      <div data-part="body">{blocks(node.children)}</div>
    </section>
  );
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
        const items = node.items.map((item, i) => (
          <li key={i}>
            {/* Bản mẫu cũ viết chữ thẳng trong mục danh sách, không bọc đoạn. */}
            {item.map((child, j) =>
              child.type === "paragraph" ? (
                <Fragment key={j}>{inline(child.children)}</Fragment>
              ) : (
                <Fragment key={j}>{blocks([child])}</Fragment>
              ),
            )}
          </li>
        ));
        return node.ordered ? <ol key={index}>{items}</ol> : <ul key={index}>{items}</ul>;
      }
      case "math":
        return <div key={index} dangerouslySetInnerHTML={{ __html: node.html }} />;
      case "table":
        return table(node, index);
      case "code":
        return (
          <figure key={index} className="code">
            <pre>
              <code>{node.lines.map((line) => line.map((t) => t.text).join("")).join("\n")}</code>
            </pre>
          </figure>
        );
      case "block":
        return block(node, index);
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
