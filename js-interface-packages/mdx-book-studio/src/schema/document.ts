// Dạng dữ liệu JSON mà compiler tạo ra và reader hiển thị.

import type { AudioFile, FigureImage, ImageFile, SimulationFile, VideoRef } from "./assets.ts";
import type { BlockTag, DomainFigureBlock, FastSceneBlock } from "./blocks.ts";
import type { CodeLanguage } from "./languages.ts";

/** Tăng số này khi dạng dữ liệu thay đổi không tương thích. */
export const FORMAT_VERSION = 11;

/** Một mẩu mã. `kind` chỉ có ở phần được tô màu. */
export interface CodeToken {
  text: string;
  kind?: "string" | "number" | "function";
}

export type ColumnAlign = "left" | "center" | "right" | null;

export type InlineNode =
  | { type: "text"; value: string }
  | { type: "emphasis"; children: InlineNode[] }
  | { type: "strong"; children: InlineNode[] }
  | { type: "inlineCode"; value: string }
  | { type: "inlineMath"; tex: string; html: string }
  | { type: "link"; url: string; children: InlineNode[] }
  | { type: "break" }
  | { type: "ref"; target: string; targetLesson: string; text: string }
  /** Chú thích, hiện ở lề. Đánh số lại từ 1 ở mỗi bài, theo thứ tự đọc. */
  | { type: "note"; number: number; paragraphs: InlineNode[][] };

export interface ContentBlock {
  type: "block";
  tag: BlockTag;
  label: string;
  id?: string;
  /** Ví dụ "1.2". Chỉ có ở khối được đánh số. */
  number?: string;
  title?: InlineNode[];
  levelLabel?: string;
  /** Nguồn của lời đề từ. */
  source?: string;
  /** Chỉ có ở khối Figure vẽ bằng file *.fig.ts. Phần `children` là chú thích. */
  figure?: FigureArt;
  /** Chỉ có ở khối Figure dùng ảnh có sẵn. Mỗi Figure có đúng một trong `figure`, `image`. */
  image?: FigureImage;
  /** Chỉ có ở khối Simulation (M5 nhóm 1). */
  simulation?: SimulationFile;
  /** Chỉ có ở khối Audio (M5 nhóm 2). */
  audio?: AudioFile;
  /** Chỉ có ở khối Video (M5 nhóm 2). */
  video?: VideoRef;
  /** Chỉ có ở khối FastFigure dựng từ js-compute-packages (plan-008). */
  fastScene?: FastSceneBlock;
  /** Chỉ có ở khối DomainFigure dựng từ @webdocs/domain-visuals (plan-016). */
  domainFigure?: DomainFigureBlock;
  children: BlockNode[];
}

export interface FigureArt {
  /** SVG do compiler chạy file hình và đã kiểm; trình đọc chèn thẳng vào trang. */
  svg: string;
  /** Mô tả hình bằng chữ, cho trình đọc màn hình. */
  alt: string;
  /** Bề rộng theo viewBox, để trình đọc không phóng hình quá to. */
  width: number;
}

export type BlockNode =
  | { type: "heading"; depth: 2 | 3; children: InlineNode[] }
  | { type: "paragraph"; children: InlineNode[] }
  | { type: "list"; ordered: boolean; start: number; items: BlockNode[][] }
  | { type: "math"; tex: string; html: string }
  | { type: "table"; align: ColumnAlign[]; header: InlineNode[][]; rows: InlineNode[][][] }
  /** Mỗi phần tử của `lines` là một dòng, gồm các mẩu mã. */
  | { type: "code"; language: CodeLanguage; lines: CodeToken[][] }
  /** Chỉ có ở trang "Danh sách định lý": số và tên, **không có phát biểu**. */
  | { type: "statements"; chapters: StatementGroup[] }
  | ContentBlock;

export interface StatementGroup {
  number: number;
  title: string;
  items: StatementEntry[];
}

export interface StatementEntry {
  lessonId: string;
  /** `id` của khối; không có thì liên kết chỉ tới đầu bài. */
  target?: string;
  label: string;
  number: string;
  title?: InlineNode[];
}

/** Bộ giao diện của sách (`theme` trong `book.yaml`). */
export const BOOK_THEMES = ["editorial", "modern", "blueprint", "chalkboard"] as const;

export type BookThemeId = (typeof BOOK_THEMES)[number];

export type PagePart = "front" | "back";

export interface PageLink {
  id: string;
  title: string;
}

export interface LessonDocument {
  formatVersion: number;
  bookId: string;
  /**
   * Chỉ có ở trang phụ đầu hoặc cuối sách. Trang phụ không thuộc chương nào: `chapterId`,
   * `chapterTitle` rỗng, `chapterNumber` là 0.
   */
  part?: PagePart;
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  /** Vị trí của bài trong chương (hoặc của trang phụ trong phần của nó), bắt đầu từ 1. */
  lessonIndex: number;
  id: string;
  title: string;
  blocks: BlockNode[];
}

/** Mọi trang theo thứ tự đọc: trang đầu sách, các bài theo chương, trang cuối sách. */
export function readingOrder(book: BookDocument): PageLink[] {
  return [
    ...(book.front ?? []),
    ...book.chapters.flatMap((chapter) => chapter.lessons),
    ...(book.back ?? []),
  ];
}

export interface BookDocument {
  formatVersion: number;
  id: string;
  title: string;
  /** Chỉ ghi khi sách dùng giao diện khác `classic`; vắng nghĩa là `classic`. */
  theme?: Exclude<BookThemeId, "classic">;
  subtitle?: string;
  authors?: string[];
  /** Lời giới thiệu, mỗi phần tử một đoạn chữ trơn. */
  description?: string[];
  /** Ảnh bìa. Ai cũng xem được, kể cả người chưa mua. */
  cover?: ImageFile;
  /** Trang phụ đầu sách, theo thứ tự đọc. */
  front?: PageLink[];
  /** Trang phụ cuối sách, theo thứ tự đọc. */
  back?: PageLink[];
  chapters: {
    id: string;
    title: string;
    number: number;
    lessons: { id: string; title: string }[];
  }[];
}
