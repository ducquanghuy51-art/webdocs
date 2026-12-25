// Tô màu mã lúc build, theo kiểu tiết chế của bản mẫu cũ: chỉ chuỗi, số và tên hàm.
import { createHighlighterCoreSync, type HighlighterCore } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";
import bash from "shiki/langs/bash.mjs";
import c from "shiki/langs/c.mjs";
import cpp from "shiki/langs/cpp.mjs";
import css from "shiki/langs/css.mjs";
import html from "shiki/langs/html.mjs";
import java from "shiki/langs/java.mjs";
import javascript from "shiki/langs/javascript.mjs";
import json from "shiki/langs/json.mjs";
import pascal from "shiki/langs/pascal.mjs";
import python from "shiki/langs/python.mjs";
import sql from "shiki/langs/sql.mjs";
import typescript from "shiki/langs/typescript.mjs";

import type { CodeToken } from "../../../../schema/document.ts";
import type { CodeLanguage } from "../../../../schema/languages.ts";

// Màu giả, chỉ dùng để biết mỗi mẩu mã thuộc loại nào; màu thật do theme quyết.
const MARKS: Record<string, NonNullable<CodeToken["kind"]>> = {
  "#000001": "string",
  "#000002": "number",
  "#000003": "function",
};

const MARKER_THEME = {
  name: "mdx-books-kinds",
  type: "light" as const,
  colors: { "editor.foreground": "#000000", "editor.background": "#ffffff" },
  tokenColors: [
    { scope: ["string"], settings: { foreground: "#000001" } },
    { scope: ["constant.numeric"], settings: { foreground: "#000002" } },
    // "meta.function-call.generic": ngữ pháp Python dùng tên này cho lời gọi hàm tự viết;
    // thiếu nó thì Python tô khác các ngôn ngữ còn lại.
    {
      scope: ["entity.name.function", "support.function", "meta.function-call.generic"],
      settings: { foreground: "#000003" },
    },
  ],
};

let highlighter: HighlighterCore | undefined;

function getHighlighter(): HighlighterCore {
  highlighter ??= createHighlighterCoreSync({
    themes: [MARKER_THEME],
    langs: [bash, c, cpp, css, html, java, javascript, json, pascal, python, sql, typescript],
    engine: createJavaScriptRegexEngine(),
  });
  return highlighter;
}

/** Gộp các mẩu liền nhau cùng loại, để dữ liệu gọn. */
function merge(tokens: CodeToken[]): CodeToken[] {
  const result: CodeToken[] = [];
  for (const token of tokens) {
    const previous = result[result.length - 1];
    if (previous && previous.kind === token.kind) previous.text += token.text;
    else result.push({ ...token });
  }
  return result;
}

/**
 * Giới hạn thời gian tô MỘT dòng, mili giây. `shiki` mặc định 500 ms: quá thì bỏ dở dòng và trả phần còn lại thành một mẩu
 * không tô. Lần tô đầu tiên của một ngôn ngữ phải dựng các biểu thức chính quy (C++ mất hơn 500 ms), nên dòng đầu tiên bị cắt
 * (ví dụ số `1` trong `x - 1` mất màu) và kết quả còn phụ thuộc máy nhanh hay chậm. 60 giây chỉ để chặn biểu thức chạy mãi.
 * Xem docs/reviews/2026-12-02-reading-speed.md mục 2.7.
 */
const LINE_TIME_LIMIT_MS = 60_000;

export function highlightCode(code: string, language: CodeLanguage): CodeToken[][] {
  if (language === "text") {
    return code.split("\n").map((line) => (line ? [{ text: line }] : []));
  }
  return getHighlighter()
    .codeToTokensBase(code, { lang: language, theme: MARKER_THEME.name, tokenizeTimeLimit: LINE_TIME_LIMIT_MS })
    .map((line) =>
      merge(
        line.map((token): CodeToken => {
          const kind = MARKS[token.color?.toLowerCase() ?? ""];
          return kind ? { text: token.content, kind } : { text: token.content };
        }),
      ),
    );
}
