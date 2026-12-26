// Lệnh đo tốc độ: `npm run perf`. Chỉ ĐO và in, không sửa gì. Xem docs/reviews/2026-12-02-reading-speed.md mục 2.
//   npm run perf                         đo biên dịch từng cuốn trong examples/ (mỗi cuốn 2 lần), in kích thước bài
//   npm run perf -- --url http://localhost:3000   đo thêm thời gian mở bài ở web xem trước đang chạy (`npm run dev`)
//   npm run perf -- --no-cache           như trên nhưng tắt bộ nhớ hình và mô phỏng trên đĩa (đo thời gian chạy thật)
//   npm run perf -- --write-baseline    ghi lại dấu vân tay kết quả biên dịch (chỉ khi nội dung sách ĐỔI CÓ CHỦ Ý)
import { gzipSync } from "node:zlib";
import { readdirSync, writeFileSync } from "node:fs";

import { compileBook } from "../../src/lib/book/compiler/parser/read-book.ts";
import { fingerprint } from "../support/fingerprint.ts";

const BOOKS = "examples/books";
const SHOWCASE = "examples/fast-compute-showcase";
const BASELINE = "tests/support/compile-baseline.json";
const args = process.argv.slice(2);
// Bộ nhớ hình và mô phỏng trên đĩa (F2) mặc định bật như khi soạn sách thật; `--no-cache` tắt để đo lần chạy thật.
// Ghi bản ghi dấu vân tay thì luôn tắt, để bản ghi đến từ kết quả chạy thật.
if (args.includes("--no-cache") || args.includes("--write-baseline")) process.env["MDX_BOOKS_NO_CACHE"] = "1";
const urlIndex = args.indexOf("--url");
const baseUrl = urlIndex >= 0 ? args[urlIndex + 1]?.replace(/\/$/, "") : undefined;

// Tên cuốn là tên thư mục, cùng khóa với bản ghi dấu vân tay.
const paths = new Map(
  readdirSync(BOOKS, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("."))
    .map((entry) => [entry.name, `${BOOKS}/${entry.name}`]),
).set("fast-compute-showcase", SHOWCASE);
const folders = [...paths.keys()].sort();

const ms = (value: number): string => `${value.toFixed(0)} ms`;
const kb = (bytes: number): string => `${(bytes / 1024).toFixed(0)} KB`;

console.log("== Biên dịch từng cuốn (lần 1 gồm nạp mô-đun và khởi động bộ tô màu mã, lần 2 là thời gian 'ấm') ==");
const baseline: Record<string, string> = {};
const firstLessons: { folder: string; id: string }[] = [];
let total1 = 0;
let total2 = 0;
for (const folder of folders) {
  const full = paths.get(folder)!;
  const t1 = performance.now();
  const compiled = compileBook(full);
  const d1 = performance.now() - t1;
  const t2 = performance.now();
  const warm = compileBook(full);
  const d2 = performance.now() - t2;
  total1 += d1;
  total2 += d2;
    baseline[folder] = fingerprint(warm).all;
  const sizes = compiled.lessons.map((lesson) => Buffer.byteLength(JSON.stringify(lesson)));
  const biggest = Math.max(0, ...sizes);
  console.log(
    `${folder.padEnd(22)} lần 1: ${ms(d1).padStart(8)}   lần 2: ${ms(d2).padStart(8)}   ${String(compiled.lessons.length).padStart(2)} bài, bài lớn nhất ${kb(biggest)}`,
  );
  const first = compiled.lessons[0];
  if (first) firstLessons.push({ folder, id: first.id });
}
console.log(`${"Cộng".padEnd(22)} lần 1: ${ms(total1).padStart(8)}   lần 2: ${ms(total2).padStart(8)}`);

if (args.includes("--write-baseline")) {
  writeFileSync(BASELINE, `${JSON.stringify(baseline, null, 2)}\n`, "utf8");
  console.log(`\nĐã ghi ${BASELINE} (${folders.length} cuốn).`);
}

if (baseUrl) {
  console.log(`\n== Mở bài ở ${baseUrl} (mỗi bài 3 lần liên tiếp; lần 1 có thể gồm thời gian Next.js dựng trang) ==`);
  const timed = async (path: string): Promise<{ time: number; bytes: number; gz: number }> => {
    const start = performance.now();
    const response = await fetch(`${baseUrl}${path}`, { headers: { "Accept-Encoding": "identity" } });
    const body = Buffer.from(await response.arrayBuffer());
    return { time: performance.now() - start, bytes: body.length, gz: gzipSync(body).length };
  };
  for (const { folder, id } of firstLessons) {
    const path = `/frame/${encodeURIComponent(folder)}/${encodeURIComponent(id)}`;
    const runs: string[] = [];
    let last = { time: 0, bytes: 0, gz: 0 };
    for (let i = 0; i < 3; i++) {
      last = await timed(path);
      runs.push(ms(last.time).padStart(8));
    }
    console.log(`${(folder + "/" + id).padEnd(44)} ${runs.join(" ")}   trang ${kb(last.bytes)}, nén gzip ${kb(last.gz)}`);
  }
  const version = await timed("/api/version");
  console.log(`${"/api/version".padEnd(44)} ${ms(version.time).padStart(8)}`);
}
