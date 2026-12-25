// Dùng chung cho các lệnh ở gốc Web Docs. Chỉ gọi lệnh có sẵn của từng dự án.
import { spawn, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const MDX_BOOK = path.join(ROOT, "js-interface-packages", "mdx-book-studio");
export const FASTDOCS = path.join(ROOT, "fastdocs");
export const STATE_FILE = path.join(ROOT, ".sync", "mdx-books.json");

export function readJson(file) {
  return JSON.parse(fs.readFileSync(file, "utf8"));
}

/** Chạy một lệnh npm trong thư mục dự án, in thẳng ra màn hình. Trả về mã thoát. */
export function run(cwd, args, label) {
  console.log(`\n▶ ${label ?? `${path.basename(cwd)}: npm ${args.join(" ")}`}`);
  const result = spawnSync(`npm ${args.join(" ")}`, { cwd, stdio: "inherit", shell: true });
  return result.status ?? 1;
}

function listFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full));
    else out.push(full);
  }
  return out;
}

/** Dấu vân của phần mdx-book được đóng gói vào mdx-books: mã trong src/ cùng package.json và tsconfig.build.json. */
export function mdxBookFingerprint() {
  const files = [...listFiles(path.join(MDX_BOOK, "src")), path.join(MDX_BOOK, "package.json"), path.join(MDX_BOOK, "tsconfig.build.json")]
    .map((file) => path.relative(MDX_BOOK, file).replaceAll("\\", "/"))
    .sort();
  const hash = createHash("sha256");
  for (const rel of files) {
    hash.update(rel + "\0");
    hash.update(fs.readFileSync(path.join(MDX_BOOK, rel)).toString("utf8").replaceAll("\r\n", "\n"));
    hash.update("\0");
  }
  return hash.digest("hex");
}

export function readState() {
  try {
    return readJson(STATE_FILE);
  } catch {
    return null;
  }
}

export function mdxBooksVersionInFastdocs() {
  const ref = readJson(path.join(FASTDOCS, "package.json")).dependencies?.["mdx-books"] ?? "";
  return /mdx-books-(\d+\.\d+\.\d+)\.tgz$/.exec(ref)?.[1] ?? null;
}

/** Bản đã gắn có cũ hơn mã hiện tại của mdx-book không. */
export function mdxBooksIsStale() {
  const state = readState();
  const attached = mdxBooksVersionInFastdocs();
  const current = readJson(path.join(MDX_BOOK, "package.json")).version;
  if (!state || state.fingerprint !== mdxBookFingerprint()) return true;
  return attached !== current;
}

export { fs, path, spawn, spawnSync };
