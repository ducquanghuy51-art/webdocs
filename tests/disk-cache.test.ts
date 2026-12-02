// F2 của docs/reviews/2026-12-02-reading-speed.md: bộ nhớ hình và mô phỏng trên đĩa (src/compiler/disk-cache.ts).
// Quy tắc cốt lõi: không chắc thì không nhớ. Cách đếm số lần chạy thật: file hình ghi thêm một dòng vào file đếm mỗi khi được chạy.
// Điều phải đúng: chạy lại không đổi gì thì không chạy hình; đổi file hình, file dữ liệu cạnh nó, gói đã cài thì chạy lại;
// sửa chữ trong bài thì không chạy lại hình; không có package-lock.json, hình nạp lên thư mục cha, hình lỗi, tắt bộ nhớ,
// file nhớ hỏng thì chạy thật; và kết quả có nhớ giống hệt không nhớ ở cả 5 cuốn sách mẫu.
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterAll, afterEach, beforeEach, describe, expect, it } from "vitest";

import { compileBook } from "../src/compiler/read-book";
import { runFigure } from "../src/compiler/run-figure";
import { fingerprint } from "./support/fingerprint";

let project: string;
let cacheFolder: string;
let counter: string;
const savedEnv = { off: process.env["MDX_BOOKS_NO_CACHE"], dir: process.env["MDX_BOOKS_CACHE_DIR"] };

const SVG = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><circle cx="5" cy="5" r="4" fill="none" stroke="currentColor"/></svg>';

/** Mã một file hình: ghi một dòng vào file đếm (đường dẫn truyền bằng biến môi trường) rồi trả SVG. */
function figureSource(extra = ""): string {
  return `import { appendFileSync } from "node:fs";\n${extra}\nexport default function () {\n  appendFileSync(process.env.TEST_COUNTER, "x\\n");\n  return ${JSON.stringify(SVG)};\n}\n`;
}
const runs = (): number => (existsSync(counter) ? readFileSync(counter, "utf8").split("\n").filter(Boolean).length : 0);

function lessonWith(figure: string, lock = true): string {
  const lesson = path.join(project, "books", "demo", "chapter-01", "01-lesson");
  mkdirSync(lesson, { recursive: true });
  writeFileSync(path.join(project, "package.json"), '{"name":"thu"}');
  if (lock) writeFileSync(path.join(project, "package-lock.json"), '{"lockfileVersion":3}');
  writeFileSync(path.join(lesson, "a.fig.ts"), figure);
  writeFileSync(path.join(lesson, "lesson.mdx"), "Chữ bài.\n");
  return path.join(lesson, "a.fig.ts");
}

beforeEach(() => {
  delete process.env["MDX_BOOKS_NO_CACHE"];
  project = mkdtempSync(path.join(tmpdir(), "mdx-books-dcache-"));
  cacheFolder = path.join(project, "cache");
  counter = path.join(project, "runs.txt");
  process.env["MDX_BOOKS_CACHE_DIR"] = cacheFolder;
  process.env["TEST_COUNTER"] = counter;
});
afterEach(() => rmSync(project, { recursive: true, force: true }));
afterAll(() => {
  if (savedEnv.off === undefined) delete process.env["MDX_BOOKS_NO_CACHE"];
  else process.env["MDX_BOOKS_NO_CACHE"] = savedEnv.off;
  if (savedEnv.dir === undefined) delete process.env["MDX_BOOKS_CACHE_DIR"];
  else process.env["MDX_BOOKS_CACHE_DIR"] = savedEnv.dir;
  delete process.env["TEST_COUNTER"];
});

describe("bộ nhớ hình trên đĩa", () => {
  it("không đổi gì thì không chạy lại hình, kết quả giống hệt", () => {
    const file = lessonWith(figureSource());
    const first = runFigure(file, "p");
    const second = runFigure(file, "p");
    expect(runs()).toBe(1);
    expect(second).toEqual(first);
    expect(readdirSync(cacheFolder).filter((name) => name.endsWith(".txt"))).toHaveLength(1);
  });

  it("đổi file hình thì chạy lại", () => {
    const file = lessonWith(figureSource());
    runFigure(file, "p");
    writeFileSync(file, figureSource("// sửa một chút"));
    runFigure(file, "p");
    expect(runs()).toBe(2);
  });

  it("đổi file dữ liệu cạnh hình thì chạy lại, đổi tiền tố id cũng vậy", () => {
    const file = lessonWith(figureSource());
    const data = path.join(path.dirname(file), "data.json");
    writeFileSync(data, "[1]");
    runFigure(file, "p");
    writeFileSync(data, "[1,2]");
    runFigure(file, "p");
    expect(runs()).toBe(2);
    runFigure(file, "khac");
    expect(runs()).toBe(3);
  });

  it("sửa chữ trong bài (lesson.mdx) thì không chạy lại hình", () => {
    const file = lessonWith(figureSource());
    runFigure(file, "p");
    writeFileSync(path.join(path.dirname(file), "lesson.mdx"), "Chữ bài đã sửa, dài hơn.\n");
    runFigure(file, "p");
    expect(runs()).toBe(1);
  });

  it("cài lại gói (node_modules/.package-lock.json đổi) hoặc đổi package-lock.json thì chạy lại", () => {
    const file = lessonWith(figureSource());
    mkdirSync(path.join(project, "node_modules"), { recursive: true });
    const installed = path.join(project, "node_modules", ".package-lock.json");
    writeFileSync(installed, "{}");
    runFigure(file, "p");
    writeFileSync(installed, '{"packages":{"x":{}}}');
    runFigure(file, "p");
    expect(runs()).toBe(2);
    writeFileSync(path.join(project, "package-lock.json"), '{"lockfileVersion":3,"packages":{"y":{}}}');
    runFigure(file, "p");
    expect(runs()).toBe(3);
  });

  it("không lấy file khóa nằm xa hơn thư mục có package.json gần nhất", () => {
    const file = lessonWith(figureSource()); // thư mục ngoài có cả package.json và package-lock.json
    writeFileSync(path.join(path.dirname(path.dirname(file)), "package.json"), '{"name":"trong"}'); // thư mục trong có package.json, không có file khóa
    runFigure(file, "p");
    runFigure(file, "p");
    expect(runs()).toBe(2);
  });

  it("không nhớ khi không có package-lock.json ở thư mục cha", () => {
    const file = lessonWith(figureSource(), false);
    runFigure(file, "p");
    runFigure(file, "p");
    expect(runs()).toBe(2);
    expect(existsSync(cacheFolder)).toBe(false);
  });

  it("không nhớ khi hình nạp file ở thư mục cha", () => {
    const file = lessonWith(figureSource('// import "../shared.ts" ở đây chỉ là chữ trong chú thích, vẫn bị coi là có nguy cơ\nconst up = "../shared.ts";\nvoid up;'));
    runFigure(file, "p");
    runFigure(file, "p");
    expect(runs()).toBe(2);
  });

  it("hình báo lỗi thì không nhớ lỗi", () => {
    const file = lessonWith(`import { appendFileSync } from "node:fs";\nexport default function () { appendFileSync(process.env.TEST_COUNTER, "x\\n"); throw new Error("hình hỏng"); }\n`);
    expect(() => runFigure(file, "p")).toThrow("hình hỏng");
    expect(() => runFigure(file, "p")).toThrow("hình hỏng");
    expect(runs()).toBe(2);
    expect(existsSync(cacheFolder) ? readdirSync(cacheFolder).filter((n) => n.endsWith(".txt")) : []).toHaveLength(0);
  });

  it("MDX_BOOKS_NO_CACHE=1 tắt bộ nhớ", () => {
    process.env["MDX_BOOKS_NO_CACHE"] = "1";
    const file = lessonWith(figureSource());
    runFigure(file, "p");
    runFigure(file, "p");
    expect(runs()).toBe(2);
    expect(existsSync(cacheFolder)).toBe(false);
  });

  it("file nhớ bị hỏng hoặc thiếu thì chạy thật rồi ghi lại", () => {
    const file = lessonWith(figureSource());
    const first = runFigure(file, "p");
    const stored = path.join(cacheFolder, readdirSync(cacheFolder).filter((name) => name.endsWith(".txt"))[0] ?? "");
    rmSync(stored);
    expect(runFigure(file, "p")).toEqual(first);
    expect(runs()).toBe(2);
    writeFileSync(stored, "<svg>cũ hỏng"); // đọc được nhưng sai: checkSvg phải bắt, không được trả bừa
    expect(() => runFigure(file, "p")).toThrow();
  });

  it("quá 300 file thì dọn bớt các file cũ nhất", () => {
    mkdirSync(cacheFolder, { recursive: true });
    for (let i = 0; i < 305; i++) writeFileSync(path.join(cacheFolder, `fig-old${i}.txt`), "x");
    const file = lessonWith(figureSource());
    runFigure(file, "p");
    expect(readdirSync(cacheFolder).filter((name) => name.endsWith(".txt")).length).toBeLessThanOrEqual(201);
  });
});

describe("kết quả có nhớ giống hệt không nhớ (cả 5 cuốn mẫu)", () => {
  const books = ["block-samples", "calculus-intro", "calculus-models", "derivative", "derivative-showcase"];

  it("biên dịch lần 1 (ghi nhớ), lần 2 (đọc nhớ) và không nhớ cho cùng một dấu vân tay", () => {
    // Sách phải nằm dưới thư mục có package-lock.json: dùng chính thư mục dự án; chỉ nơi nhớ là thư mục tạm.
    const reference: Record<string, string> = {};
    process.env["MDX_BOOKS_NO_CACHE"] = "1";
    // Lần biên dịch nguội đầu tiên của một tiến trình tô màu mã C++ chưa đúng (lỗi có sẵn, ghi ở progress.md): làm nóng trước.
    compileBook("books/calculus-models");
    for (const book of books) reference[book] = fingerprint(compileBook(`books/${book}`)).all;
    delete process.env["MDX_BOOKS_NO_CACHE"];
    for (const book of books) expect(fingerprint(compileBook(`books/${book}`)).all).toBe(reference[book]);
    const stored = readdirSync(cacheFolder).filter((name) => name.endsWith(".txt"));
    expect(stored.some((name) => name.startsWith("fig-"))).toBe(true);
    expect(stored.some((name) => name.startsWith("sim-"))).toBe(true);
    for (const book of books) expect(fingerprint(compileBook(`books/${book}`)).all).toBe(reference[book]);
    // Lần 3 không được ghi thêm file nào.
    expect(readdirSync(cacheFolder).filter((name) => name.endsWith(".txt"))).toHaveLength(stored.length);
  }, 180_000);
});
