// Dạng dữ liệu JSON mà compiler tạo ra và reader hiển thị.

import type { BlockTag } from "./blocks.ts";
import type { CodeLanguage } from "./languages.ts";

/** Tăng số này khi dạng dữ liệu thay đổi không tương thích. */
export const FORMAT_VERSION = 4;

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
  children: BlockNode[];
}

export type BlockNode =
  | { type: "heading"; depth: 2 | 3; children: InlineNode[] }
  | { type: "paragraph"; children: InlineNode[] }
  | { type: "list"; ordered: boolean; start: number; items: BlockNode[][] }
  | { type: "math"; tex: string; html: string }
  | { type: "table"; align: ColumnAlign[]; header: InlineNode[][]; rows: InlineNode[][][] }
  /** Mỗi phần tử của `lines` là một dòng, gồm các mẩu mã. */
  | { type: "code"; language: CodeLanguage; lines: CodeToken[][] }
  | ContentBlock;

export interface LessonDocument {
  formatVersion: number;
  bookId: string;
  chapterId: string;
  chapterNumber: number;
  chapterTitle: string;
  /** Vị trí của bài trong chương, bắt đầu từ 1. */
  lessonIndex: number;
  id: string;
  title: string;
  blocks: BlockNode[];
}

export interface BookDocument {
  formatVersion: number;
  id: string;
  title: string;
  chapters: {
    id: string;
    title: string;
    number: number;
    lessons: { id: string; title: string }[];
  }[];
}
