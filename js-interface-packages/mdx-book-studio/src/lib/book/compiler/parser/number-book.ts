// Kiểm id trùng, đánh số theo chương, điền chữ cho Ref.
import { blockSpec, type CounterName } from "../../../../schema/blocks.ts";
import type { ContentBlock } from "../../../../schema/document.ts";
import { CompileError } from "../cli/errors.ts";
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
  // Tài liệu tham khảo được gọi bằng số trong ngoặc vuông.
  if (block.tag === "Reference") return `[${block.number}]`;
  // Công thức được gọi bằng số trong ngoặc, như trong sách in.
  return block.tag === "Equation" ? `(${block.number})` : `${block.label} ${block.number}`;
}

/** Sửa trực tiếp cây dữ liệu của các bài. Thứ tự mảng là thứ tự đọc. */
export function numberBook(
  chapters: ChapterSource[],
  front: LessonSource[] = [],
  back: LessonSource[] = [],
): void {
  const targets = new Map<string, Target>();
  /** Tài liệu tham khảo đánh số chung cả cuốn, theo thứ tự đọc. */
  let references = 0;

  function register(id: string, target: Target, file: string, line?: number, column?: number) {
    if (targets.has(id)) {
      throw new CompileError(file, `id "${id}" bị trùng trong cuốn sách.`, line, column);
    }
    targets.set(id, target);
  }

  /** Ghi nhận id của một bài hay trang phụ và mọi khối bên trong. */
  function registerPage({ file, parsed }: LessonSource) {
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
  }

  function numberExtraPage(page: LessonSource) {
    registerPage(page);
    // Trang phụ chỉ có một loại khối được đánh số là Reference.
    for (const block of page.parsed.numbered) block.number = String((references += 1));
  }

  front.forEach(numberExtraPage);
  chapters.forEach((chapter, index) => {
    const chapterNumber = index + 1;
    const counters: Record<CounterName, number> = {
      statement: 0,
      exercise: 0,
      equation: 0,
      table: 0,
      figure: 0,
      reference: 0,
    };
    register(chapter.id, { kind: "chapter" }, chapter.file);

    for (const lesson of chapter.lessons) {
      registerPage(lesson);
      for (const block of lesson.parsed.numbered) {
        const counter = blockSpec(block.tag).counter as CounterName;
        counters[counter] += 1;
        block.number = `${chapterNumber}.${counters[counter]}`;
      }
    }
  });
  back.forEach(numberExtraPage);

  // Điền chữ sau cùng, vì Ref được phép trỏ tới khối ở phía sau.
  for (const { file, parsed } of [...front, ...chapters.flatMap((chapter) => chapter.lessons), ...back]) {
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
