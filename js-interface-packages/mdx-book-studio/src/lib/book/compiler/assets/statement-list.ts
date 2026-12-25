// Trang "Danh sách định lý" do công cụ tự lập: chỉ số và tên, không chép phát biểu, để
// hiện được cả mục thuộc bài khóa.
import { LISTED_STATEMENTS } from "../../../../schema/blocks.ts";
import type { StatementGroup } from "../../../../schema/document.ts";
import type { ChapterSource, LessonSource } from "../parser/number-book.ts";

/** Mã trang này. Người soạn không đặt được `id` trùng khi sách bật danh sách. */
export const STATEMENT_LIST_ID = "theorem-list";
const TITLE = "Danh sách định lý";

export const hasStatements = (chapters: ChapterSource[]) =>
  chapters.some((chapter) =>
    chapter.lessons.some(({ parsed }) => parsed.numbered.some((b) => LISTED_STATEMENTS.includes(b.tag))),
  );

/** Trang còn trống; điền sau khi cả cuốn đã đánh số. */
export function emptyStatementPage(file: string): LessonSource {
  return {
    file,
    parsed: {
      id: STATEMENT_LIST_ID,
      title: TITLE,
      blocks: [{ type: "statements", chapters: [] }],
      ids: [],
      refs: [],
      numbered: [],
    },
  };
}

export function fillStatementPage(
  page: LessonSource,
  chapters: { source: ChapterSource; title: string }[],
  warnings: string[],
): void {
  const groups = chapters.flatMap(({ source, title }, index): StatementGroup[] => {
    const items = source.lessons.flatMap(({ file, parsed }) =>
      parsed.numbered
        .filter((block) => LISTED_STATEMENTS.includes(block.tag))
        .map((block) => {
          if (!block.id) {
            warnings.push(
              `${file}: ${block.label} ${block.number} không có id, nên danh sách định lý chỉ dẫn tới đầu bài.`,
            );
          }
          return {
            lessonId: parsed.id,
            ...(block.id ? { target: block.id } : {}),
            label: block.label,
            number: block.number as string,
            ...(block.title ? { title: block.title } : {}),
          };
        }),
    );
    return items.length ? [{ number: index + 1, title, items }] : [];
  });
  page.parsed.blocks = [{ type: "statements", chapters: groups }];
}
