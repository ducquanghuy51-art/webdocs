import { existsSync, readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

const read = (file: string): string => readFileSync(file, "utf8");

describe("lệnh npm không trỏ vào chỗ đã bỏ", () => {
  it("perf đọc các thư mục sách đang có", () => {
    const folders = [...read("tests/perf/perf.ts").matchAll(/"((?:examples\/|books)[\w/-]*)"/g)].map((m) => m[1]!);
    expect(folders.length).toBeGreaterThan(0);
    expect(folders.filter((folder) => !existsSync(folder))).toEqual([]);
  });

  it("test:host chép, đăng và gọi đúng tệp đang có", () => {
    const source = read("tests/host-next/run-test.mjs");
    const joined = [...source.matchAll(/path\.join\(root, ((?:"[\w.-]+"(?:, )?)+)\)/g)]
      .map((m) => [...m[1]!.matchAll(/"([^"]+)"/g)].map((part) => part[1]).join("/"));
    expect(joined.filter((file) => file !== ".pack" && !existsSync(file))).toEqual([]);
    const cli = /path\.join\(app, "node_modules", "mdx-books", ((?:"[\w.-]+"(?:, )?)*"cli\.js")\)/.exec(source)![1]!;
    const bin = (JSON.parse(read("package.json")) as { bin: Record<string, string> }).bin["mdx-books"];
    expect([...cli.matchAll(/"([^"]+)"/g)].map((part) => part[1]).join("/")).toBe(bin);
  });
});
