// Kiểm id trùng, đánh số theo chương, điền chữ cho Ref.
import { blockSpec, type CounterName } from "../core/blocks.ts";
import type { ContentBlock } from "../core/document.ts";
import { CompileError } from "./errors.ts";
import type { ParsedLesson } from "./parse-lesson.ts";

export interface LessonSource {
  file: string;
  parsed: ParsedLesson;
}

export interface ChapterSource {
  id: string;
  /** File chapter.yaml, để báo lỗi trùng id chương. */
  file: string;
  lessons: LessonSource[];
}

type Target =
  | { kind: "block"; block: ContentBlock; lessonId: string }
  | { kind: "lesson"; title: string; lessonId: string }
  | { kind: "chapter" };

function referenceText(block: ContentBlock): string {
  if (!block.number) return block.label;
  // Công thức được gọi bằng số trong ngoặc, như trong sách in.
  return block.tag === "Equation" ? `(${block.number})` : `${block.label} ${block.number}`;
}

/** Sửa trực tiếp cây dữ liệu của các bài. Thứ tự mảng là thứ tự đọc. */
export function numberBook(chapters: ChapterSource[]): void {
  const targets = new Map<string, Target>();

  function register(id: string, target: Target, file: string, line?: number, column?: number) {
    if (targets.has(id)) {
      throw new CompileError(file, `id "${id}" bị trùng trong cuốn sách.`, line, column);
    }
    targets.set(id, target);
  }

  chapters.forEach((chapter, index) => {
    const chapterNumber = index + 1;
    const counters: Record<CounterName, number> = {
      statement: 0,
      exercise: 0,
      equation: 0,
      table: 0,
      figure: 0,
    };
    register(chapter.id, { kind: "chapter" }, chapter.file);

    for (const { file, parsed } of chapter.lessons) {
      register(parsed.id, { kind: "lesson", title: parsed.title, lessonId: parsed.id }, file, 1, 1);
      for (const entry of parsed.ids) {
        register(
          entry.id,
          { kind: "block", block: entry.block, lessonId: parsed.id },
          file,
          entry.line,
          entry.column,
        );
      }
      for (const block of parsed.numbered) {
        const counter = blockSpec(block.tag).counter as CounterName;
        counters[counter] += 1;
        block.number = `${chapterNumber}.${counters[counter]}`;
      }
    }
  });

  // Điền chữ sau cùng, vì Ref được phép trỏ tới khối ở phía sau.
  for (const chapter of chapters) {
    for (const { file, parsed } of chapter.lessons) {
      for (const { node, line, column } of parsed.refs) {
        const target = targets.get(node.target);
        if (!target || target.kind === "chapter") {
          throw new CompileError(
            file,
            `Dẫn chiếu hỏng: không có khối hay bài nào mang id "${node.target}".`,
            line,
            column,
          );
        }
        node.targetLesson = target.lessonId;
        node.text = target.kind === "lesson" ? target.title : referenceText(target.block);
      }
    }
  }
}
