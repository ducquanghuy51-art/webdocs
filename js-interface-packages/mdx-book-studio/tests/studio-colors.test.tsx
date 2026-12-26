import { readFileSync } from "node:fs";

import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";

import { ReaderPrintA4Lab } from "../src/app/lab/ReaderPrintA4Lab";
import { BOOK_READING_MODES } from "../src/lib/core/tokens/reading-modes";

describe("màu của khung studio lấy từ theme, không viết cứng", () => {
  it.each([
    "src/app/lab/BookTocCompilerLab.tsx",
    "src/app/lab/PageTurnFlowLab.tsx",
    "src/app/lab/ReaderPrintA4Lab.tsx",
    "src/app/preview.css",
  ])("%s", (file) => {
    expect(readFileSync(file, "utf8").match(/#[0-9a-fA-F]{3,8}\b|rgba?\(/g) ?? []).toEqual([]);
  });

  it.each(BOOK_READING_MODES.map((mode) => mode.id))("lab A4 áp đúng kiểu đọc %s cho vùng xem web, bản in luôn là giấy", (mode) => {
    const html = renderToStaticMarkup(createElement(ReaderPrintA4Lab, { paperTheme: mode, onChoosePaperTheme: () => {} }));
    const applied = [...html.matchAll(/data-theme="(\w+)"/g)].map((m) => m[1]);
    expect(applied).toEqual([mode, "paper"]);
  });
});
