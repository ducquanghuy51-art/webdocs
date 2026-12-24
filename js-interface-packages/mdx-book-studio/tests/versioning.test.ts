// M3b: quy ước phiên bản (docs/technical/versioning.md) khớp mã, changelog theo kịp gói, và cổng đọc từ chối định dạng lạ.
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { compileBook } from "../src/lib/book/compiler/parser/read-book";
import { FORMAT_VERSION } from "../src/schema/document";
import { PUBLISH_FORMAT } from "../src/schema/published";
import { createReaderGate, localStore, publishBook } from "../src/server/index";

const text = (file: string) => readFileSync(file, "utf8");

describe("quy ước phiên bản", () => {
  it("versioning.md ghi đúng hai số hợp đồng hiện tại", () => {
    const doc = text("docs/technical/versioning.md");
    expect(doc).toMatch(new RegExp(`\`FORMAT_VERSION\`[^\\n]*\\*\\*${FORMAT_VERSION}\\*\\*`));
    expect(doc).toMatch(new RegExp(`\`publishFormat\`[^\\n]*\\*\\*${PUBLISH_FORMAT}\\*\\*`));
  });

  it("changelog có mục cho đúng phiên bản của gói, mới nhất ở trên cùng", () => {
    const version = (JSON.parse(text("package.json")) as { version: string }).version;
    const headings = [...text("docs/technical/changelog.md").matchAll(/^## (\d+\.\d+\.\d+)/gm)].map((m) => m[1]!);
    expect(headings[0]).toBe(version);
    const asNumbers = headings.map((v) => v.split(".").map(Number) as [number, number, number]);
    for (let i = 1; i < asNumbers.length; i++) {
      const [a, b] = [asNumbers[i - 1]!, asNumbers[i]!];
      expect(a[0] * 1e6 + a[1] * 1e3 + a[2]).toBeGreaterThan(b[0] * 1e6 + b[1] * 1e3 + b[2]);
    }
  });
});

describe("cổng đọc với định dạng lạ", () => {
  let work = "";
  beforeEach(() => {
    work = mkdtempSync(path.join(tmpdir(), "mdx-books-version-"));
  });
  afterEach(() => rmSync(work, { recursive: true, force: true }));

  it("current.json có publishFormat khác thì cổng coi là không có sách", async () => {
    const c = compileBook("examples/books/calculus-intro");
    await publishBook(work, { book: c.book, lessons: c.lessons, assets: c.assets, preview: c.preview });
    const gate = createReaderGate<string>({ store: work, canRead: () => true });
    expect((await gate.catalog("calculus-intro", "u")).status).toBe("ok");
    writeFileSync(path.join(work, "calculus-intro", "current.json"), JSON.stringify({ publishFormat: PUBLISH_FORMAT + 1, revision: "r1" }));
    expect(await gate.catalog("calculus-intro", "u")).toEqual({ status: "notfound" });
    expect(await gate.lesson("calculus-intro", "limit-idea", "u")).toEqual({ status: "notfound" });
  });

  it("manifest.json có publishFormat khác thì cũng từ chối", async () => {
    const c = compileBook("examples/books/calculus-intro");
    await publishBook(work, { book: c.book, lessons: c.lessons, assets: c.assets, preview: c.preview });
    const manifest = path.join(work, "calculus-intro", "versions", "r1", "manifest.json");
    const data = JSON.parse(text(manifest)) as { publishFormat: number };
    writeFileSync(manifest, JSON.stringify({ ...data, publishFormat: PUBLISH_FORMAT + 1 }));
    const gate = createReaderGate<string>({ store: work, canRead: () => true });
    expect((await gate.catalog("calculus-intro", "u")).status).toBe("notfound");
  });
});

describe("liệt kê gốc nơi lưu", () => {
  it("list(\"\") trả các cuốn đã đăng (thư mục máy), và undefined khi nơi lưu chưa có", async () => {
    const work2 = mkdtempSync(path.join(tmpdir(), "mdx-books-root-"));
    try {
      const store = localStore(path.join(work2, "kho"));
      expect(await store.list("")).toBeUndefined();
      const c = compileBook("examples/books/calculus-intro");
      await publishBook(store, { book: c.book, lessons: c.lessons, assets: c.assets, preview: c.preview });
      expect(await store.list("")).toEqual([{ name: "calculus-intro", isDir: true }]);
    } finally {
      rmSync(work2, { recursive: true, force: true });
    }
  });
});