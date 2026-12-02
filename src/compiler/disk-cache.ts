// Bộ nhớ trên đĩa cho kết quả của hình `*.fig.ts` và mô phỏng `*.sim.ts` (F2 của docs/reviews/2026-12-02-reading-speed.md).
// Mỗi hình, mô phỏng chạy trong một tiến trình Node riêng (mất khoảng 0,15 đến 0,3 giây mỗi lần); nếu không có gì ảnh hưởng đổi
// thì dùng lại kết quả lần trước. Quy tắc cốt lõi: **không chắc thì không nhớ**, vì hình cũ hiện sau khi file đã đổi còn tệ hơn chậm.
import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";

const MAX_FILES = 300;
const KEEP_FILES = 200;
/** Chuỗi `../` trong file mã: có thể nạp file nằm ngoài thư mục bài, mà ta không theo dõi được. */
const IMPORTS_UPWARD = /["'`]\.\.\//;
const CODE_FILE = /\.(ts|tsx|js|mjs|cjs|mts|cts)$/i;

/** Thư mục nhớ; `undefined` khi đã tắt bằng `MDX_BOOKS_NO_CACHE`. */
export function cacheDirectory(): string | undefined {
  const off = process.env["MDX_BOOKS_NO_CACHE"];
  if (off && off !== "0") return undefined;
  // `_cache` bắt đầu bằng gạch dưới nên không thể trùng id của một cuốn sách (id chỉ có a-z, 0-9, gạch ngang).
  return path.resolve(process.env["MDX_BOOKS_CACHE_DIR"] || path.join(process.cwd(), ".mdx-books", "_cache"));
}

function sha(...parts: (string | Uint8Array)[]): string {
  const hash = createHash("sha256");
  for (const part of parts) {
    hash.update(part);
    hash.update("\u0000");
  }
  return hash.digest("hex");
}

/**
 * Thư mục dự án: gần nhất, đi lên từ `start`, có `package.json`; và nó phải có cả `package-lock.json`
 * (không lấy file khóa nằm xa hơn, vì có thể là của dự án khác).
 */
function projectRoot(start: string): string | undefined {
  let folder = start;
  for (;;) {
    if (existsSync(path.join(folder, "package.json"))) {
      return existsSync(path.join(folder, "package-lock.json")) ? folder : undefined;
    }
    const parent = path.dirname(folder);
    if (parent === folder) return undefined;
    folder = parent;
  }
}

/** Mọi file trong thư mục (đệ quy), đã sắp xếp để mã băm ổn định. */
function listFiles(folder: string): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const full = path.join(folder, entry.name);
    if (entry.isDirectory()) out.push(...listFiles(full));
    else if (entry.isFile()) out.push(full);
  }
  return out.sort();
}

/**
 * Khóa nhớ cho một file hình hoặc mô phỏng; `undefined` nghĩa là không được nhớ (chưa đủ chắc chắn).
 * `extra`: mọi thứ khác quyết định kết quả (mã chạy, màu truyền vào...).
 */
function keyFor(kind: string, entry: string, extra: string): string | undefined {
  try {
    const lessonFolder = path.dirname(entry);
    const root = projectRoot(lessonFolder);
    if (!root) return undefined;
    const parts: (string | Uint8Array)[] = [kind, extra, process.version, readFileSync(path.join(root, "package-lock.json"))];
    // Cài lại gói (kể cả gói `file:` đổi nội dung mà số phiên bản giữ nguyên) làm file này đổi: nhớ cũ bị bỏ.
    const installed = path.join(root, "node_modules", ".package-lock.json");
    if (existsSync(installed)) {
      const info = statSync(installed);
      parts.push(`${info.mtimeMs}|${info.size}`);
    }
    for (const file of listFiles(lessonFolder)) {
      if (path.basename(file) === "lesson.mdx") continue; // Sửa chữ trong bài không đổi hình.
      const bytes = readFileSync(file);
      if (CODE_FILE.test(file) && IMPORTS_UPWARD.test(bytes.toString("utf8"))) return undefined;
      parts.push(path.relative(lessonFolder, file).replaceAll("\\", "/"), bytes);
    }
    parts.push(path.relative(lessonFolder, entry).replaceAll("\\", "/"));
    return sha(...parts);
  } catch {
    return undefined;
  }
}

function prune(directory: string): void {
  const files = readdirSync(directory)
    .filter((name) => name.endsWith(".txt"))
    .map((name) => ({ name, time: statSync(path.join(directory, name)).mtimeMs }));
  if (files.length <= MAX_FILES) return;
  files.sort((a, b) => a.time - b.time);
  for (const file of files.slice(0, files.length - KEEP_FILES)) rmSync(path.join(directory, file.name), { force: true });
}

/**
 * Trả kết quả đã nhớ nếu có, không thì chạy `run()` rồi nhớ. `run` ném lỗi thì không nhớ gì.
 * Kết quả là một chuỗi (SVG, hoặc mã JavaScript đã gom).
 */
export function withDiskCache(kind: string, entry: string, extra: string, run: () => string): string {
  const directory = cacheDirectory();
  const key = directory ? keyFor(kind, entry, extra) : undefined;
  if (!directory || !key) return run();
  const file = path.join(directory, `${kind}-${key}.txt`);
  try {
    return readFileSync(file, "utf8");
  } catch {
    // Chưa có hoặc đọc hỏng: chạy thật.
  }
  const result = run();
  try {
    mkdirSync(directory, { recursive: true });
    const temporary = `${file}.${process.pid}.tmp`;
    writeFileSync(temporary, result, "utf8");
    renameSync(temporary, file);
    prune(directory);
  } catch {
    // Không ghi được (thư mục chỉ đọc...): bỏ qua, kết quả vẫn đúng.
  }
  return result;
}
