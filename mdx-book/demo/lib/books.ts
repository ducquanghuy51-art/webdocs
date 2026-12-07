// Nơi duy nhất trong web demo biết sách nằm ở đâu. Thư viện trong src/ nhận đường dẫn từ ngoài.
import path from "node:path";

import { libraryVersion, readLibrary, type LibraryCache, type LibraryEntry } from "../../src/compiler/read-library";

export type { LibraryEntry };

export function booksRoot(): string {
  // Đường dẫn chỉ biết lúc chạy. Web demo chỉ dùng khi phát triển, nên bảo bộ build bỏ qua.
  return path.resolve(/*turbopackIgnore: true*/ process.env["MDX_BOOKS_DIR"] ?? "books");
}

export function currentVersion(): string {
  return libraryVersion(booksRoot());
}

// Bộ nhớ kết quả biên dịch theo từng cuốn (F1 của docs/reviews/2026-12-02-reading-speed.md). Đặt ở `globalThis` để
// không mất khi Next.js tải lại mô-đun lúc chạy `npm run dev`.
const shared = globalThis as { __mdxLibraryCache?: LibraryCache };

/** Đọc phiên bản trước khi biên dịch, để thay đổi xảy ra giữa chừng không bị bỏ lỡ. Chỉ cuốn có file đổi mới được dựng lại. */
export function loadLibrary(): { version: string; entries: LibraryEntry[] } {
  const version = currentVersion();
  shared.__mdxLibraryCache ??= new Map();
  return { version, entries: readLibrary(booksRoot(), shared.__mdxLibraryCache) };
}

/** Một bài để hiển thị trong khung. Thiếu `document` khi sách lỗi hoặc không có bài. */
export function loadLesson(bookParam: string, lessonParam: string) {
  const { version, entries } = loadLibrary();
  const entry = findBook(entries, bookParam);
  const document = entry?.ok
    ? entry.compiled.lessons.find((item) => item.id === decodeURIComponent(lessonParam))
    : undefined;
  return { version, entry, document };
}

export function findAsset(bookParam: string, assetFile: string) {
  // Một trang gọi nhiều ảnh cùng lúc: đã có bộ nhớ theo cuốn nên không dựng lại.
  const entry = findBook(loadLibrary().entries, bookParam);
  return entry?.ok ? entry.compiled.assets.find((asset) => asset.path === assetFile) : undefined;
}

export function findBook(entries: LibraryEntry[], param: string): LibraryEntry | undefined {
  const folder = decodeURIComponent(param);
  // Chỉ nhận tên có trong danh sách quét được, không ghép tham số thành đường dẫn.
  return entries.find((entry) => entry.folder === folder);
}
