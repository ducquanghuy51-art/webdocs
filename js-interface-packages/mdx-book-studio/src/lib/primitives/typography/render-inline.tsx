import { Fragment, type ReactNode } from "react";

import type { InlineNode } from "../../../schema/document.ts";
import type { LessonHref, LinkComponent } from "../../core/links/links.ts";

// dangerouslySetInnerHTML chỉ dùng cho nội dung do compiler tạo: HTML công thức của KaTeX
// (ở đây) và SVG hình đã kiểm (block-view.tsx).

export interface InlineContext {
  /** Bài đang hiện. */
  lessonId: string;
  lessonHref?: LessonHref;
  Link: LinkComponent;
  /**
   * Chỉ lấy chữ, dùng khi chép tên mục vào mục lục: bỏ chú thích (không hiện hai lần) và
   * không tạo liên kết (không lồng liên kết vào liên kết).
   */
  textOnly?: boolean;
  /** Đang vẽ bên trong ô xem nhanh: dẫn chiếu chỉ là chữ, không mở ô chồng ô. */
  preview?: boolean;
}

/** Dấu câu, ngoặc và nháy đóng viết liền ngay sau công thức. */
const CLOSING_PUNCTUATION = /^[.,;:!?)\]}"'”’»…]+/;

/** Phần dấu câu ở đầu nút chữ đứng ngay sau công thức trong dòng. */
function gluedPunctuation(node: InlineNode | undefined, next: InlineNode | undefined): string {
  if (node?.type !== "inlineMath" || next?.type !== "text") return "";
  return CLOSING_PUNCTUATION.exec(next.value)?.[0] ?? "";
}

const KATEX_PART = '<span class="katex-base">';
const BREAK_POINT = '<span data-part="math-break">​</span>';

/** Đặt chỗ được ngắt dòng giữa các phần của công thức (KaTeX chia sẵn tại dấu =, +...). */
function withBreakPoints(html: string): string {
  let seen = 0;
  // Không đặt trước phần đầu tiên.
  return html.replaceAll(KATEX_PART, () => (seen++ ? BREAK_POINT + KATEX_PART : KATEX_PART));
}

function reference(node: Extract<InlineNode, { type: "ref" }>, context: InlineContext): ReactNode {
  const { lessonId, lessonHref, Link, textOnly, preview } = context;
  const plain = <span data-part="ref">{node.text}</span>;
  if (textOnly || preview) return plain;
  // Ô xem nhanh đọc hai thuộc tính này để biết cần lấy gì.
  const wanted = { "data-lesson": node.targetLesson, "data-target": node.target };

  // Đích là cả một bài thì không cần phần sau dấu #.
  const wholeLesson = node.target === node.targetLesson;
  if (node.targetLesson === lessonId) {
    return wholeLesson ? (
      plain
    ) : (
      <a href={`#${node.target}`} data-part="ref" {...wanted}>
        {node.text}
      </a>
    );
  }
  if (!lessonHref) return plain;
  const anchor = wholeLesson ? "" : `#${node.target}`;
  return (
    <Link href={`${lessonHref(node.targetLesson)}${anchor}`} data-part="ref" {...wanted}>
      {node.text}
    </Link>
  );
}

export function renderInline(nodes: InlineNode[], context: InlineContext): ReactNode {
  return nodes.map((node, index) => {
    switch (node.type) {
      case "text": {
        // Dấu câu đã được đưa vào khung của công thức đứng trước.
        const taken = gluedPunctuation(nodes[index - 1], node).length;
        return <Fragment key={index}>{node.value.slice(taken)}</Fragment>;
      }
      case "emphasis":
        return <em key={index}>{renderInline(node.children, context)}</em>;
      case "strong":
        return <strong key={index}>{renderInline(node.children, context)}</strong>;
      case "inlineCode":
        return <code key={index}>{node.value}</code>;
      case "inlineMath": {
        const punctuation = gluedPunctuation(node, nodes[index + 1]);
        if (!punctuation) {
          return <span key={index} dangerouslySetInnerHTML={{ __html: node.html }} />;
        }
        // Trình duyệt được phép ngắt dòng ngay sau công thức, làm dấu câu rớt xuống một
        // mình. Khung này không cho ngắt, trừ tại các chỗ đặt sẵn bên trong công thức.
        return (
          <span key={index} data-part="math-glue">
            <span dangerouslySetInnerHTML={{ __html: withBreakPoints(node.html) }} />
            {punctuation}
          </span>
        );
      }
      case "link":
        return context.textOnly ? (
          <Fragment key={index}>{renderInline(node.children, context)}</Fragment>
        ) : (
          <a key={index} href={node.url} rel="noreferrer">
            {renderInline(node.children, context)}
          </a>
        );
      case "break":
        return <br key={index} />;
      case "note":
        if (context.textOnly) return null;
        // Nội dung đứng ngay sau số, để trình đọc màn hình đọc đúng chỗ. CSS đưa ra lề
        // trên màn hình rộng. Chỉ dùng thẻ span vì chú thích nằm trong đoạn văn.
        return (
          <Fragment key={index}>
            <sup data-part="note-ref">{node.number}</sup>
            <span data-part="note" role="note">
              <sup data-part="note-number">{node.number}</sup>{" "}
              {node.paragraphs.map((paragraph, i) => (
                <span key={i} data-part="note-paragraph">
                  {renderInline(paragraph, context)}
                </span>
              ))}
            </span>
          </Fragment>
        );
      case "ref":
        return <Fragment key={index}>{reference(node, context)}</Fragment>;
    }
  });
}
