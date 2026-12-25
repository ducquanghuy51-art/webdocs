// Hợp đồng giữa thư viện và web về sách đã đăng (M3 nhóm 1). Mô tả đầy đủ: docs/technical/publish-format.md.
// File này chỉ có kiểu và hàm thuần, không đụng tới file hay mạng, để cả lệnh đăng lẫn web dùng chung.

import type { ImageFile } from "./assets.ts";
import type { BlockNode, BookDocument, LessonDocument } from "./document.ts";

/** Tăng số này khi cách bố trí thư mục đã đăng hoặc dạng manifest thay đổi không tương thích. */
export const PUBLISH_FORMAT = 1;

/** Mã bản đăng: `r` và số nguyên dương, không số 0 đứng đầu. Cũng là tên thư mục trong `versions/`. */
export const REVISION_PATTERN = /^r[1-9][0-9]*$/;

export const CURRENT_FILE = "current.json";
export const VERSIONS_FOLDER = "versions";
export const MANIFEST_FILE = "manifest.json";

/** Nội dung `<id sách>/current.json`: bản nào đang hiện hành. */
export interface CurrentPointer {
  publishFormat: number;
  revision: string;
}

/** `free`: ai cũng đọc được (đọc thử). `paid`: cần quyền đọc. */
export type PageAccess = "free" | "paid";

export interface ManifestPage {
  id: string;
  title: string;
  access: PageAccess;
}

export interface ManifestChapter {
  id: string;
  number: number;
  title: string;
  lessons: ManifestPage[];
}

export interface PublishedStats {
  chapterCount: number;
  /** Bài trong chương; không tính trang phụ. */
  lessonCount: number;
  extraPageCount: number;
  exerciseCount: number;
  figureCount: number;
}

export interface ManifestFile {
  /** Đường dẫn tính từ thư mục bản đăng, dùng dấu `/`. */
  path: string;
  bytes: number;
  sha256: string;
}

export interface PublishedManifest {
  publishFormat: number;
  /** `FORMAT_VERSION` của JSON bài lúc đăng. */
  formatVersion: number;
  bookId: string;
  revision: string;
  /** Nhãn do người soạn ghi (ví dụ "1.1.0"), chỉ để hiện. */
  label?: string;
  /** Giờ UTC theo ISO 8601. */
  publishedAt: string;
  title: string;
  /** Như `BookDocument.theme`: vắng nghĩa là `editorial`. */
  theme?: BookDocument["theme"];
  subtitle?: string;
  authors?: string[];
  description?: string[];
  /** Ảnh bìa. Luôn công khai. */
  cover?: ImageFile;
  front?: ManifestPage[];
  chapters: ManifestChapter[];
  back?: ManifestPage[];
  stats: PublishedStats;
  /** Mọi file khác trong thư mục bản đăng (không gồm chính manifest). */
  files: ManifestFile[];
}

/** Ghi JSON thống nhất cho mọi file do build và đăng tạo ra. */
export function formatJson(data: unknown): string {
  return `${JSON.stringify(data, null, 2)}\n`;
}

const MAX_LABEL = 60;

/** Trả về lời báo lỗi, hoặc `null` nếu nhãn dùng được. */
export function checkLabel(label: string): string | null {
  if (label.trim() === "") return "Nhãn không được để trống.";
  if (label !== label.trim()) return "Nhãn không được có khoảng trắng ở đầu hoặc cuối.";
  if ([...label].length > MAX_LABEL) return `Nhãn dài quá ${MAX_LABEL} ký tự.`;
  if (/[\u0000-\u001f\u007f]/.test(label)) return "Nhãn không được có ký tự điều khiển (xuống dòng, tab...).";
  return null;
}

/** Số thứ tự trong mã bản đăng, hoặc `null` nếu không đúng dạng. */
export function revisionNumber(revision: string): number | null {
  return REVISION_PATTERN.test(revision) ? Number(revision.slice(1)) : null;
}

/** Danh mục và quyền đọc: bài miễn phí nếu id của bài, hoặc id chương của nó, nằm trong `preview`. */
export function buildCatalog(
  book: BookDocument,
  preview: readonly string[],
): Pick<PublishedManifest, "front" | "chapters" | "back"> {
  const open = new Set(preview);
  const page = (id: string, title: string, chapterId?: string): ManifestPage => ({
    id,
    title,
    access: open.has(id) || (chapterId !== undefined && open.has(chapterId)) ? "free" : "paid",
  });
  return {
    ...(book.front?.length ? { front: book.front.map((p) => page(p.id, p.title)) } : {}),
    chapters: book.chapters.map((chapter) => ({
      id: chapter.id,
      number: chapter.number,
      title: chapter.title,
      lessons: chapter.lessons.map((lesson) => page(lesson.id, lesson.title, chapter.id)),
    })),
    ...(book.back?.length ? { back: book.back.map((p) => page(p.id, p.title)) } : {}),
  };
}

function countBlocks(nodes: readonly BlockNode[], tally: { exercises: number; figures: number }): void {
  for (const node of nodes) {
    if (node.type === "block") {
      if (node.tag === "Exercise") tally.exercises += 1;
      if (node.tag === "Figure") tally.figures += 1;
      countBlocks(node.children, tally);
    } else if (node.type === "list") {
      for (const item of node.items) countBlocks(item, tally);
    }
  }
}

export function countStats(book: BookDocument, lessons: readonly LessonDocument[]): PublishedStats {
  const tally = { exercises: 0, figures: 0 };
  for (const lesson of lessons) countBlocks(lesson.blocks, tally);
  const extra = lessons.filter((lesson) => lesson.part !== undefined).length;
  return {
    chapterCount: book.chapters.length,
    lessonCount: lessons.length - extra,
    extraPageCount: extra,
    exerciseCount: tally.exercises,
    figureCount: tally.figures,
  };
}

export const PROVENANCE_FILE = "provenance.json";

/** Sách gốc có nằm trong git không, và đang ở commit nào. */
export type SourceInfo = { git: false } | { git: true; commit: string; dirty: boolean };

/** Nội dung `provenance.json`: bản này được dựng từ đâu và gồm những mã nào. */
export interface Provenance {
  publishFormat: number;
  /** Mọi mã của bản, dạng `chapter:<id>`, `page:<id>`, `block:<id bài>#<id khối>`; sắp theo thứ tự chữ. */
  ids: string[];
  /** Mã đã được phép bỏ ở các bản trước (và bản này); không bao giờ dùng lại. */
  retired: string[];
  source: SourceInfo;
  library?: { name: string; version: string };
}

function blockIds(nodes: readonly BlockNode[], page: string, out: string[]): void {
  for (const node of nodes) {
    if (node.type === "block") {
      if (node.id) out.push(`block:${page}#${node.id}`);
      blockIds(node.children, page, out);
    } else if (node.type === "list") {
      for (const item of node.items) blockIds(item, page, out);
    }
  }
}

/** Mọi mã cần giữ ổn định của một cuốn, sắp theo thứ tự chữ, không trùng. */
export function collectIds(book: BookDocument, lessons: readonly LessonDocument[]): string[] {
  const ids: string[] = book.chapters.map((chapter) => `chapter:${chapter.id}`);
  for (const lesson of lessons) {
    ids.push(`page:${lesson.id}`);
    blockIds(lesson.blocks, lesson.id, ids);
  }
  return [...new Set(ids)].sort();
}

export interface IdComparison {
  /** Có ở bản trước, mất ở bản mới. */
  lost: string[];
  /** Mới xuất hiện ở bản mới. */
  added: string[];
  /** Mất và chưa được cho phép bỏ. */
  blocked: string[];
  /** Cờ cho phép nhưng mã đó không bị mất. */
  unknownAllowed: string[];
  /** Mã đã bỏ từ trước mà bản mới lại dùng. */
  reused: string[];
  /** Danh sách đã bỏ của bản mới. */
  retired: string[];
}

export function compareIds(
  previous: readonly string[],
  next: readonly string[],
  retiredBefore: readonly string[],
  allowRemove: readonly string[],
): IdComparison {
  const nextSet = new Set(next);
  const previousSet = new Set(previous);
  const lost = previous.filter((id) => !nextSet.has(id));
  const lostSet = new Set(lost);
  const allowed = new Set(allowRemove);
  const retired = [...new Set([...retiredBefore, ...lost.filter((id) => allowed.has(id))])].sort();
  return {
    lost,
    added: next.filter((id) => !previousSet.has(id)),
    blocked: lost.filter((id) => !allowed.has(id)),
    unknownAllowed: allowRemove.filter((id) => !lostSet.has(id)),
    reused: next.filter((id) => retiredBefore.includes(id)),
    retired,
  };
}