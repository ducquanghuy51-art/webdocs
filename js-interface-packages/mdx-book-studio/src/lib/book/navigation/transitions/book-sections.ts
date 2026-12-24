// Các mục ## và ### của một bài, kèm mã neo để mục lục dẫn tới. Mã neo đặt theo thứ tự,
// nên đổi khi thêm bớt mục: chỉ dùng để đi lại trong trang, không dùng làm dẫn chiếu lâu dài.
import type { BlockNode, LessonDocument } from "../../../../schema/document.ts";

export type HeadingNode = Extract<BlockNode, { type: "heading" }>;

export interface LessonSection {
  anchor: string;
  heading: HeadingNode;
}

/** Tiêu đề không đặt được trong khối, nên chỉ cần xét tầng ngoài cùng. */
export function lessonSections(lesson: LessonDocument): LessonSection[] {
  return lesson.blocks
    .filter((block): block is HeadingNode => block.type === "heading")
    .map((heading, index) => ({ anchor: `mdx-section-${index + 1}`, heading }));
}

export { lessonSections as bookLessonSections };
