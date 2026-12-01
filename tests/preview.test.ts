// Đáp án mong đợi lấy từ plan.md (M2 nhóm 3).
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { compileBook } from "../src/compiler/read-book";
import type { LessonDocument } from "../src/core/document";
import { findPreview, type PreviewContent } from "../src/core/preview";
import { LessonView } from "../src/reader/lesson-view";
import { PreviewProvider } from "../src/reader/preview";
import { PreviewBody } from "../src/reader/preview-content";
import { placePopup } from "../src/reader/preview-position";

const wrap = (tag: string, inner: string, attributes = "") =>
  `<${tag}${attributes}>\n\n${inner}\n\n</${tag}>`;

const BODY = [
  wrap("Objectives", "- MUC-TIEU"),
  "Mở đầu BI-MAT-NGOAI-DICH, xem <Ref to=\"def-a\" />.",
  wrap("Definition", "NOI-DUNG-DINH-NGHIA.[^n] Xem <Ref to=\"thm-b\" />.", ' id="def-a"'),
  wrap("Theorem", "NOI-DUNG-DINH-LY.", ' id="thm-b"'),
  wrap("Figure", "Chú thích hình.", ' id="fig-a" src="./a.fig.ts" alt="Mô tả"'),
  wrap(
    "Exercise",
    [
      "DE-BAI.",
      wrap("Hint", "DAP-AN-GOI-Y."),
      wrap("Solution", `DAP-AN-LOI-GIAI.\n\n${wrap("Equation", "$$\nx\n$$", ' id="eq-in-solution"')}`),
    ].join("\n\n"),
    ' id="exr-a"',
  ),
  "- mục\n\n  " + "chữ",
  "[^n]: GHI-CHU-TRONG-KHOI.",
].join("\n\n");

let root = "";
let lesson: LessonDocument;

beforeAll(() => {
  root = mkdtempSync(path.join(tmpdir(), "mdx-books-preview-"));
  writeFileSync(path.join(root, "book.yaml"), "id: b\ntitle: S\ntheme: classic\nchapters:\n  - c\n");
  mkdirSync(path.join(root, "c", "l"), { recursive: true });
  writeFileSync(path.join(root, "c", "chapter.yaml"), "id: chap\ntitle: Tên chương\nlessons:\n  - l\n");
  writeFileSync(path.join(root, "c", "l", "lesson.mdx"), `---\nid: bai\ntitle: Tên bài\n---\n\n${BODY}\n`);
  writeFileSync(
    path.join(root, "c", "l", "a.fig.ts"),
    'export default (c) => `<svg viewBox="0 0 10 10"><defs><clipPath id="${c.idPrefix}-c"><rect width="1" height="1"/></clipPath></defs><g clip-path="url(#${c.idPrefix}-c)"></g></svg>`;\n',
  );
  lesson = compileBook(root).lessons[0]!;
}, 60_000);

afterAll(() => rmSync(root, { recursive: true, force: true }));

const text = (content: PreviewContent | null) => JSON.stringify(content);
const render = (content: PreviewContent) => renderToStaticMarkup(createElement(PreviewBody, { content }));

describe("cắt đúng phần đích", () => {
  it("khối: chỉ có khối đó cùng ghi chú của nó, không kèm phần khác của bài", () => {
    const data = text(findPreview(lesson, "def-a"));
    expect(data).toContain("NOI-DUNG-DINH-NGHIA");
    expect(data).toContain("GHI-CHU-TRONG-KHOI");
    for (const other of ["BI-MAT-NGOAI-DICH", "NOI-DUNG-DINH-LY", "DE-BAI", "DAP-AN", "MUC-TIEU"]) {
      expect(data).not.toContain(other);
    }
  });

  it("bài tập: chỉ đề bài, không gợi ý, không lời giải", () => {
    const data = text(findPreview(lesson, "exr-a"));
    expect(data).toContain("DE-BAI");
    expect(data).not.toContain("DAP-AN");
    expect(data).not.toContain("eq-in-solution");
  });

  it("đích nằm trong lời giải: không trả về nội dung nào", () => {
    expect(findPreview(lesson, "eq-in-solution")).toEqual({ kind: "hidden" });
  });

  it("cả bài: tên chương, tên bài, mục tiêu; không kèm thân bài", () => {
    const content = findPreview(lesson, "bai")!;
    expect(content).toMatchObject({ kind: "lesson", chapterNumber: 1, chapterTitle: "Tên chương", title: "Tên bài" });
    expect(text(content)).toContain("MUC-TIEU");
    expect(text(content)).not.toContain("NOI-DUNG");
  });

  it("không có đích thì trả null", () => {
    expect(findPreview(lesson, "khong-co")).toBeNull();
  });

  it("không làm đổi dữ liệu gốc của bài", () => {
    const before = JSON.stringify(lesson);
    for (const id of ["exr-a", "def-a", "bai"]) render(findPreview(lesson, id)!);
    expect(JSON.stringify(lesson)).toBe(before);
  });
});

describe("nội dung trong ô", () => {
  it("không mang id, để trang không có hai phần tử trùng id", () => {
    expect(render(findPreview(lesson, "def-a")!)).not.toMatch(/\sid="/);
  });

  it("hình trong ô đổi tên mã bên trong, và vẫn trỏ đúng vào nhau", () => {
    const markup = render(findPreview(lesson, "fig-a")!);
    expect(markup).toContain('id="mdxfig-preview-bai-1-c"');
    expect(markup).toContain("url(#mdxfig-preview-bai-1-c)");
    expect(markup).not.toContain('"mdxfig-bai-1');
  });

  it("dẫn chiếu trong ô chỉ là chữ", () => {
    const markup = render(findPreview(lesson, "def-a")!);
    expect(markup).toContain('<span data-part="ref">Định lý');
    expect(markup).not.toContain("<a ");
  });

  it("bài tập trong ô không có dòng gợi ý, lời giải", () => {
    const markup = render(findPreview(lesson, "exr-a")!);
    expect(markup).toContain("DE-BAI");
    expect(markup).not.toContain("<details");
  });
});

describe("trang bài", () => {
  const refs = (markup: string) =>
    [...markup.matchAll(/<a [^>]*data-part="ref"[^>]*>/g)].map((m) => m[0]);

  it("dẫn chiếu vẫn là liên kết thường, mang id bài và id đích", () => {
    const markup = renderToStaticMarkup(createElement(LessonView, { lesson }));
    expect(refs(markup)[0]).toBe('<a href="#def-a" data-part="ref" data-lesson="bai" data-target="def-a">');
  });

  it("không bật xem nhanh thì đoạn văn không có gì thêm", () => {
    expect(renderToStaticMarkup(createElement(LessonView, { lesson }))).not.toContain("data-preview-slot");
  });

  it("bật xem nhanh: chưa bấm thì không có ô, không có nội dung lấy thêm", () => {
    let calls = 0;
    const markup = renderToStaticMarkup(
      createElement(
        PreviewProvider,
        { load: async () => ((calls += 1), { status: "locked" as const }), children: createElement(LessonView, { lesson }) },
      ),
    );
    expect(markup).not.toContain('data-block="ref-preview"');
    expect(markup).toContain("data-preview-slot");
    expect(calls).toBe(0);
  });
});

describe("vị trí ô nổi", () => {
  const popup = { width: 500, height: 300 };
  const screen = { width: 1000, height: 800 };

  it("đủ chỗ thì nằm dưới dẫn chiếu", () => {
    expect(placePopup({ top: 100, bottom: 120, left: 200 }, popup, screen)).toEqual({ top: 128, left: 200 });
  });

  it("sát đáy thì lật lên trên", () => {
    expect(placePopup({ top: 700, bottom: 720, left: 200 }, popup, screen)).toEqual({ top: 392, left: 200 });
  });

  it("sát mép phải thì lùi vào, không tràn màn hình", () => {
    expect(placePopup({ top: 100, bottom: 120, left: 950 }, popup, screen).left).toBe(488);
  });

  it("trên và dưới đều không đủ thì vẫn nằm trong màn hình", () => {
    const { top } = placePopup({ top: 200, bottom: 220, left: 20 }, { width: 500, height: 600 }, screen);
    expect(top).toBe(188);
  });

  it("màn hình hẹp để CSS đặt tấm ở mép dưới", () => {
    expect(placePopup({ top: 1, bottom: 2, left: 3 }, popup, { width: 375, height: 800 })).toEqual({});
  });
});

describe("chạy trên trình duyệt", () => {
  it.each(["preview.tsx", "preview-content.tsx", "preview-paragraph.tsx", "preview-context.ts"])("%s", (name) => {
    expect(readFileSync(path.join("src/reader", name), "utf8").startsWith('"use client";')).toBe(true);
  });

  it("phần tự mở nội dung ẩn bỏ qua cú bấm mà ô xem nhanh đã giữ lại", () => {
    expect(readFileSync("src/reader/use-ref-target.ts", "utf8")).toContain("event.defaultPrevented");
  });
});
