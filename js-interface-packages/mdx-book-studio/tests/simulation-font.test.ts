// Phông của mô phỏng (xem tổng thể M8, F2): Georgia trên Windows thiếu phần lớn chữ cái tiếng Việt có dấu
// (92 trong 134 chữ, đọc từ bảng ký tự của georgia.ttf), nên chữ hai dấu như "Chiều" bị lệch dấu.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

import { bundleSimulation } from "../src/lib/book/compiler/assets/bundle-simulation";

describe("phông trong khung mô phỏng", () => {
  it("khung mặc định của mô phỏng .sim.ts không dùng Georgia, có Times New Roman đủ chữ Việt", () => {
    const html = bundleSimulation(path.resolve("examples/books/block-samples/chapter-01/08-3d-molecules/water.sim.ts")).toString("utf8");
    const family = /body\{font-family:([^;}]*)/.exec(html)?.[1] ?? "";
    expect(family).not.toBe("");
    expect(family).not.toContain("Georgia");
    expect(family).toContain('"Times New Roman"');
    expect(family.endsWith("serif")).toBe(true);
  });

  it("mô phỏng .html trong books/ không khai Georgia", () => {
    const files = readdirSync("examples/books", { recursive: true, encoding: "utf8" }).filter((name) => name.endsWith(".html"));
    expect(files.length).toBeGreaterThanOrEqual(4);
    const bad = files.filter((name) => /georgia/i.test(readFileSync(path.join("examples/books", name), "utf8")));
    expect(bad).toEqual([]);
  });
});
