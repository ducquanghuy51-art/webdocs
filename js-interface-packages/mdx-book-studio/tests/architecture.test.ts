// Quy tắc kiến trúc ba phần: `schema`, `lib`, `server`; `lib` và `server` chỉ phụ thuộc `schema`
// và không gọi lẫn nhau. Ngoại lệ duy nhất: src/lib/book/compiler/cli/cli.ts là chỗ nối compiler với server.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const PARTS = ["schema", "lib", "server"] as const;
const EXCEPTION = "lib/book/compiler/cli/cli.ts";

function sourceFiles(folder: string): string[] {
  return readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(entry.name) ? [full] : [];
  });
}

/** Phần của thư viện mà mỗi lệnh import tương đối trỏ tới (không tính file ngoài `src/`). */
function importedParts(file: string): string[] {
  const text = readFileSync(file, "utf8");
  const found = new Set<string>();
  for (const match of text.matchAll(/(?:from|import)\s*\(?\s*["'](\.{1,2}\/[^"']+)["']/g)) {
    const target = path.relative("src", path.resolve(path.dirname(file), match[1]!)).replaceAll("\\", "/");
    found.add(target.split("/")[0]!);
  }
  return [...found];
}

describe("kiến trúc ba phần", () => {
  for (const part of PARTS) {
    it(`${part} chỉ phụ thuộc ${part === "schema" ? "chính nó" : "schema và chính nó"}`, () => {
      const violations: string[] = [];
      for (const file of sourceFiles(path.join("src", part))) {
        const relative = path.relative("src", file).replaceAll("\\", "/");
        if (relative === EXCEPTION) continue;
        for (const target of importedParts(file)) {
          if (target !== part && target !== "schema") violations.push(`${relative} -> ${target}`);
        }
      }
      expect(violations).toEqual([]);
    });
  }

  it("chỉ cli.ts được nối lib/book/compiler với server", () => {
    const connectors = sourceFiles("src")
      .filter((file) => {
        const parts = importedParts(file);
        return parts.includes("lib") && parts.includes("server");
      })
      .map((file) => path.relative("src", file).replaceAll("\\", "/"));
    expect(connectors).toEqual([EXCEPTION]);
  });

  it("gói khai lối vào ./server", () => {
    const manifest = JSON.parse(readFileSync("package.json", "utf8")) as { exports: Record<string, unknown> };
    expect(Object.keys(manifest.exports)).toContain("./server");
  });
});