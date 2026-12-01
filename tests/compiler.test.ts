// Đáp án mong đợi lấy từ tài liệu (syntax.md mục 5 và 10, plan.md bảng Bước 2),
// không lấy từ kết quả của compiler. Bài thử đọc thẳng từ tài liệu, nên việc
// chủ dự án sửa sách mẫu trong books/ không làm test đổi.
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/compiler/errors";
import { compileBook } from "../src/compiler/read-book";
import type { BlockNode, ContentBlock, InlineNode } from "../src/core/document";

function sampleFromDocs(): string {
  const doc = readFileSync("docs/authoring/syntax.md", "utf8").replaceAll("\r\n", "\n");
  const section = doc.split("## 10. Bài mẫu ghép lại")[1];
  const match = section?.match(/```mdx\n([\s\S]*?)\n```/);
  if (!match?.[1]) throw new Error("Không tìm thấy bài mẫu ở mục 10.");
  return `${match[1]}\n`;
}

const SAMPLE = sampleFromDocs();
const created: string[] = [];

afterEach(() => {
  for (const folder of created.splice(0)) rmSync(folder, { recursive: true, force: true });
});

/** Tạo sách tạm: mỗi phần tử ngoài là một chương, mỗi chuỗi là một bài. */
function makeBook(chapters: string[][]): string {
  const root = mkdtempSync(path.join(tmpdir(), "mdx-books-test-"));
  created.push(root);
  const names = chapters.map((_, i) => `chapter-${i + 1}`);
  writeFileSync(
    path.join(root, "book.yaml"),
    `id: test-book\ntitle: Sách thử\ntheme: classic\nchapters:\n${names.map((n) => `  - ${n}\n`).join("")}`,
  );
  chapters.forEach((lessons, c) => {
    const chapterRoot = path.join(root, names[c] as string);
    mkdirSync(chapterRoot);
    writeFileSync(
      path.join(chapterRoot, "chapter.yaml"),
      `id: chapter-id-${c + 1}\ntitle: Chương thử\nlessons:\n${lessons.map((_, i) => `  - lesson-${i + 1}\n`).join("")}`,
    );
    lessons.forEach((source, i) => {
      mkdirSync(path.join(chapterRoot, `lesson-${i + 1}`));
      writeFileSync(path.join(chapterRoot, `lesson-${i + 1}`, "lesson.mdx"), source);
    });
  });
  return root;
}

function lesson(id: string, body: string): string {
  return `---\nid: ${id}\ntitle: Bài ${id}\n---\n\n${body}\n`;
}

function block(tag: string, id?: string, inner = "Nội dung."): string {
  return `<${tag}${id ? ` id="${id}"` : ""}>\n\n${inner}\n\n</${tag}>\n`;
}

function contentBlocks(nodes: BlockNode[]): ContentBlock[] {
  return nodes.flatMap((node) => (node.type === "block" ? [node, ...contentBlocks(node.children)] : []));
}

function summary(nodes: BlockNode[]): string[] {
  return contentBlocks(nodes).map((b) => (b.number ? `${b.label} ${b.number}` : b.label));
}

function refTexts(nodes: BlockNode[]): string[] {
  const fromInline = (items: InlineNode[]): string[] =>
    items.flatMap((i) => (i.type === "ref" ? [i.text] : "children" in i ? fromInline(i.children) : []));
  return nodes.flatMap((node) => {
    if (node.type === "paragraph") return fromInline(node.children);
    if (node.type === "block") return refTexts(node.children);
    return [];
  });
}

function errorOf(source: string): CompileError {
  try {
    compileBook(makeBook([[source]]));
  } catch (error) {
    if (error instanceof CompileError) return error;
    throw error;
  }
  throw new Error("Lẽ ra phải báo lỗi.");
}

describe("bài mẫu ở syntax.md mục 10", () => {
  const compileSample = (source: string) => compileBook(makeBook([[source]])).lessons[0]!;

  it("đánh số đúng như tài liệu ghi", () => {
    expect(summary(compileSample(SAMPLE).blocks)).toEqual([
      "Mục tiêu bài học",
      "Định nghĩa 1.1",
      "Định lý 1.2",
      "Chứng minh",
      "Bài tập 1.1",
      "Lời giải",
    ]);
  });

  it("điền chữ cho Ref và gắn nhãn mức độ", () => {
    const result = compileSample(SAMPLE);
    expect(refTexts(result.blocks)).toEqual(["Định nghĩa 1.1"]);
    expect(contentBlocks(result.blocks).find((b) => b.tag === "Exercise")?.levelLabel).toBe("Cơ bản");
  });

  it("thêm định nghĩa trước định lý thì số dịch đúng", () => {
    const changed = SAMPLE.replace("<Theorem", `${block("Definition", "def-second")}\n<Theorem`);
    expect(summary(compileSample(changed).blocks).slice(1, 4)).toEqual([
      "Định nghĩa 1.1",
      "Định nghĩa 1.2",
      "Định lý 1.3",
    ]);
  });
});

describe("đánh số nhiều bài, nhiều chương", () => {
  it("chạy liên tục trong chương và đếm lại ở chương mới", () => {
    const { lessons } = compileBook(
      makeBook([
        [lesson("a", block("Definition")), lesson("b", block("Theorem"))],
        [lesson("c", block("Theorem"))],
      ]),
    );
    expect(lessons.map((l) => summary(l.blocks))).toEqual([
      ["Định nghĩa 1.1"],
      ["Định lý 1.2"],
      ["Định lý 2.1"],
    ]);
  });

  it("Ref trỏ được tới khối ở bài sau và tới bài", () => {
    const { lessons } = compileBook(
      makeBook([
        [lesson("a", 'Xem <Ref to="thm-later" /> ở <Ref to="b" />.'), lesson("b", block("Theorem", "thm-later"))],
      ]),
    );
    expect(refTexts(lessons[0]!.blocks)).toEqual(["Định lý 1.1", "Bài b"]);
  });
});

describe("công thức", () => {
  it("dựng được công thức toán và hóa học", () => {
    const { lessons } = compileBook(makeBook([[lesson("a", "$\\ce{2H2 + O2 -> 2H2O}$\n\n$$\nx^2\n$$")]]));
    const [chemistry, display] = lessons[0]!.blocks;
    expect(JSON.stringify(chemistry)).toContain("<math");
    expect(display?.type).toBe("math");
  });
});

describe("chữ tiếng Việt trong công thức", () => {
  const letters = "mọi, đạo hàm, ễ ữ ặ ợ ỷ, Ế Ộ";

  it("viết trong \\text{...} thì build được và giữ nguyên chữ", () => {
    const { lessons } = compileBook(
      makeBook([[lesson("a", `Với $\\text{${letters}}$.\n\n$$\ny = 1 \\quad \\text{nếu } x > 0\n$$`)]]),
    );
    expect(JSON.stringify(lessons[0]!.blocks)).toContain("nếu");
  });

  it("viết ngoài \\text{...} thì báo lỗi", () => {
    expect(errorOf(lesson("a", "$đạo = 1$")).message).toMatch(/Công thức sai/);
  });
});

describe("không âm thầm bỏ qua nội dung sai", () => {
  const cases: [string, string, RegExp][] = [
    ["thẻ không tồn tại", block("Theorm"), /không tồn tại/],
    // Gợi ý đã được hỗ trợ từ M1 nhóm 5, nên dùng thẻ còn chờ (Figure, nhóm 6).
    ["thẻ chưa hỗ trợ", block("Figure"), /chưa được hỗ trợ/],
    ["chú thích chưa hỗ trợ", "Chữ.[^1]", /Chú thích/],
    ["thiếu thẻ đóng", "<Proof>\n\nNội dung.", /Thiếu thẻ đóng cho <Proof>/],
    ["thiếu id bài tập", block("Exercise"), /bắt buộc "id"/],
    ["thuộc tính lạ", '<Theorem color="red">\n\nNội dung.\n\n</Theorem>', /không có thuộc tính/],
    ["id trùng", block("Theorem", "same") + "\n" + block("Definition", "same"), /bị trùng/],
    ["dẫn chiếu hỏng", 'Xem <Ref to="missing" />.', /Dẫn chiếu hỏng/],
    ["công thức sai", "$\\frac{1}{$", /Công thức sai/],
    ["lệnh import", 'import X from "y"', /import/],
    ["biểu thức", "Giá trị {1 + 1}.", /biểu thức/],
    ["thẻ HTML", "Dòng<br />mới", /không tồn tại/],
    ["liên kết javascript", "[bấm](javascript:alert(1))", /Liên kết/],
    ["tiêu đề cấp 1", "# Tiêu đề", /##/],
    ["lồng khối sai", block("Theorem", undefined, block("Proof")), /Không được đặt/],
    ["Solution ngoài bài tập", block("Solution"), /chỉ được đặt/],
    ["level chưa khai", '<Exercise id="e" level="hard">\n\nĐề.\n\n</Exercise>', /chưa được khai/],
  ];

  it.each(cases)("%s", (_name, body, message) => {
    const error = errorOf(lesson("a", body));
    expect(error.message).toMatch(message);
    expect(error.file).toContain("lesson.mdx");
  });

  it("báo đúng dòng của thẻ sai", () => {
    // 4 dòng phần đầu bài, 1 dòng trống, nên thẻ nằm ở dòng 6.
    expect(errorOf(lesson("a", block("Theorm"))).line).toBe(6);
  });
});
