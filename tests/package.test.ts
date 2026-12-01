// Kiểm gói sẽ giao cho dự án khác. Yêu cầu lấy từ plan.md, "Cách làm và file của bước 4".
import { execSync, execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { beforeAll, describe, expect, it } from "vitest";

const manifest = JSON.parse(readFileSync("package.json", "utf8")) as {
  private: boolean;
  dependencies: Record<string, string>;
  peerDependencies: Record<string, string>;
  exports: Record<string, { types: string; default: string }>;
  bin: Record<string, string>;
};

let packed: string[] = [];

beforeAll(() => {
  execSync("npm run build:lib", { stdio: "pipe" });
  const report = JSON.parse(execSync("npm pack --dry-run --json", { stdio: "pipe" }).toString()) as {
    files: { path: string }[];
  }[];
  packed = report[0]!.files.map((file) => file.path);
}, 120_000);

describe("gói mdx-books", () => {
  it("chỉ gồm bản dựng, package.json và README", () => {
    const outside = packed.filter(
      (file) => !file.startsWith("dist/") && file !== "package.json" && file !== "README.md",
    );
    expect(outside).toEqual([]);
  });

  it("mọi lối vào và lệnh đã khai đều có file trong gói", () => {
    const declared = [
      ...Object.values(manifest.exports).flatMap((entry) => [entry.types, entry.default]),
      ...Object.values(manifest.bin),
    ];
    for (const file of declared) expect(packed).toContain(file.replace(/^\.\//, ""));
  });

  it("không bắt dự án dùng thư viện tải thứ chỉ web xem trước cần", () => {
    expect(Object.keys(manifest.dependencies)).not.toContain("next");
    expect(Object.keys(manifest.dependencies)).not.toContain("react");
    expect(Object.keys(manifest.peerDependencies)).toEqual(["react"]);
  });

  it("giữ chế độ riêng tư", () => {
    expect(manifest.private).toBe(true);
  });

  it("lệnh đã dựng chạy được bằng Node thuần", () => {
    const work = mkdtempSync(path.join(tmpdir(), "mdx-books-cli-"));
    try {
      cpSync("books/derivative", path.join(work, "book"), { recursive: true });
      execFileSync(process.execPath, [path.resolve(manifest.bin["mdx-books"]!), "build", "book"], {
        cwd: work,
        stdio: "pipe",
      });
      expect(existsSync(path.join(work, ".mdx-books"))).toBe(true);
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  }, 60_000);
});
