// Dạng dữ liệu JSON mà compiler tạo ra và reader hiển thị.

import type { BlockTag } from "./blocks.ts";

/** Tăng số này khi dạng dữ liệu thay đổi không tương thích. */
export const FORMAT_VERSION = 1;

export type InlineNode =
  | { type: "text"; value: string }
  | { type: "emphasis"; children: InlineNode[] }
  | { type: "strong"; children: InlineNode[] }
  | { type: "inlineCode"; value: string }
  | { type: "inlineMath"; tex: string; html: string }
  | { type: "link"; url: string; children: InlineNode[] }
  | { type: "break" }
  | { type: "ref"; target: string; targetLesson: string; text: string };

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
  | ContentBlock;

export interface LessonDocument {
  formatVersion: number;
  bookId: string;
  chapterId: string;
  chapterNumber: number;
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
