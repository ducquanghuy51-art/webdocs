// M5 nhóm 3: mô phỏng viết bằng TypeScript (*.sim.ts) gom thành một HTML tự đủ.
// Đáp án mong đợi viết tay từ plan.md; mã băm tính lại bằng node:crypto.
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { CompileError } from "../src/compiler/errors";
import { checkSelfContained } from "../src/compiler/read-simulation";
import { compileBook } from "../src/compiler/read-book";
import { createBook } from "../src/compiler/scaffold";
import { FORMAT_VERSION } from "../src/core/document";

// Sách thử phải nằm trong dự án này để tìm được esbuild (thư mục .mdx-books bị git bỏ qua).
const BASE = path.join(process.cwd(), ".mdx-books", "test-sim-ts");
let work = "";
beforeEach(() => {
  mkdirSync(BASE, { recursive: true });
  work = mkdtempSync(path.join(BASE, "run-"));
});
afterEach(() => rmSync(work, { recursive: true, force: true }));

const OK = 'export default function mount(root: HTMLElement) {\n  root.textContent = "xin chào";\n}\n';

function book(parent: string, files: Record<string, string>, tag = '<Simulation id="s1" src="./a.sim.ts" title="T" description="Mô tả." />') {
  mkdirSync(parent, { recursive: true });
  const dir = path.join(parent, "sim-book");
  createBook(dir, "Sách thử");
  const lessonDir = path.join(dir, "chapter-01", "01-introduction");
  writeFileSync(path.join(lessonDir, "lesson.mdx"), `---\nid: introduction\ntitle: Mở đầu\n---\n\n${tag}\n`);
  for (const [name, data] of Object.entries(files)) writeFileSync(path.join(lessonDir, name), data);
  return dir;
}
const failure = (dir: string) => {
  try {
    compileBook(dir);
  } catch (error) {
    if (error instanceof CompileError) return error.format();
    throw error;
  }
  throw new Error("đáng lẽ phải báo lỗi");
};
const simAsset = (dir: string) => {
  const result = compileBook(dir);
  const assets = [...result.assets.values()].filter((a) => a.path.includes("/simulations/") || a.path.startsWith("simulations/"));
  expect(assets).toHaveLength(1);
  return assets[0]!;
};

describe("gom *.sim.ts", () => {
  it("ra một file HTML tự đủ, tên theo mã băm tính lại bằng node:crypto", () => {
    const asset = simAsset(book(work, { "a.sim.ts": OK }));
    const html = asset.bytes.toString("utf8");
    expect(checkSelfContained(html)).toBeUndefined();
    expect(html.startsWith("<!doctype html>")).toBe(true);
    expect(html).toContain('<div id="root">');
    expect(html).not.toMatch(/<script[^>]*\ssrc=/);
    expect(html).not.toMatch(/\bimport\s*[{("]/);
    expect(asset.file).toBe(`${createHash("sha256").update(asset.bytes).digest("hex").slice(0, 32)}.html`);
  });

  it("gom hai lần cho đúng cùng một file (cùng mã băm)", () => {
    const dir = book(work, { "a.sim.ts": OK });
    expect(simAsset(dir).file).toBe(simAsset(dir).file);
  });

  it("chuỗi </script và <!-- trong mã không phá thẻ script của trang", () => {
    const code = 'export default function (root: HTMLElement) { root.textContent = "</script><!-- x </SCRIPT>"; }\n';
    const html = simAsset(book(work, { "a.sim.ts": code })).bytes.toString("utf8");
    expect(html.match(/<\/script>/gi)).toHaveLength(1);
    expect(html).not.toContain("<!--");
  });

  it("mô phỏng dùng fastcalc.js thật: gom được, đủ nhỏ, không còn tham chiếu ngoài", () => {
    const lesson = compileBook("books/block-samples").lessons.find((l) => l.id === "sample-simulations")!;
    expect(JSON.stringify(lesson)).toContain("sim-parabola");
    const result = compileBook("books/block-samples");
    const big = [...result.assets.values()].filter((a) => a.lessonId === "sample-simulations" && a.path.includes("simulations/") && a.bytes.toString("utf8").includes("parabola"));
    expect(big).toHaveLength(1);
    expect(big[0]!.bytes.length).toBeLessThan(2 * 1024 * 1024);
    expect(checkSelfContained(big[0]!.bytes.toString("utf8"))).toBeUndefined();
  }, 60_000);

  it("không đổi FORMAT_VERSION (vẫn là mô phỏng HTML)", () => {
    expect(FORMAT_VERSION).toBe(11);
  });
});

describe("lỗi khi gom, báo tệp:dòng:cột trong file .sim.ts", () => {
  it("cú pháp sai: đúng dòng và cột", () => {
    const message = failure(book(work, { "a.sim.ts": "export default function (root) {\n  const x = ;\n}\n" }));
    expect(message).toContain("Mô phỏng ./a.sim.ts: a.sim.ts:2:13:");
  });

  it("import gói không có: gợi ý cài gói", () => {
    const message = failure(book(work, { "a.sim.ts": 'import x from "goi-khong-co-nay";\nexport default function () { x; }\n' }));
    expect(message).toMatch(/a\.sim\.ts:1:15: .*goi-khong-co-nay/);
    expect(message).toContain("đã cài gói này");
  });

  it("import địa chỉ mạng bị từ chối", () => {
    const message = failure(book(work, { "a.sim.ts": 'import x from "https://cdn.example.com/x.js";\nexport default function () { x; }\n' }));
    expect(message).toContain("a.sim.ts:1:");
    expect(message).toContain("không được nạp địa chỉ mạng");
  });

  it("thiếu export default", () => {
    const message = failure(book(work, { "a.sim.ts": "export const x = 1;\n" }));
    expect(message).toContain("phải có 'export default function (root, context)'");
  });

  it("file thiếu, src sai chỗ", () => {
    expect(failure(book(work, {}))).toContain("Mô phỏng ./a.sim.ts: không có file này");
    expect(failure(book(path.join(work, "b"), {}, '<Simulation src="a.sim.ts" title="T" description="M" />'))).toContain("phải bắt đầu bằng ./");
  });

  it("gom ra quá 2 MB: nêu cỡ thật", () => {
    const code = `const big = ${JSON.stringify("x".repeat(2 * 1024 * 1024 + 10))};\nexport default function (root: HTMLElement) { root.textContent = big; }\n`;
    expect(failure(book(work, { "a.sim.ts": code }))).toMatch(/sau khi gom, file 2\.0\d MB, lớn hơn giới hạn 2 MB/);
  });
});

describe("thiếu esbuild", () => {
  it("báo cần cài esbuild bằng tiếng Việt", () => {
    // Thư mục tạm của hệ điều hành không có node_modules, nên không tìm thấy esbuild.
    const outside = mkdtempSync(path.join(tmpdir(), "mdx-books-no-esbuild-"));
    try {
      expect(failure(book(outside, { "a.sim.ts": OK }))).toContain("npm install esbuild");
    } finally {
      rmSync(outside, { recursive: true, force: true });
    }
  });
});
