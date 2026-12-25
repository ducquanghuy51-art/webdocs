// M3b: dự án mẫu chỉ dùng gói đã đóng; tài liệu đang dùng không gọi tên dự án cụ thể nào.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

function files(folder: string, pattern: RegExp): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) return entry.name === "node_modules" || entry.name === ".next" ? [] : files(full, pattern);
    return pattern.test(entry.name) ? [full] : [];
  });
}

describe("dự án mẫu tests/host-next", () => {
  const sources = files("tests/host-next", /\.(jsx?|mjs)$/).filter((f) => !f.endsWith("run-test.mjs"));

  it("có đủ các trang và đường chính", () => {
    const names = sources.map((f) => f.replaceAll("\\", "/"));
    for (const expected of [
      "lib/host.js",
      "app/layout.jsx",
      "app/page.jsx",
      "app/[book]/page.jsx",
      "app/[book]/[lesson]/page.jsx",
      "app/[book]/search/page.jsx",
      "app/api/asset/route.js",
    ]) {
      expect(names.some((n) => n.endsWith(expected)), expected).toBe(true);
    }
  });

  it("chỉ nhập từ tên gói (mdx-books/..., next, react) hoặc file cùng dự án; không nhập src/ hay demo/", () => {
    const bad: string[] = [];
    for (const file of sources) {
      const text = readFileSync(file, "utf8");
      for (const match of text.matchAll(/(?:from|import)\s*\(?\s*["']([^"']+)["']/g)) {
        const spec = match[1]!;
        const relative = spec.startsWith(".");
        const resolved = relative ? path.normalize(path.join(path.dirname(file), spec)).replaceAll("\\", "/") : spec;
        const ok = relative
          ? resolved.startsWith("tests/host-next/")
          : /^(mdx-books(\/(core|compiler|reader|server|themes\/(editorial|modern|blueprint|chalkboard|classic|notebook)\.css))?|next(\/.*)?|react|react-dom)$/.test(spec);
        if (!ok) bad.push(`${file}: ${spec}`);
      }
    }
    expect(bad).toEqual([]);
  });

  it("package.json cài mdx-books từ file .tgz đặt cạnh nó", () => {
    const pkg = JSON.parse(readFileSync("tests/host-next/package.json", "utf8")) as { dependencies: Record<string, string> };
    expect(pkg.dependencies["mdx-books"]).toBe("file:./mdx-books.tgz");
  });

  it("dùng cổng đọc và màn hình khóa", () => {
    const all = sources.map((f) => readFileSync(f, "utf8")).join("\n");
    expect(all).toContain("createReaderGate");
    expect(all).toContain("BookLockedLesson");
    expect(all).toContain("gate.asset");
    expect(all).toContain("gate.search");
    expect(all).toContain("BookSearchResults");
    expect(all).toContain("BookSearchForm");
  });
});

describe("tài liệu đang dùng không phụ thuộc dự án cụ thể", () => {
  it("docs/technical và README.md không gọi tên FastDocs", () => {
    const docs = [...files("docs/technical", /\.md$/), "README.md"];
    const hits = docs.filter((f) => /fastdocs/i.test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });

  it("có host-guide.md, versioning.md, changelog.md", () => {
    for (const name of ["host-guide", "versioning", "changelog"]) {
      expect(() => readFileSync(`docs/technical/${name}.md`, "utf8"), name).not.toThrow();
    }
  });
});