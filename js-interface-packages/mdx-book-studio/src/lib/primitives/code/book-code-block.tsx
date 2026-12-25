import type { CodeBlockProps } from "@webdocs/domain-visuals/contracts";
import { Fragment, type CSSProperties, type ReactNode } from "react";

import { BookFrameCaption, BookFrameTitle } from "../surfaces/book-primitive-frame.tsx";

export type BookCodeBlockProps = CodeBlockProps;

// Màu và phông do theme đặt theo data-block="code". Giấy không cuộn được, nên khi in dòng dài phải xuống dòng.
const CSS = `
@media print {
  [data-block="code"] > [data-part="body"] { white-space: pre-wrap; overflow-wrap: anywhere; overflow: visible; }
}
`;

/** Khung chung của `BookCodeBlock` và `CodeView` (lớp nối với trình biên dịch). */
export function BookCodeFrame({
  language,
  title,
  caption,
  className,
  style,
  children,
}: {
  language: string;
  title?: string;
  caption?: ReactNode;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div data-block="code" data-language={language} className={className} style={style}>
      <style href="mdx-books-code" precedence="mdx-books">
        {CSS}
      </style>
      {title ? <BookFrameTitle>{title.normalize("NFC")}</BookFrameTitle> : null}
      {/* Cho phép đưa tiêu điểm vào để cuộn dòng dài bằng bàn phím. */}
      <pre data-part="body" tabIndex={0} aria-label={`Đoạn mã ${language}`}>
        <code>{children}</code>
      </pre>
      {caption ? <BookFrameCaption>{caption}</BookFrameCaption> : null}
    </div>
  );
}

/** "1,3-5" hoặc [1, 3] thành tập số dòng. */
function lineSet(spec: BookCodeBlockProps["highlightLines"]): ReadonlySet<number> {
  if (typeof spec !== "string") return new Set(spec);
  const lines = new Set<number>();
  for (const part of spec.split(",")) {
    const [from, to = from] = part.split("-").map((value) => Number.parseInt(value, 10));
    for (let line = from; line <= to; line += 1) lines.add(line);
  }
  return lines;
}

/** Mã viết tay trong TSX. Không tô màu cú pháp: việc đó do trình biên dịch sách làm. */
export function BookCodeBlock({ code, language = "text", highlightLines, showLineNumbers, ...frame }: BookCodeBlockProps) {
  const lines = code.replace(/\n$/, "").split("\n");
  const marked = lineSet(highlightLines);
  const byLine = showLineNumbers || marked.size > 0;
  return (
    <BookCodeFrame language={language} {...frame}>
      {byLine
        ? lines.map((line, index) => (
            <span
              key={index}
              data-part="code-line"
              data-highlighted={marked.has(index + 1) || undefined}
              style={{
                display: "grid",
                gridTemplateColumns: showLineNumbers ? `${String(lines.length).length + 2}ch 1fr` : "1fr",
                ...(marked.has(index + 1) ? { background: "var(--theme-accent-soft)", boxShadow: "inset 3px 0 var(--theme-accent)" } : null),
                paddingLeft: "var(--theme-space-8)",
              }}
            >
              {showLineNumbers ? (
                <span data-part="line-number" aria-hidden="true" style={{ userSelect: "none", color: "var(--theme-text-secondary)" }}>
                  {index + 1}
                </span>
              ) : null}
              <span>{line || " "}</span>
            </span>
          ))
        : lines.map((line, index) => (
            <Fragment key={index}>
              {index > 0 ? "\n" : null}
              {line}
            </Fragment>
          ))}
    </BookCodeFrame>
  );
}
