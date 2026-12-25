// Dấu vân tay kết quả biên dịch một cuốn: mã băm của mọi thứ người đọc nhận được (book.json, từng bài, đọc thử,
// cảnh báo, và từng file ảnh, hình, mô phỏng, âm thanh theo đường dẫn + nội dung). Dùng chung cho test chặn lùi và `npm run perf`.
import { createHash } from "node:crypto";

import type { CompiledBook } from "../../src/lib/book/compiler/parser/read-book";

const sha = (data: string | Uint8Array): string => createHash("sha256").update(data).digest("hex");

export interface Fingerprint {
  /** Mã băm tổng. */
  all: string;
  /** Mã băm từng phần, để khi lệch biết lệch ở đâu. */
  parts: Record<string, string>;
}

export function fingerprint(compiled: CompiledBook): Fingerprint {
  const parts: Record<string, string> = {
    book: sha(JSON.stringify(compiled.book)),
    preview: sha(JSON.stringify(compiled.preview)),
    warnings: sha(JSON.stringify(compiled.warnings)),
  };
  for (const lesson of compiled.lessons) parts[`lesson:${lesson.id}`] = sha(JSON.stringify(lesson));
  for (const asset of [...compiled.assets].sort((a, b) => a.path.localeCompare(b.path))) {
    parts[`asset:${asset.path}`] = sha(`${asset.lessonId}|${asset.file}|${sha(asset.bytes)}`);
  }
  const all = sha(Object.entries(parts).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => `${k}=${v}`).join("\n"));
  return { all, parts };
}
