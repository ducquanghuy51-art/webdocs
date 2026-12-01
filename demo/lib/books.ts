// Nơi duy nhất trong web demo biết sách nằm ở đâu. Thư viện trong src/ nhận đường dẫn từ ngoài.
import path from "node:path";

import { libraryVersion, readLibrary, type LibraryEntry } from "../../src/compiler/read-library";

export type { LibraryEntry };

export function booksRoot(): string {
  // Đường dẫn chỉ biết lúc chạy. Web demo chỉ dùng khi phát triển, nên bảo bộ build bỏ qua.
  return path.resolve(/*turbopackIgnore: true*/ process.env["MDX_BOOKS_DIR"] ?? "books");
}

export function currentVersion(): string {
  return libraryVersion(booksRoot());
}

/** Đọc phiên bản trước khi biên dịch, để thay đổi xảy ra giữa chừng không bị bỏ lỡ. */
export function loadLibrary(): { version: string; entries: LibraryEntry[] } {
  const version = currentVersion();
  return { version, entries: readLibrary(booksRoot()) };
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

/** Nhớ lần biên dịch gần nhất cho riêng đường trả ảnh: một trang gọi nhiều ảnh cùng lúc. */
let imageCache: { version: string; entries: LibraryEntry[] } | undefined;

export function findAsset(bookParam: string, assetFile: string) {
  if (imageCache?.version !== currentVersion()) imageCache = loadLibrary();
  const entry = findBook(imageCache.entries, bookParam);
  return entry?.ok ? entry.compiled.assets.find((asset) => asset.path === assetFile) : undefined;
}

export function findBook(entries: LibraryEntry[], param: string): LibraryEntry | undefined {
  const folder = decodeURIComponent(param);
  // Chỉ nhận tên có trong danh sách quét được, không ghép tham số thành đường dẫn.
  return entries.find((entry) => entry.folder === folder);
}
