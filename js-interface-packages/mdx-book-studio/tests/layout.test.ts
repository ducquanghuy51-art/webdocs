// Đáp án mong đợi lấy từ plan.md (M1 nhóm 2) và CSS mẫu cũ chép nguyên văn.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/lib/book/compiler/cli/errors";
import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { FORMAT_VERSION, type InlineNode, type LessonDocument } from "../src/schema/document";
import { romanNumeral } from "../src/lib/book/stage/view/book-lesson-header";
import { BookLessonView } from "../src/lib/book/stage/view/book-lesson-view";

const created: string[] = [];
afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

/** Sách tạm: mỗi phần tử ngoài là một chương, mỗi chuỗi là thân của một bài. */
function build(chapters: string[][]): LessonDocument[] {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-layout-"));
  created.push(root);
  writeFileSync(
    path.join(root, "book.yaml"),
    `id: b\ntitle: Sách\ntheme: editorial\nchapters:\n${chapters.map((_, c) => `  - c${c + 1}\n`).join("")}`,
  );
  chapters.forEach((lessons, c) => {
    const chapter = path.join(root, `c${c + 1}`);
    mkdirSync(chapter);
    writeFileSync(
      path.join(chapter, "chapter.yaml"),
      `id: chap-${c + 1}\ntitle: Chương thử ${c + 1}\nlessons:\n${lessons.map((_, i) => `  - l${i + 1}\n`).join("")}`,
    );
    lessons.forEach((body, i) => {
      mkdirSync(path.join(chapter, `l${i + 1}`));
      writeFileSync(
        path.join(chapter, `l${i + 1}`, "lesson.mdx"),
        `---\nid: lesson-${c + 1}-${i + 1}\ntitle: Tên bài ${c + 1}.${i + 1}\n---\n\n${body}\n`,
      );
    });
  });
  return compileBook(root).lessons;
}

const one = (body: string) => build([[body]])[0]!;

function errorOf(body: string): string {
  try {
    one(body);
  } catch (error) {
    if (error instanceof CompileError) return error.message;
    throw error;
  }
  throw new Error("Lẽ ra phải báo lỗi.");
}

type Note = Extract<InlineNode, { type: "note" }>;

function notesOf(value: unknown): Note[] {
  if (Array.isArray(value)) return value.flatMap(notesOf);
  if (typeof value !== "object" || value === null) return [];
  const own = (value as { type?: string }).type === "note" ? [value as Note] : [];
  return [...own, ...Object.values(value).flatMap(notesOf)];
}

const plain = (note: Note) =>
  note.paragraphs.map((p) => p.map((n) => ("value" in n ? n.value : "")).join("")).join(" | ");

describe("chú thích", () => {
  it("đánh số theo thứ tự đọc, không theo thứ tự định nghĩa, kể cả trong khối và danh sách", () => {
    const lesson = one(
      [
        "Đầu.[^b]",
        "",
        "<Definition>",
        "",
        "Trong khối.[^a]",
        "",
        "</Definition>",
        "",
        "- Trong danh sách.[^c]",
        "",
        "[^a]: Chú thích A.",
        "[^b]: Chú thích B.",
        "[^c]: Chú thích C.",
      ].join("\n"),
    );
    expect(notesOf(lesson.blocks).map((n) => [n.number, plain(n)])).toEqual([
      [1, "Chú thích B."],
      [2, "Chú thích A."],
      [3, "Chú thích C."],
    ]);
  });

  it("số đếm lại ở mỗi bài", () => {
    const body = "Chữ.[^x]\n\n[^x]: Nội dung.";
    expect(build([[body, body]]).map((l) => notesOf(l.blocks).map((n) => n.number))).toEqual([[1], [1]]);
  });

  it.each([
    ["thiếu định nghĩa", "Chữ.[^x]", /không có phần định nghĩa/],
    ["định nghĩa thừa", "Chữ.\n\n[^x]: Nội dung.", /không được dùng/],
    ["dùng hai lần", "A.[^x] B.[^x]\n\n[^x]: Nội dung.", /dùng hai lần/],
    ["định nghĩa hai lần", "A.[^x]\n\n[^x]: Một.\n\n[^x]: Hai.", /hai lần/],
    ["lồng chú thích", "A.[^x]\n\n[^x]: Có.[^y]\n\n[^y]: Nữa.", /bên trong chú thích/],
    ["danh sách trong chú thích", "A.[^x]\n\n[^x]: - mục", /chỉ gồm đoạn văn/],
  ])("%s thì báo lỗi", (_name, body, message) => {
    expect(errorOf(body)).toMatch(message);
  });

  it.each([
    ["gạch ngang chữ", "Chữ ~~bỏ~~.", /Gạch ngang chữ/],
    ["ô đánh dấu", "- [ ] việc", /Ô đánh dấu/],
  ])("thứ remark-gfm đọc được nhưng chưa hỗ trợ (%s) vẫn báo lỗi", (_name, body, message) => {
    expect(errorOf(body)).toMatch(message);
  });
});

describe("dữ liệu chương", () => {
  it("bài mang tên chương và vị trí trong chương", () => {
    const lessons = build([["A.", "B."], ["C."]]);
    expect(lessons.map((l) => [l.formatVersion, l.chapterNumber, l.chapterTitle, l.lessonIndex])).toEqual([
      [FORMAT_VERSION, 1, "Chương thử 1", 1],
      [FORMAT_VERSION, 1, "Chương thử 1", 2],
      [FORMAT_VERSION, 2, "Chương thử 2", 1],
    ]);
  });

  it("số La Mã", () => {
    expect([1, 2, 4, 9, 14, 40, 1994].map(romanNumeral)).toEqual(
      ["I", "II", "IV", "IX", "XIV", "XL", "MCMXCIV"],
    );
  });
});

// Phương án A trong bảng ở plan.md, chủ dự án đã chọn.
describe("đầu trang bài", () => {
  it.each([
    ["bài đầu chương", 0, { bigNumber: true, smallLine: false, ornament: true }],
    ["bài sau", 1, { bigNumber: false, smallLine: true, ornament: false }],
  ] as const)("%s", (_name, index, expected) => {
    const lesson = build([["A.", "B."]])[index]!;
    const markup = renderToStaticMarkup(createElement(BookLessonView, { lesson }));
    expect({
      bigNumber: markup.includes('data-part="chapter-number"'),
      smallLine: markup.includes('data-part="chapter-line"'),
      ornament: markup.includes('data-part="ornament"'),
    }).toEqual(expected);
    expect(markup.match(/<h1\b/g)).toHaveLength(1);
    expect(markup).toContain(`Tên bài 1.${index + 1}</h1>`);
    expect(markup).toContain("Chương thử 1");
  });
});

describe("kích thước bố cục giống bản mẫu cũ", () => {
  const original = readFileSync("src/app/reference/original-co-dien.css", "utf8");
  const layout = readFileSync("src/lib/book/themes/editorial/layout.css", "utf8");

  it.each([
    ["cột đọc", "max-width: 29em"],
    ["khối cột và lề", "calc(29em + 300px)"],
    // Mốc cố định 960px được thay bằng mốc tính theo cỡ chữ (M2 nhóm 2, đã duyệt); kiểm ở
    // reading-options.test.ts.
    ["bề rộng ghi chú", "width: 220px"],
    ["vị trí ghi chú", "margin: 0.3em -260px 1em 0"],
    ["bề rộng họa tiết", "width: 240px"],
    ["cỡ số chương", "font-size: 5.25em"],
    ["khoảng quanh đầu chương", "margin: 72px 0 48px"],
  ])("%s", (_name, declaration) => {
    expect(original).toContain(declaration);
    expect(layout).toContain(declaration);
  });

  it("hiệu ứng chỉ chạy khi người đọc không chọn giảm chuyển động", () => {
    const outside = layout.slice(0, layout.indexOf("prefers-reduced-motion: no-preference"));
    expect(outside).not.toMatch(/animation\s*:/);
  });
});
